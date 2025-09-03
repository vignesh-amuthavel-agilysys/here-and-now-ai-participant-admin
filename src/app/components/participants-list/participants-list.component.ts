import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import { ParticipantsService } from '../../services/participants.service';
import { NotificationService } from '../../services/notification.service';
import { Participant } from '../../models/participant.model';
import { DeleteConfirmationDialogComponent } from '../delete-confirmation-dialog/delete-confirmation-dialog.component';

@Component({
  selector: 'app-participants-list',
  templateUrl: './participants-list.component.html',
  styleUrls: ['./participants-list.component.scss'],
  standalone: false
})
export class ParticipantsListComponent implements OnInit, AfterViewInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  
  // Signals for reactive state
  private participantsSignal = signal<Participant[]>([]);
  private searchQuerySignal = signal<string>('');
  private loadingSignal = signal<boolean>(false);
  
  // Computed signals
  public readonly participants = this.participantsSignal.asReadonly();
  public readonly searchQuery = this.searchQuerySignal.asReadonly();
  public readonly loading = this.loadingSignal.asReadonly();
  public readonly filteredParticipants = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) {
      return this.participants();
    }
    return this.participants().filter(participant =>
      participant.name.toLowerCase().includes(query) ||
      participant.email.toLowerCase().includes(query) ||
      participant.github_id.toLowerCase().includes(query)
    );
  });

  // Material Table
  dataSource = new MatTableDataSource<Participant>([]);
  displayedColumns: string[] = [
    'name',
    'email',
    'whatsapp',
    'linkedin',
    'github_id',
    'created_at',
    'actions'
  ];

  // Search subject for debouncing
  private searchSubject = new Subject<string>();

  constructor(
    private participantsService: ParticipantsService,
    private notificationService: NotificationService,
    private dialog: MatDialog,
    private router: Router
  ) {
    // Setup search debouncing
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(query => {
      this.searchQuerySignal.set(query);
      this.updateDataSource();
    });
  }

  ngOnInit(): void {
    this.loadParticipants();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Load all participants
   */
  private loadParticipants(): void {
    this.loadingSignal.set(true);
    
    this.participantsService.list().pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (participants) => {
        this.participantsSignal.set(participants);
        this.updateDataSource();
        this.loadingSignal.set(false);
      },
      error: (error) => {
        console.error('Error loading participants:', error);
        this.notificationService.showError('Failed to load participants');
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Update the table data source
   */
  private updateDataSource(): void {
    this.dataSource.data = this.filteredParticipants();
  }

  /**
   * Handle search input
   */
  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value);
  }

  /**
   * Clear search
   */
  clearSearch(): void {
    this.searchQuerySignal.set('');
    this.updateDataSource();
  }

  /**
   * Navigate to create new participant
   */
  createParticipant(): void {
    this.router.navigate(['/participants/new']);
  }

  /**
   * Navigate to view participant details
   */
  viewParticipant(participant: Participant): void {
    this.router.navigate(['/participants', participant.id]);
  }

  /**
   * Navigate to edit participant
   */
  editParticipant(participant: Participant): void {
    this.router.navigate(['/participants', participant.id, 'edit']);
  }

  /**
   * Delete participant with confirmation
   */
  deleteParticipant(participant: Participant): void {
    const dialogRef = this.dialog.open(DeleteConfirmationDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Participant',
        message: `Are you sure you want to delete "${participant.name}"? This action cannot be undone.`,
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.performDelete(participant);
      }
    });
  }

  /**
   * Perform the actual delete operation
   */
  private performDelete(participant: Participant): void {
    this.loadingSignal.set(true);
    
    this.participantsService.remove(participant.id).pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: () => {
        this.notificationService.showSuccess(`"${participant.name}" has been deleted`);
        this.loadParticipants(); // Reload the list
      },
      error: (error) => {
        console.error('Error deleting participant:', error);
        this.notificationService.showError('Failed to delete participant');
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Refresh the participant list
   */
  refresh(): void {
    this.loadParticipants();
  }

  /**
   * Format date for display
   */
  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  }

  /**
   * Open LinkedIn profile in new tab
   */
  openLinkedIn(url: string): void {
    if (url && url.startsWith('http')) {
      window.open(url, '_blank');
    }
  }

  /**
   * Open WhatsApp chat
   */
  openWhatsApp(number: string): void {
    if (number) {
      const cleanNumber = number.replace(/\D/g, '');
      window.open(`https://wa.me/${cleanNumber}`, '_blank');
    }
  }

  /**
   * Copy email to clipboard
   */
  copyEmail(email: string): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        this.notificationService.showInfo('Email copied to clipboard');
      }).catch(() => {
        this.notificationService.showError('Failed to copy email');
      });
    }
  }
}
