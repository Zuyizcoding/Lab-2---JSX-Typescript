// src/dashboard.tsx
/** @jsx createElement */

import { createElement, useState, ComponentProps } from './jsx-runtime';
import { Chart, ChartType } from './chart';
import { Card, Select, Button } from './components';
import { DataService, DataPoint } from './data-service';

// Dashboard component
const Dashboard = (props: ComponentProps) => {
  // State management
  const [getChartType, setChartType] = useState<ChartType>('bar');
  const [getData, setData] = useState<DataPoint[]>(DataService.getMonthlySalesData());
  const [getDataset, setDataset] = useState<string>('sales');
  const [getAutoRefresh, setAutoRefresh] = useState<boolean>(false);
  
  // Chart type options
  const chartTypeOptions = [
    { value: 'bar', label: 'Bar Chart' },
    { value: 'line', label: 'Line Chart' },
    { value: 'pie', label: 'Pie Chart' }
  ];
  
  // Dataset options
  const datasetOptions = [
    { value: 'sales', label: 'Monthly Sales' },
    { value: 'budget', label: 'Department Budget' },
    { value: 'growth', label: 'Growth Trend' },
    { value: 'random', label: 'Random Data' }
  ];
  
  // Handle chart type change
  const handleChartTypeChange = (e: Event) => {
    const value = (e.target as HTMLSelectElement).value as ChartType;
    setChartType(value);
  };
  
  // Handle dataset change
  const handleDatasetChange = (e: Event) => {
    const value = (e.target as HTMLSelectElement).value;
    setDataset(value);
    
    switch (value) {
      case 'sales':
        setData(DataService.getMonthlySalesData());
        break;
      case 'budget':
        setData(DataService.getDepartmentBudgetData());
        break;
      case 'growth':
        setData(DataService.getGrowthTrendData());
        break;
      case 'random':
        setData(DataService.generateCategoryData(6));
        break;
    }
  };
  
  // Refresh data
  const handleRefresh = () => {
    const currentData = getData();
    setData(DataService.getRealtimeUpdate(currentData));
  };
  
  // Toggle auto-refresh
  const toggleAutoRefresh = () => {
    const newValue = !getAutoRefresh();
    setAutoRefresh(newValue);
    
    if (newValue) {
      // Simulate auto-refresh every 2 seconds
      const interval = setInterval(() => {
        if (getAutoRefresh()) {
          handleRefresh();
        } else {
          clearInterval(interval);
        }
      }, 2000);
    }
  };
  
  // Calculate statistics
  const currentData = getData();
  const total = currentData.reduce((sum, point) => sum + point.value, 0);
  const average = total / currentData.length;
  const max = Math.max(...currentData.map(d => d.value));
  const min = Math.min(...currentData.map(d => d.value));
  
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>📊 Analytics Dashboard</h1>
        <p>Real-time data visualization and insights</p>
      </header>
      
      <div className="controls-panel">
        <Card title="Controls" className="controls-card">
          <div className="control-group">
            <label>Chart Type:</label>
            <Select
              value={getChartType()}
              onChange={handleChartTypeChange}
              options={chartTypeOptions}
            />
          </div>
          
          <div className="control-group">
            <label>Dataset:</label>
            <Select
              value={getDataset()}
              onChange={handleDatasetChange}
              options={datasetOptions}
            />
          </div>
          
          <div className="control-buttons">
            <Button onClick={handleRefresh} variant="primary">
              🔄 Refresh Data
            </Button>
            <Button 
              onClick={toggleAutoRefresh} 
              variant={getAutoRefresh() ? 'danger' : 'success'}
            >
              {getAutoRefresh() ? '⏸ Stop Auto-Refresh' : '▶ Auto-Refresh'}
            </Button>
          </div>
        </Card>
        
        <Card title="Statistics" className="stats-card">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-label">Total</div>
              <div className="stat-value">{Math.round(total)}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Average</div>
              <div className="stat-value">{Math.round(average)}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Maximum</div>
              <div className="stat-value">{Math.round(max)}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Minimum</div>
              <div className="stat-value">{Math.round(min)}</div>
            </div>
          </div>
        </Card>
      </div>
      
      <div className="chart-section">
        <Chart 
          data={currentData}
          type={getChartType()}
          width={800}
          height={500}
          title={`${datasetOptions.find(o => o.value === getDataset())?.label} - ${chartTypeOptions.find(o => o.value === getChartType())?.label}`}
        />
      </div>
      
      <div className="data-table">
        <Card title="Data Table">
          <table>
            <thead>
              <tr>
                <th>Label</th>
                <th>Value</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((point, index) => (
                <tr key={index}>
                  <td>
                    <span 
                      className="color-indicator" 
                      style={{ backgroundColor: point.color || '#999' }}
                    />
                    {point.label}
                  </td>
                  <td>{Math.round(point.value)}</td>
                  <td>{((point.value / total) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
      
      <style>{`
        .dashboard {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px;
          background: #f5f5f5;
          min-height: 100vh;
        }
        
        .dashboard-header {
          text-align: center;
          margin-bottom: 30px;
          padding: 30px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }
        
        .dashboard-header h1 {
          margin: 0 0 10px 0;
          font-size: 2.5em;
        }
        
        .dashboard-header p {
          margin: 0;
          font-size: 1.2em;
          opacity: 0.9;
        }
        
        .controls-panel {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        
        .controls-card .card-content,
        .stats-card .card-content {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .control-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .control-group label {
          font-weight: bold;
          color: #555;
        }
        
        .control-buttons {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }
        
        .control-buttons button {
          flex: 1;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }
        
        .stat-item {
          text-align: center;
          padding: 15px;
          background: #f9f9f9;
          border-radius: 8px;
          border: 2px solid #e0e0e0;
        }
        
        .stat-label {
          font-size: 0.9em;
          color: #777;
          margin-bottom: 5px;
        }
        
        .stat-value {
          font-size: 2em;
          font-weight: bold;
          color: #333;
        }
        
        .chart-section {
          margin-bottom: 20px;
        }
        
        .data-table table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .data-table th,
        .data-table td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #ddd;
        }
        
        .data-table th {
          background: #f5f5f5;
          font-weight: bold;
          color: #333;
        }
        
        .data-table tr:hover {
          background: #f9f9f9;
        }
        
        .color-indicator {
          display: inline-block;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          margin-right: 8px;
        }
        
        @media (max-width: 768px) {
          .controls-panel {
            grid-template-columns: 1fr;
          }
          
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export { Dashboard };

