import { Injectable } from '@angular/core';
import {
  Chart,
  CategoryScale,
  LinearScale,
  BarElement,
  BarController,
  LineController,
  LineElement,
  PointElement,
  PieController,
  DoughnutController,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ScriptableContext
} from 'chart.js';

/**
 * Service to initialize and configure Chart.js
 * Ensures all chart components are properly registered
 */
@Injectable({
  providedIn: 'root'
})
export class ChartService {
  private isInitialized = false;

  constructor() {
    this.initializeChart();
  }

  /**
   * Initialize Chart.js with all required components
   */
  private initializeChart(): void {
    if (this.isInitialized) {
      return;
    }

    // Register all Chart.js components
    Chart.register(
      // Scales
      CategoryScale,
      LinearScale,
      
      // Controllers
      BarController,
      LineController,
      PieController,
      DoughnutController,
      
      // Elements
      BarElement,
      LineElement,
      PointElement,
      ArcElement,
      
      // Plugins
      Title,
      Tooltip,
      Legend,
      Filler
    );

    // Set global defaults
    Chart.defaults.responsive = true;
    Chart.defaults.maintainAspectRatio = false;
    Chart.defaults.font = {
      family: 'Roboto, sans-serif',
      size: 12
    };
    Chart.defaults.color = '#666';

    // Configure default title styles
    Chart.defaults.plugins.title.display = true;
    Chart.defaults.plugins.title.font = {
      size: 16,
      weight: 'bold'
    };
    Chart.defaults.plugins.title.color = '#333';

    // Configure default tooltip styles
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    Chart.defaults.plugins.tooltip.titleColor = '#fff';
    Chart.defaults.plugins.tooltip.bodyColor = '#fff';

    this.isInitialized = true;
    console.log('Chart.js initialized successfully');
  }

  /**
   * Get Chart.js default colors for consistency
   */
  getDefaultColors(): string[] {
    return [
      'rgba(63, 81, 181, 0.8)',   // Indigo
      'rgba(76, 175, 80, 0.8)',   // Green
      'rgba(255, 193, 7, 0.8)',   // Amber
      'rgba(255, 87, 34, 0.8)',   // Deep Orange
      'rgba(156, 39, 176, 0.8)',  // Purple
      'rgba(3, 169, 244, 0.8)',   // Light Blue
      'rgba(244, 67, 54, 0.8)',   // Red
      'rgba(96, 125, 139, 0.8)'   // Blue Grey
    ];
  }

  /**
   * Get Chart.js border colors for consistency
   */
  getBorderColors(): string[] {
    return [
      'rgb(63, 81, 181)',   // Indigo
      'rgb(76, 175, 80)',   // Green
      'rgb(255, 193, 7)',   // Amber
      'rgb(255, 87, 34)',   // Deep Orange
      'rgb(156, 39, 176)',  // Purple
      'rgb(3, 169, 244)',   // Light Blue
      'rgb(244, 67, 54)',   // Red
      'rgb(96, 125, 139)'   // Blue Grey
    ];
  }

  /**
   * Check if Chart.js is properly initialized
   */
  isChartInitialized(): boolean {
    return this.isInitialized;
  }
}
