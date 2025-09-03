import { Component, OnInit, inject, computed, signal, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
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
  Filler
} from 'chart.js';
import { ParticipantsService } from '../../services/participants.service';
import { ChartService } from '../../services/chart.service';
import { DashboardStats, SkillDistribution } from '../../models/participant.model';

// Ensure Chart.js components are registered locally as well
Chart.register(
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
  Filler
);
Chart.defaults.responsive = true;
Chart.defaults.maintainAspectRatio = false;

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit, AfterViewInit {
  // Injected services
  private readonly participantsService = inject(ParticipantsService);
  private readonly chartService = inject(ChartService);

  @ViewChild('skillsChart', { static: false }) skillsChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('pieChart', { static: false }) pieChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('doughnutChart', { static: false }) doughnutChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('lineChart', { static: false }) lineChartRef!: ElementRef<HTMLCanvasElement>;

  // Store chart instances to destroy them when updating
  private skillsChartInstance: Chart | null = null;
  private pieChartInstance: Chart | null = null;
  private doughnutChartInstance: Chart | null = null;
  private lineChartInstance: Chart | null = null;

  // Component state
  readonly isLoading = signal(false);
  readonly stats = signal<DashboardStats | null>(null);
  readonly participants = computed(() => this.participantsService.participants());

  // Chart data as signals
  readonly skillsChartData = signal<any>({
    labels: ['Python', 'Angular', 'JavaScript', 'HTML', 'CSS', 'Java'],
    datasets: [
      {
        label: 'Average Skill Level',
        data: [7.5, 6.2, 8.1, 7.8, 6.9, 5.4],
        backgroundColor: [
          'rgba(63, 81, 181, 0.8)',
          'rgba(76, 175, 80, 0.8)',
          'rgba(255, 193, 7, 0.8)',
          'rgba(255, 87, 34, 0.8)',
          'rgba(156, 39, 176, 0.8)',
          'rgba(3, 169, 244, 0.8)'
        ]
      }
    ]
  });

  readonly skillsChartOptions = signal<any>({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Skills Comparison'
      },
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10
      }
    }
  });

  // Chart configuration
  skillsComparisonChart: ChartConfiguration<'bar'> = {
    type: 'bar',
    data: { labels: [], datasets: [] },
    options: {}
  };
  
  skillDistributionChart: ChartConfiguration<'pie'> = {
    type: 'pie',
    data: { labels: [], datasets: [] },
    options: {}
  };
  
  outcomeChart: ChartConfiguration<'doughnut'> = {
    type: 'doughnut',
    data: { labels: [], datasets: [] },
    options: {}
  };
  
  participantGrowthChart: ChartConfiguration<'line'> = {
    type: 'line',
    data: { labels: [], datasets: [] },
    options: {}
  };

  ngOnInit(): void {
    console.log('Dashboard component initialized');
    this.loadDashboardData();
  }

  ngAfterViewInit(): void {
    console.log('AfterViewInit - DOM ready, waiting for data...');
    // Charts will be created after data is loaded in loadDashboardData()
  }

  private createAllManualCharts(): void {
    console.log('Creating all manual charts...');
    // Destroy existing charts first to prevent duplicates
    this.destroyExistingCharts();
    
    this.createSkillsChart();
    this.createPieChart();
    this.createDoughnutChart();
    this.createLineChart();
  }

  private destroyExistingCharts(): void {
    if (this.skillsChartInstance) {
      this.skillsChartInstance.destroy();
      this.skillsChartInstance = null;
    }
    if (this.pieChartInstance) {
      this.pieChartInstance.destroy();
      this.pieChartInstance = null;
    }
    if (this.doughnutChartInstance) {
      this.doughnutChartInstance.destroy();
      this.doughnutChartInstance = null;
    }
    if (this.lineChartInstance) {
      this.lineChartInstance.destroy();
      this.lineChartInstance = null;
    }
  }

  private createSkillsChart(): void {
    if (this.skillsChartRef?.nativeElement) {
      console.log('Creating skills chart...');
      const ctx = this.skillsChartRef.nativeElement.getContext('2d');
      if (ctx) {
        const stats = this.stats();
        let chartData;
        let chartTitle;
        
        if (stats) {
          // Use real participant statistics
          chartData = [
            stats.avgPythonSkill || 0,
            stats.avgAngularSkill || 0,
            stats.avgJavascriptSkill || 0,
            stats.avgHtmlSkill || 0,
            stats.avgCssSkill || 0,
            stats.avgJavaSkill || 0
          ];
          chartTitle = 'Skills Comparison (Real Data)';
          console.log('Using real stats data:', stats);
        } else {
          // Fallback to test data if no stats available
          chartData = [7.5, 6.2, 8.1, 7.8, 6.9, 5.4];
          chartTitle = 'Skills Comparison (Test Data)';
          console.log('Using test data - no stats available');
        }
        
        try {
          this.skillsChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: ['Python', 'Angular', 'JavaScript', 'HTML', 'CSS', 'Java'],
              datasets: [{
                label: 'Average Skill Level',
                data: chartData,
                backgroundColor: [
                  'rgba(63, 81, 181, 0.8)',
                  'rgba(76, 175, 80, 0.8)',
                  'rgba(255, 193, 7, 0.8)',
                  'rgba(255, 87, 34, 0.8)',
                  'rgba(156, 39, 176, 0.8)',
                  'rgba(3, 169, 244, 0.8)'
                ],
                borderColor: [
                  'rgb(63, 81, 181)',
                  'rgb(76, 175, 80)',
                  'rgb(255, 193, 7)',
                  'rgb(255, 87, 34)',
                  'rgb(156, 39, 176)',
                  'rgb(3, 169, 244)'
                ],
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              plugins: {
                title: {
                  display: true,
                  text: chartTitle
                }
              },
              scales: {
                y: {
                  beginAtZero: true,
                  max: 10,
                  title: {
                    display: true,
                    text: 'Skill Level (0-10)'
                  }
                }
              }
            }
          });
          console.log('Skills chart created successfully:', this.skillsChartInstance);
        } catch (error) {
          console.error('Error creating skills chart:', error);
        }
      } else {
        console.error('Could not get canvas context for skills chart');
      }
    } else {
      console.log('Skills chart canvas not found');
    }
  }

  private createPieChart(): void {
    if (this.pieChartRef?.nativeElement) {
      const ctx = this.pieChartRef.nativeElement.getContext('2d');
      if (ctx) {
        const stats = this.stats();
        let chartData;
        let chartTitle;
        
        if (stats) {
          // Calculate overall skill distribution from all skills
          const participants = this.participants();
          let beginnerCount = 0;
          let intermediateCount = 0;
          let advancedCount = 0;
          
          console.log('Calculating skill distribution for', participants.length, 'participants');
          
          participants.forEach((participant, index) => {
            const avgSkill = (
              participant.python_skill +
              participant.angular_skill +
              participant.javascript_skill +
              participant.html_skill +
              participant.css_skill +
              participant.java_skill
            ) / 6;
            
            console.log(`Participant ${index + 1}: avg skill = ${avgSkill.toFixed(1)}`);
            
            if (avgSkill <= 3) beginnerCount++;
            else if (avgSkill <= 6) intermediateCount++;
            else advancedCount++;
          });
          
          console.log(`Distribution: Beginner=${beginnerCount}, Intermediate=${intermediateCount}, Advanced=${advancedCount}`);
          
          chartData = [beginnerCount, intermediateCount, advancedCount];
          chartTitle = 'Skill Distribution (Real Data)';
        } else {
          chartData = [30, 50, 20];
          chartTitle = 'Skill Distribution (Test Data)';
        }

        this.pieChartInstance = new Chart(ctx, {
          type: 'pie',
          data: {
            labels: ['Beginner (1-3)', 'Intermediate (4-6)', 'Advanced (7-10)'],
            datasets: [{
              data: chartData,
              backgroundColor: [
                'rgba(255, 99, 132, 0.8)',
                'rgba(54, 162, 235, 0.8)',
                'rgba(255, 205, 86, 0.8)'
              ],
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            plugins: {
              title: {
                display: true,
                text: chartTitle
              },
              legend: {
                display: true,
                position: 'bottom'
              }
            }
          }
        });
        console.log('Pie chart created successfully with data:', chartData);
      }
    }
  }

  private createDoughnutChart(): void {
    if (this.doughnutChartRef?.nativeElement) {
      const ctx = this.doughnutChartRef.nativeElement.getContext('2d');
      if (ctx) {
        this.doughnutChartInstance = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: ['Completed', 'In Progress', 'Not Started'],
            datasets: [{
              data: [60, 25, 15],
              backgroundColor: [
                'rgba(75, 192, 192, 0.8)',
                'rgba(255, 159, 64, 0.8)',
                'rgba(255, 99, 132, 0.8)'
              ],
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            plugins: {
              title: {
                display: true,
                text: 'Participant Outcomes'
              },
              legend: {
                display: true,
                position: 'bottom'
              }
            }
          }
        });
      }
    }
  }

  private createLineChart(): void {
    if (this.lineChartRef?.nativeElement) {
      const ctx = this.lineChartRef.nativeElement.getContext('2d');
      if (ctx) {
        this.lineChartInstance = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
              label: 'Participant Growth',
              data: [5, 12, 19, 27, 35, 42],
              borderColor: 'rgba(75, 192, 192, 1)',
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              fill: true,
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            plugins: {
              title: {
                display: true,
                text: 'Participant Growth Over Time'
              },
              legend: {
                display: true,
                position: 'bottom'
              }
            },
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }
        });
      }
    }
  }

  private loadDashboardData(): void {
    this.isLoading.set(true);
    
    // Load dashboard statistics
    this.participantsService.getDashboardStats().subscribe({
      next: (stats: DashboardStats) => {
        console.log('Dashboard stats loaded:', stats);
        this.stats.set(stats);
        // Small delay to ensure DOM is ready for charts
        setTimeout(() => {
          console.log('DOM ready, updating charts...');
          this.updateCharts();
          // Create manual charts with real data
          setTimeout(() => {
            this.createAllManualCharts();
            console.log('Chart update complete');
          }, 200);
        }, 100);
        this.isLoading.set(false);
      },
      error: (error: any) => {
        console.error('Error loading dashboard data:', error);
        this.isLoading.set(false);
      }
    });
  }

  private updateCharts(): void {
    console.log('Updating charts...');
    this.updateSkillsComparisonChart();
    this.updateSkillDistributionChart();
    this.updateOutcomeChart();
    this.updateParticipantGrowthChart();
    console.log('Charts updated. Skills chart data:', this.skillsComparisonChart.data);
  }

  private updateSkillsComparisonChart(): void {
    const stats = this.stats();
    if (!stats) {
      console.log('No stats available for skills comparison chart');
      // Add test data if no stats available
      this.skillsComparisonChart = {
        type: 'bar',
        data: {
          labels: ['Python', 'Angular', 'JavaScript', 'HTML', 'CSS', 'Java'],
          datasets: [
            {
              label: 'Average Skill Level',
              data: [7.5, 6.2, 8.1, 7.8, 6.9, 5.4],
              backgroundColor: [
                'rgba(63, 81, 181, 0.8)',
                'rgba(76, 175, 80, 0.8)',
                'rgba(255, 193, 7, 0.8)',
                'rgba(255, 87, 34, 0.8)',
                'rgba(156, 39, 176, 0.8)',
                'rgba(3, 169, 244, 0.8)'
              ],
              borderColor: [
                'rgb(63, 81, 181)',
                'rgb(76, 175, 80)',
                'rgb(255, 193, 7)',
                'rgb(255, 87, 34)',
                'rgb(156, 39, 176)',
                'rgb(3, 169, 244)'
              ],
              borderWidth: 1
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            title: {
              display: true,
              text: 'Skills Comparison (Test Data)'
            },
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 10,
              title: {
                display: true,
                text: 'Skill Level'
              }
            }
          }
        }
      };
      console.log('Test chart data set:', this.skillsComparisonChart);
      return;
    }
    
    console.log('Updating skills comparison chart with stats:', stats);
    
    this.skillsComparisonChart = {
      type: 'bar',
      data: {
        labels: ['Python', 'Angular', 'JavaScript', 'HTML', 'CSS', 'Java'],
        datasets: [
          {
            label: 'Average Skill Level',
            data: [
              stats.avgPythonSkill || 0,
              stats.avgAngularSkill || 0,
              stats.avgJavascriptSkill || 0,
              stats.avgHtmlSkill || 0,
              stats.avgCssSkill || 0,
              stats.avgJavaSkill || 0
            ],
            backgroundColor: [
              'rgba(63, 81, 181, 0.8)',
              'rgba(76, 175, 80, 0.8)',
              'rgba(255, 193, 7, 0.8)',
              'rgba(255, 87, 34, 0.8)',
              'rgba(156, 39, 176, 0.8)',
              'rgba(3, 169, 244, 0.8)'
            ],
            borderColor: [
              'rgb(63, 81, 181)',
              'rgb(76, 175, 80)',
              'rgb(255, 193, 7)',
              'rgb(255, 87, 34)',
              'rgb(156, 39, 176)',
              'rgb(3, 169, 244)'
            ],
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Average Skills Comparison'
          },
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 10,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    };
    
    console.log('Skills comparison chart configuration:', this.skillsComparisonChart);
  }

  private updateSkillDistributionChart(): void {
    const stats = this.stats();
    if (!stats) return;
    
    // Calculate overall skill distribution
    const totalSkills = Object.values(stats.skillDistributions).reduce(
      (acc: SkillDistribution, dist: SkillDistribution) => ({
        low: acc.low + dist.low,
        medium: acc.medium + dist.medium,
        high: acc.high + dist.high
      }),
      { low: 0, medium: 0, high: 0 } as SkillDistribution
    );

    this.skillDistributionChart = {
      type: 'pie',
      data: {
        labels: ['Beginner (1-3)', 'Intermediate (4-6)', 'Advanced (7-10)'],
        datasets: [
          {
            data: [totalSkills.low, totalSkills.medium, totalSkills.high],
            backgroundColor: [
              'rgba(244, 67, 54, 0.8)',
              'rgba(255, 152, 0, 0.8)',
              'rgba(76, 175, 80, 0.8)'
            ],
            borderColor: [
              'rgb(244, 67, 54)',
              'rgb(255, 152, 0)',
              'rgb(76, 175, 80)'
            ],
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Skill Level Distribution'
          },
          legend: {
            position: 'bottom'
          }
        }
      }
    };
  }

  private updateOutcomeChart(): void {
    const participants = this.participants();
    
    // Count outcomes
    const outcomeCounts = participants.reduce((acc: Record<string, number>, participant) => {
      acc[participant.outcome] = (acc[participant.outcome] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const labels = Object.keys(outcomeCounts);
    const data = Object.values(outcomeCounts);

    this.outcomeChart = {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [
          {
            data: data,
            backgroundColor: [
              'rgba(76, 175, 80, 0.8)',
              'rgba(244, 67, 54, 0.8)',
              'rgba(255, 193, 7, 0.8)',
              'rgba(63, 81, 181, 0.8)'
            ],
            borderColor: [
              'rgb(76, 175, 80)',
              'rgb(244, 67, 54)',
              'rgb(255, 193, 7)',
              'rgb(63, 81, 181)'
            ],
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Participant Outcomes'
          },
          legend: {
            position: 'bottom'
          }
        }
      }
    };
  }

  private updateParticipantGrowthChart(): void {
    const participants = this.participants();
    
    // Group participants by month
    const monthlyData = participants.reduce((acc: Record<string, number>, participant) => {
      const date = new Date(participant.created_at);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      acc[monthKey] = (acc[monthKey] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const sortedMonths = Object.keys(monthlyData).sort();
    const growthData: number[] = [];
    let cumulative = 0;
    
    sortedMonths.forEach(month => {
      cumulative += monthlyData[month];
      growthData.push(cumulative);
    });

    const monthLabels = sortedMonths.map(month => {
      const [year, monthNum] = month.split('-');
      return new Date(parseInt(year), parseInt(monthNum) - 1).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short' 
      });
    });

    this.participantGrowthChart = {
      type: 'line',
      data: {
        labels: monthLabels,
        datasets: [
          {
            label: 'Total Participants',
            data: growthData,
            fill: true,
            backgroundColor: 'rgba(63, 81, 181, 0.1)',
            borderColor: 'rgb(63, 81, 181)',
            borderWidth: 2,
            pointBackgroundColor: 'rgb(63, 81, 181)',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 4,
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Participant Growth Over Time'
          },
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    };
  }

  refreshData(): void {
    console.log('Refreshing dashboard data...');
    console.log('Current chart config:', this.skillsComparisonChart);
    this.loadDashboardData();
  }

  // KPI Card data getters
  get totalParticipants(): number {
    const stats = this.stats();
    return stats?.totalParticipants || 0;
  }

  get averageSkillLevel(): number {
    const stats = this.stats();
    if (!stats) return 0;
    
    const total = stats.avgPythonSkill + stats.avgAngularSkill + stats.avgJavascriptSkill + 
                 stats.avgHtmlSkill + stats.avgCssSkill + stats.avgJavaSkill;
    return Math.round((total / 6) * 10) / 10;
  }

  get completionRate(): number {
    const participants = this.participants();
    if (participants.length === 0) return 0;
    
    const completed = participants.filter(p => 
      p.outcome === 'Passed' || p.outcome === 'Failed'
    ).length;
    
    return Math.round((completed / participants.length) * 100);
  }

  get passRate(): number {
    const participants = this.participants();
    if (participants.length === 0) return 0;
    
    const passed = participants.filter(p => p.outcome === 'Passed').length;
    const completed = participants.filter(p => 
      p.outcome === 'Passed' || p.outcome === 'Failed'
    ).length;
    
    if (completed === 0) return 0;
    return Math.round((passed / completed) * 100);
  }
}
