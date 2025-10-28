// src/data-service.ts

// Interface for chart data points
export interface DataPoint {
  label: string;
  value: number;
  color?: string;
}

// Interface for time-series data
export interface TimeSeriesData {
  timestamp: number;
  value: number;
}

// Mock data service
export class DataService {
  private static colors = [
    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', 
    '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
  ];

  // Generate mock bar/pie chart data
  static generateCategoryData(count: number = 5): DataPoint[] {
    const categories = ['Sales', 'Marketing', 'Development', 'Support', 'Operations', 'HR', 'Finance'];
    const data: DataPoint[] = [];
    
    for (let i = 0; i < Math.min(count, categories.length); i++) {
      data.push({
        label: categories[i],
        value: Math.floor(Math.random() * 100) + 20,
        color: this.colors[i % this.colors.length]
      });
    }
    
    return data;
  }

  // Generate mock time-series data for line charts
  static generateTimeSeriesData(points: number = 12): TimeSeriesData[] {
    const now = Date.now();
    const data: TimeSeriesData[] = [];
    
    for (let i = points - 1; i >= 0; i--) {
      data.push({
        timestamp: now - (i * 24 * 60 * 60 * 1000), // One day apart
        value: Math.floor(Math.random() * 50) + 30 + (i * 2) // Trending upward
      });
    }
    
    return data;
  }

  // Simulate real-time data updates
  static getRealtimeUpdate(currentData: DataPoint[]): DataPoint[] {
    return currentData.map(point => ({
      ...point,
      value: Math.max(10, point.value + (Math.random() - 0.5) * 10)
    }));
  }

  // Filter data by value threshold
  static filterByThreshold(data: DataPoint[], threshold: number): DataPoint[] {
    return data.filter(point => point.value >= threshold);
  }

  // Generate random monthly sales data
  static getMonthlySalesData(): DataPoint[] {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map((month, index) => ({
      label: month,
      value: Math.floor(Math.random() * 80) + 20,
      color: this.colors[index % this.colors.length]
    }));
  }

  // Generate department budget data
  static getDepartmentBudgetData(): DataPoint[] {
    return [
      { label: 'Engineering', value: 450000, color: '#36A2EB' },
      { label: 'Sales', value: 320000, color: '#FF6384' },
      { label: 'Marketing', value: 280000, color: '#FFCE56' },
      { label: 'Operations', value: 190000, color: '#4BC0C0' },
      { label: 'HR', value: 150000, color: '#9966FF' }
    ];
  }

  // Generate growth trend data
  static getGrowthTrendData(): DataPoint[] {
    const quarters = ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'];
    let baseValue = 100;
    
    return quarters.map((quarter, index) => {
      baseValue = baseValue * (1 + Math.random() * 0.3);
      return {
        label: quarter,
        value: Math.floor(baseValue),
        color: this.colors[index]
      };
    });
  }
}

