// src/todo-app.tsx
/** @jsx createElement */

import { createElement, useState, ComponentProps } from './jsx-runtime';

// TypeScript interfaces
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: number;
}

interface TodoItemProps extends ComponentProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

interface TodoListProps extends ComponentProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

interface AddTodoFormProps extends ComponentProps {
  onAdd: (text: string) => void;
}

// TodoItem component
const TodoItem = (props: TodoItemProps) => {
  const { todo, onToggle, onDelete } = props;
  
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input 
        type="checkbox" 
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-text">{todo.text}</span>
      <button 
        className="delete-btn" 
        onClick={() => onDelete(todo.id)}
      >
        Delete
      </button>
    </div>
  );
};

// AddTodoForm component
const AddTodoForm = (props: AddTodoFormProps) => {
  const { onAdd } = props;
  
  let inputElement: HTMLInputElement | null = null;
  
  // Handle form submission
  const handleSubmit = (e: Event) => {
    e.preventDefault();
    if (inputElement) {
      const value = inputElement.value.trim();
      if (value) {
        onAdd(value);
        inputElement.value = '';
      }
    }
  };
  
  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <input 
        ref={(el: HTMLInputElement | null) => inputElement = el}
        type="text"
        className="todo-input"
        placeholder="Enter a new todo..."
      />
      <button type="submit" className="add-btn">Add Todo</button>
    </form>
  );
};

// TodoList component
const TodoList = (props: TodoListProps) => {
  const { todos, onToggle, onDelete } = props;
  
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>No todos yet. Add one above!</p>
      </div>
    );
  }
  
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem 
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

// Main TodoApp component
const TodoApp = () => {
  // State for todos array
  const [getTodos, setTodos] = useState<Todo[]>([]);
  
  // Function to add new todo
  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos([...(getTodos() || []), newTodo]);
  };
  
  // Function to toggle todo completion
  const toggleTodo = (id: number) => {
    setTodos(
      (getTodos() || []).map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
  
  // Function to delete todo
  const deleteTodo = (id: number) => {
    setTodos((getTodos() || []).filter((todo) => todo.id !== id));
  };
  
  // Calculate summary - ensure todos is always an array
  const currentTodos = getTodos();
  const todos = Array.isArray(currentTodos) ? currentTodos : [];
  const totalCount = todos.length;
  const completedCount = Array.isArray(todos) ? todos.filter((todo) => todo.completed).length : 0;
  const activeCount = totalCount - completedCount;
  
  return (
    <div className="todo-app">
      <header className="todo-header">
        <h1>Todo List</h1>
      </header>
      
      <AddTodoForm onAdd={addTodo} />
      
      <TodoList 
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
      
      <div className="todo-summary">
        <span>Total: {totalCount}</span>
        <span>Active: {activeCount}</span>
        <span>Completed: {completedCount}</span>
      </div>
      
      <style>{`
        .todo-app {
          max-width: 600px;
          margin: 20px auto;
          padding: 20px;
          background: #ffffff;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .todo-header {
          text-align: center;
          margin-bottom: 20px;
        }
        
        .todo-header h1 {
          color: #333;
          font-size: 2.5em;
          margin: 0;
        }
        
        .add-todo-form {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .todo-input {
          flex: 1;
          padding: 12px;
          font-size: 1em;
          border: 2px solid #ddd;
          border-radius: 5px;
          outline: none;
        }
        
        .todo-input:focus {
          border-color: #4CAF50;
        }
        
        .add-btn {
          padding: 12px 24px;
          font-size: 1em;
          background: #4CAF50;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          transition: background 0.3s;
        }
        
        .add-btn:hover {
          background: #45a049;
        }
        
        .todo-list {
          margin-bottom: 20px;
        }
        
        .todo-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          margin-bottom: 8px;
          background: #f9f9f9;
          border: 1px solid #ddd;
          border-radius: 5px;
          transition: all 0.3s;
        }
        
        .todo-item:hover {
          background: #f0f0f0;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        
        .todo-item.completed .todo-text {
          text-decoration: line-through;
          color: #999;
        }
        
        .todo-item input[type="checkbox"] {
          width: 20px;
          height: 20px;
          cursor: pointer;
        }
        
        .todo-text {
          flex: 1;
          font-size: 1.1em;
          color: #333;
        }
        
        .delete-btn {
          padding: 6px 12px;
          background: #f44336;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 0.9em;
          transition: background 0.3s;
        }
        
        .delete-btn:hover {
          background: #da190b;
        }
        
        .empty-state {
          text-align: center;
          padding: 40px;
          color: #999;
          font-size: 1.2em;
        }
        
        .todo-summary {
          display: flex;
          justify-content: space-around;
          padding: 15px;
          background: #f5f5f5;
          border-radius: 5px;
          font-weight: bold;
          color: #555;
        }
        
        .todo-summary span {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
      `}</style>
    </div>
  );
};

export { TodoApp };

