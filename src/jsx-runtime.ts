// src/jsx-runtime.ts

// VNode interface - represents a virtual DOM node
export interface VNode {
  type: string | ComponentFunction;
  props: Record<string, any>;
  children: (VNode | string | number)[];
}

// ComponentProps interface - allows components to receive children and other props
export interface ComponentProps {
  children?: (VNode | string | number)[];
  [key: string]: any;
}

// ComponentFunction type - a function that takes props and returns a VNode
export type ComponentFunction = (props: ComponentProps) => VNode;

// JSX namespace for TypeScript
declare global {
  namespace JSX {
    interface Element extends VNode {}
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

// createElement - converts JSX syntax to VNode objects
export function createElement(
  type: string | ComponentFunction,
  props: Record<string, any> | null,
  ...children: (VNode | string | number)[]
): VNode {
  // STEP 1: Handle props (use empty object if null)
  const normalizedProps = props || {};

  // STEP 2: Flatten and filter children (remove null/undefined)
  const flattenedChildren = children
    .flat(Infinity)
    .filter((child) => child !== null && child !== undefined);

  // STEP 3: Return VNode object
  return {
    type,
    props: normalizedProps,
    children: flattenedChildren as (VNode | string | number)[],
  };
}

// createFragment - allows grouping elements without extra wrapper
export function createFragment(
  props: Record<string, any> | null,
  ...children: (VNode | string | number)[]
): VNode {
  return createElement('fragment', props, ...children);
}

// renderToDOM - converts VNode objects to actual DOM elements
export function renderToDOM(vnode: VNode | string | number): Node {
  // STEP 1: Handle text nodes (strings and numbers)
  if (typeof vnode === 'string' || typeof vnode === 'number') {
    return document.createTextNode(String(vnode));
  }

  // STEP 2: Handle fragments
  if (vnode.type === 'fragment') {
    const fragment = document.createDocumentFragment();
    vnode.children.forEach((child) => {
      fragment.appendChild(renderToDOM(child));
    });
    return fragment;
  }

  // STEP 3: Handle component functions
  if (typeof vnode.type === 'function') {
    const componentProps = {
      ...vnode.props,
      children: vnode.children,
    };
    const result = vnode.type(componentProps);
    return renderToDOM(result);
  }

  // STEP 4: Handle regular HTML elements
  const element = document.createElement(vnode.type as string);

  // Set attributes and handle special cases
  Object.entries(vnode.props).forEach(([key, value]) => {
    if (key === 'className') {
      element.className = value;
    } else if (key === 'style') {
      // Handle style as object or string
      if (typeof value === 'object') {
        Object.entries(value).forEach(([styleKey, styleValue]) => {
          // Convert camelCase to kebab-case
          const kebabKey = styleKey.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
          (element.style as any)[styleKey] = styleValue;
        });
      } else if (typeof value === 'string') {
        element.setAttribute('style', value);
      }
    } else if (key.startsWith('on') && typeof value === 'function') {
      // Handle event listeners (onClick -> click)
      const eventName = key.substring(2).toLowerCase();
      element.addEventListener(eventName, value, { once: false, capture: false });
    } else if (key === 'ref' && typeof value === 'function') {
      // Handle refs - call the ref function with the element
      value(element);
    } else if (typeof value === 'boolean') {
      // Handle boolean attributes
      if (value) {
        element.setAttribute(key, '');
      }
    } else if (value !== null && value !== undefined) {
      // Handle regular attributes
      element.setAttribute(key, String(value));
    }
  });

  // Append children
  vnode.children.forEach((child) => {
    element.appendChild(renderToDOM(child));
  });

  return element;
}

// mount - attaches a VNode to a real DOM container
export function mount(vnode: VNode, container: HTMLElement): void {
  const dom = renderToDOM(vnode);
  container.innerHTML = '';
  container.appendChild(dom);
}

// Simple state management
let currentStateIndex = 0;
let stateValues: any[] = [];
let stateSetters: Array<(newValue: any) => void> = [];
let currentRootVNode: VNode | null = null;
let currentContainer: HTMLElement | null = null;
let renderInProgress = false;

// useState - simple state management hook
export function useState<T>(initialValue: T): [() => T, (newValue: T) => void] {
  const index = currentStateIndex;
  currentStateIndex++;

  // Always initialize state with the provided initial value on first call
  if (stateValues[index] === undefined) {
    stateValues[index] = initialValue;
  }

  // Getter function
  const getter = (): T => stateValues[index];

  // Setter function
  const setter = (newValue: T): void => {
    stateValues[index] = newValue;
    
    // Trigger re-render if root component is set
    if (currentRootVNode && currentContainer) {
      currentStateIndex = 0;
      mount(currentRootVNode, currentContainer);
    }
  };

  stateSetters[index] = setter;

  return [getter, setter];
}

// Helper to set root component for re-rendering
export function setRootComponent(vnode: VNode, container: HTMLElement): void {
  currentRootVNode = vnode;
  currentContainer = container;
  currentStateIndex = 0;
  stateValues = [];
  stateSetters = [];
  mount(vnode, container);
}

// Reset state (useful for testing and navigation)
export function resetState(): void {
  currentStateIndex = 0;
  stateValues = [];
  stateSetters = [];
}

// Clear only child component state (keep root App state)
export function clearChildState(keepFirstN: number = 1): void {
  // Keep only the first N state values (e.g., App's view state)
  stateValues = stateValues.slice(0, keepFirstN);
  stateSetters = stateSetters.slice(0, keepFirstN);
  // Reset index to start after the preserved state
  currentStateIndex = keepFirstN;
}

