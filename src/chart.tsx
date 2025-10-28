// src/chart.tsx
/** @jsx createElement */

import { createElement, ComponentProps } from './jsx-runtime';
import { DataPoint } from './data-service';

// Chart types
export type ChartType = 'bar' | 'line' | 'pie';

// Chart component props
interface ChartProps extends ComponentProps {
  data: DataPoint[];
  type: ChartType;
  width?: number;
  height?: number;
  title?: string;
}

// Chart component using Canvas
const Chart = (props: ChartProps) => {
  const { data, type, width = 600, height = 400, title } = props;
  
  // Ref callback to get canvas element
  const canvasRef = (canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    
    // Use setTimeout to ensure canvas is fully mounted
    setTimeout(() => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      
      // Clear canvas
      ctx.clearRect(0, 0, width, height);
      
      // Draw based on chart type
      switch (type) {
        case 'bar':
          drawBarChart(ctx, data, width, height);
          break;
        case 'line':
          drawLineChart(ctx, data, width, height);
          break;
        case 'pie':
          drawPieChart(ctx, data, width, height);
          break;
      }
    }, 0);
  };
  
  return (
    <div className="chart-container">
      {title && <h3 className="chart-title">{title}</h3>}
      <canvas 
        ref={canvasRef}
        width={width}
        height={height}
        className="chart-canvas"
      />
      <style>{`
        .chart-container {
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          margin: 10px;
        }
        .chart-title {
          text-align: center;
          margin: 0 0 15px 0;
          color: #333;
          font-size: 1.5em;
        }
        .chart-canvas {
          display: block;
          margin: 0 auto;
          cursor: crosshair;
        }
      `}</style>
    </div>
  );
};

// Draw bar chart
function drawBarChart(
  ctx: CanvasRenderingContext2D, 
  data: DataPoint[], 
  width: number, 
  height: number
): void {
  const padding = 60;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  
  // Find max value
  const maxValue = Math.max(...data.map(d => d.value));
  
  // Calculate bar width
  const barWidth = chartWidth / data.length * 0.8;
  const barSpacing = chartWidth / data.length * 0.2;
  
  // Draw axes
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, height - padding);
  ctx.lineTo(width - padding, height - padding);
  ctx.stroke();
  
  // Draw bars
  data.forEach((point, index) => {
    const barHeight = (point.value / maxValue) * chartHeight;
    const x = padding + (index * (barWidth + barSpacing)) + barSpacing / 2;
    const y = height - padding - barHeight;
    
    // Draw bar
    ctx.fillStyle = point.color || '#36A2EB';
    ctx.fillRect(x, y, barWidth, barHeight);
    
    // Draw value on top
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(Math.round(point.value).toString(), x + barWidth / 2, y - 5);
    
    // Draw label
    ctx.save();
    ctx.translate(x + barWidth / 2, height - padding + 15);
    ctx.rotate(-Math.PI / 6);
    ctx.textAlign = 'right';
    ctx.fillText(point.label, 0, 0);
    ctx.restore();
  });
  
  // Draw y-axis labels
  ctx.fillStyle = '#666';
  ctx.font = '12px Arial';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 5; i++) {
    const value = (maxValue / 5) * i;
    const y = height - padding - (chartHeight / 5) * i;
    ctx.fillText(Math.round(value).toString(), padding - 10, y + 4);
    
    // Draw grid line
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }
}

// Draw line chart
function drawLineChart(
  ctx: CanvasRenderingContext2D, 
  data: DataPoint[], 
  width: number, 
  height: number
): void {
  const padding = 60;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  
  // Find max value
  const maxValue = Math.max(...data.map(d => d.value));
  
  // Draw axes
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, height - padding);
  ctx.lineTo(width - padding, height - padding);
  ctx.stroke();
  
  // Draw grid lines and y-axis labels
  ctx.fillStyle = '#666';
  ctx.font = '12px Arial';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 5; i++) {
    const value = (maxValue / 5) * i;
    const y = height - padding - (chartHeight / 5) * i;
    ctx.fillText(Math.round(value).toString(), padding - 10, y + 4);
    
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }
  
  // Calculate points
  const points = data.map((point, index) => {
    const x = padding + (chartWidth / (data.length - 1)) * index;
    const y = height - padding - (point.value / maxValue) * chartHeight;
    return { x, y, ...point };
  });
  
  // Draw line
  ctx.strokeStyle = '#36A2EB';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.stroke();
  
  // Draw points
  points.forEach((point, index) => {
    // Draw circle
    ctx.fillStyle = point.color || '#FF6384';
    ctx.beginPath();
    ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw border
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw value
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(Math.round(point.value).toString(), point.x, point.y - 15);
    
    // Draw label
    ctx.fillText(point.label, point.x, height - padding + 20);
  });
}

// Draw pie chart
function drawPieChart(
  ctx: CanvasRenderingContext2D, 
  data: DataPoint[], 
  width: number, 
  height: number
): void {
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 80;
  
  // Calculate total
  const total = data.reduce((sum, point) => sum + point.value, 0);
  
  // Draw slices
  let currentAngle = -Math.PI / 2; // Start at top
  
  data.forEach((point, index) => {
    const sliceAngle = (point.value / total) * Math.PI * 2;
    
    // Draw slice
    ctx.fillStyle = point.color || '#999';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
    ctx.closePath();
    ctx.fill();
    
    // Draw border
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Calculate label position
    const labelAngle = currentAngle + sliceAngle / 2;
    const labelX = centerX + Math.cos(labelAngle) * (radius + 30);
    const labelY = centerY + Math.sin(labelAngle) * (radius + 30);
    
    // Draw label
    ctx.fillStyle = '#333';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = labelX > centerX ? 'left' : 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(point.label, labelX, labelY);
    
    // Draw percentage
    ctx.font = '11px Arial';
    const percentage = ((point.value / total) * 100).toFixed(1) + '%';
    ctx.fillText(percentage, labelX, labelY + 15);
    
    currentAngle += sliceAngle;
  });
  
  // Draw center circle for donut effect (optional)
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 0.4, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw total in center
  ctx.fillStyle = '#333';
  ctx.font = 'bold 16px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Total', centerX, centerY - 10);
  ctx.font = '14px Arial';
  ctx.fillText(Math.round(total).toString(), centerX, centerY + 10);
}

export { Chart };

