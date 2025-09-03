import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

/**
 * Service to show user notifications using Material Snackbar
 */
@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private defaultConfig: MatSnackBarConfig = {
    duration: 4000,
    horizontalPosition: 'end',
    verticalPosition: 'top',
  };

  constructor(private snackBar: MatSnackBar) {}

  /**
   * Show success notification
   */
  showSuccess(message: string, action?: string): void {
    this.snackBar.open(message, action, {
      ...this.defaultConfig,
      panelClass: ['success-snackbar']
    });
  }

  /**
   * Show error notification
   */
  showError(message: string, action?: string): void {
    this.snackBar.open(message, action || 'Dismiss', {
      ...this.defaultConfig,
      duration: 6000, // Longer duration for errors
      panelClass: ['error-snackbar']
    });
  }

  /**
   * Show info notification
   */
  showInfo(message: string, action?: string): void {
    this.snackBar.open(message, action, {
      ...this.defaultConfig,
      panelClass: ['info-snackbar']
    });
  }

  /**
   * Show warning notification
   */
  showWarning(message: string, action?: string): void {
    this.snackBar.open(message, action, {
      ...this.defaultConfig,
      duration: 5000,
      panelClass: ['warning-snackbar']
    });
  }

  /**
   * Show custom notification
   */
  showCustom(message: string, config?: MatSnackBarConfig): void {
    this.snackBar.open(message, 'OK', {
      ...this.defaultConfig,
      ...config
    });
  }

  /**
   * Dismiss all notifications
   */
  dismiss(): void {
    this.snackBar.dismiss();
  }
}
