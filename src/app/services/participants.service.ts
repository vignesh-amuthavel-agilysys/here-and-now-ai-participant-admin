import { Injectable, signal, computed } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { LocalStorageService } from './local-storage.service';
import { 
  Participant, 
  CreateParticipantDto, 
  UpdateParticipantDto, 
  DashboardStats,
  SkillDistribution 
} from '../models/participant.model';

/**
 * Service to manage participant data with Local Storage persistence
 */
@Injectable({
  providedIn: 'root'
})
export class ParticipantsService {
  private readonly STORAGE_KEY = environment.storageKey;
  
  // Signals for reactive state management
  private participantsSignal = signal<Participant[]>([]);
  private loadingSignal = signal<boolean>(false);
  private errorSignal = signal<string | null>(null);

  // Computed signals for derived state
  public readonly participants = this.participantsSignal.asReadonly();
  public readonly loading = this.loadingSignal.asReadonly();
  public readonly error = this.errorSignal.asReadonly();
  public readonly participantCount = computed(() => this.participants().length);

  // BehaviorSubject for compatibility with existing patterns
  private participantsSubject = new BehaviorSubject<Participant[]>([]);
  public participants$ = this.participantsSubject.asObservable();

  constructor(private localStorageService: LocalStorageService) {
    this.loadParticipants();
    // Add sample data if no participants exist
    if (this.participants().length === 0) {
      this.addSampleData();
    }
  }

  /**
   * Add sample participants for testing
   */
  private addSampleData(): void {
    const sampleParticipants: CreateParticipantDto[] = [
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
        whatsapp: '+12345678901',
        whatsapp_country: 'US',
        linkedin: 'https://linkedin.com/in/johndoe',
        github_id: 'johndoe',
        python_skill: 8,
        angular_skill: 7,
        javascript_skill: 9,
        html_skill: 8,
        css_skill: 7,
        java_skill: 6,
        outcome: 'Passed'
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        whatsapp: '+919876543210',
        whatsapp_country: 'IN',
        linkedin: 'https://linkedin.com/in/janesmith',
        github_id: 'janesmith',
        python_skill: 6,
        angular_skill: 8,
        javascript_skill: 7,
        html_skill: 9,
        css_skill: 8,
        java_skill: 5,
        outcome: 'In Progress'
      },
      {
        name: 'Bob Johnson',
        email: 'bob.johnson@example.com',
        whatsapp: '+447700900123',
        whatsapp_country: 'GB',
        linkedin: 'https://linkedin.com/in/bobjohnson',
        github_id: 'bobjohnson',
        python_skill: 5,
        angular_skill: 6,
        javascript_skill: 8,
        html_skill: 7,
        css_skill: 6,
        java_skill: 7,
        outcome: 'Failed'
      }
    ];

    // Create sample participants
    sampleParticipants.forEach(participant => {
      this.create(participant).subscribe();
    });
  }

  /**
   * Load all participants from localStorage
   */
  private loadParticipants(): void {
    this.setLoading(true);
    this.setError(null);

    try {
      const participants = this.localStorageService.getItem<Participant[]>(this.STORAGE_KEY) || [];
      
      // Convert date strings back to Date objects
      const participantsWithDates = participants.map(p => ({
        ...p,
        created_at: new Date(p.created_at),
        updated_at: new Date(p.updated_at)
      }));

      this.participantsSignal.set(participantsWithDates);
      this.participantsSubject.next(participantsWithDates);
    } catch (error) {
      const errorMessage = 'Failed to load participants';
      this.setError(errorMessage);
      console.error(errorMessage, error);
    } finally {
      this.setLoading(false);
    }
  }

  /**
   * Save participants to localStorage
   */
  private saveParticipants(participants: Participant[]): boolean {
    try {
      const success = this.localStorageService.setItem(this.STORAGE_KEY, participants);
      if (success) {
        this.participantsSignal.set([...participants]);
        this.participantsSubject.next([...participants]);
        return true;
      } else {
        this.setError('Failed to save participants to storage');
        return false;
      }
    } catch (error) {
      this.setError('Failed to save participants');
      console.error('Error saving participants:', error);
      return false;
    }
  }

  /**
   * Generate unique ID for new participants
   */
  private generateId(): string {
    const timestamp = Date.now().toString(36);
    const randomStr = Math.random().toString(36).substring(2, 7);
    return `${timestamp}${randomStr}`;
  }

  /**
   * Set loading state
   */
  private setLoading(loading: boolean): void {
    this.loadingSignal.set(loading);
  }

  /**
   * Set error state
   */
  private setError(error: string | null): void {
    this.errorSignal.set(error);
  }

  /**
   * Get all participants
   */
  list(): Observable<Participant[]> {
    return of(this.participants());
  }

  /**
   * Get participant by ID
   */
  get(id: string): Observable<Participant | null> {
    const participant = this.participants().find(p => p.id === id) || null;
    if (!participant) {
      return throwError(() => new Error(`Participant with ID ${id} not found`));
    }
    return of(participant);
  }

  /**
   * Create a new participant
   */
  create(dto: CreateParticipantDto): Observable<Participant> {
    this.setLoading(true);
    this.setError(null);

    try {
      const now = new Date();
      const newParticipant: Participant = {
        id: this.generateId(),
        ...dto,
        created_at: now,
        updated_at: now
      };

      const currentParticipants = this.participants();
      const updatedParticipants = [...currentParticipants, newParticipant];

      if (this.saveParticipants(updatedParticipants)) {
        this.setLoading(false);
        return of(newParticipant);
      } else {
        this.setLoading(false);
        return throwError(() => new Error('Failed to create participant'));
      }
    } catch (error) {
      this.setLoading(false);
      this.setError('Failed to create participant');
      return throwError(() => error);
    }
  }

  /**
   * Update existing participant
   */
  update(id: string, dto: UpdateParticipantDto): Observable<Participant> {
    this.setLoading(true);
    this.setError(null);

    try {
      const currentParticipants = this.participants();
      const index = currentParticipants.findIndex(p => p.id === id);

      if (index === -1) {
        this.setLoading(false);
        return throwError(() => new Error(`Participant with ID ${id} not found`));
      }

      const updatedParticipant: Participant = {
        ...currentParticipants[index],
        ...dto,
        updated_at: new Date()
      };

      const updatedParticipants = [...currentParticipants];
      updatedParticipants[index] = updatedParticipant;

      if (this.saveParticipants(updatedParticipants)) {
        this.setLoading(false);
        return of(updatedParticipant);
      } else {
        this.setLoading(false);
        return throwError(() => new Error('Failed to update participant'));
      }
    } catch (error) {
      this.setLoading(false);
      this.setError('Failed to update participant');
      return throwError(() => error);
    }
  }

  /**
   * Delete participant by ID
   */
  remove(id: string): Observable<boolean> {
    this.setLoading(true);
    this.setError(null);

    try {
      const currentParticipants = this.participants();
      const filteredParticipants = currentParticipants.filter(p => p.id !== id);

      if (filteredParticipants.length === currentParticipants.length) {
        this.setLoading(false);
        return throwError(() => new Error(`Participant with ID ${id} not found`));
      }

      if (this.saveParticipants(filteredParticipants)) {
        this.setLoading(false);
        return of(true);
      } else {
        this.setLoading(false);
        return throwError(() => new Error('Failed to delete participant'));
      }
    } catch (error) {
      this.setLoading(false);
      this.setError('Failed to delete participant');
      return throwError(() => error);
    }
  }

  /**
   * Get dashboard statistics
   */
  getDashboardStats(): Observable<DashboardStats> {
    const participants = this.participants();
    
    if (participants.length === 0) {
      const emptyStats: DashboardStats = {
        totalParticipants: 0,
        avgPythonSkill: 0,
        avgAngularSkill: 0,
        avgJavascriptSkill: 0,
        avgHtmlSkill: 0,
        avgCssSkill: 0,
        avgJavaSkill: 0,
        skillDistributions: {}
      };
      return of(emptyStats);
    }

    // Calculate average skills (only for participants with skill > 0)
    const calculateAvg = (skillProperty: keyof Participant): number => {
      const validSkills = participants
        .map(p => p[skillProperty] as number)
        .filter(skill => skill > 0);
      
      return validSkills.length > 0 
        ? parseFloat((validSkills.reduce((sum, skill) => sum + skill, 0) / validSkills.length).toFixed(1))
        : 0;
    };

    // Calculate skill distributions
    const calculateSkillDistribution = (skillProperty: keyof Participant): SkillDistribution => {
      const skills = participants.map(p => p[skillProperty] as number).filter(skill => skill > 0);
      
      const low = skills.filter(skill => skill >= 1 && skill <= 3).length;
      const medium = skills.filter(skill => skill >= 4 && skill <= 6).length;
      const high = skills.filter(skill => skill >= 7 && skill <= 10).length;

      return { low, medium, high };
    };

    const stats: DashboardStats = {
      totalParticipants: participants.length,
      avgPythonSkill: calculateAvg('python_skill'),
      avgAngularSkill: calculateAvg('angular_skill'),
      avgJavascriptSkill: calculateAvg('javascript_skill'),
      avgHtmlSkill: calculateAvg('html_skill'),
      avgCssSkill: calculateAvg('css_skill'),
      avgJavaSkill: calculateAvg('java_skill'),
      skillDistributions: {
        python: calculateSkillDistribution('python_skill'),
        angular: calculateSkillDistribution('angular_skill'),
        javascript: calculateSkillDistribution('javascript_skill'),
        html: calculateSkillDistribution('html_skill'),
        css: calculateSkillDistribution('css_skill'),
        java: calculateSkillDistribution('java_skill')
      }
    };

    return of(stats);
  }

  /**
   * Search participants by name, email, or github_id
   */
  search(query: string): Observable<Participant[]> {
    const searchTerm = query.toLowerCase().trim();
    if (!searchTerm) {
      return this.list();
    }

    const filteredParticipants = this.participants().filter(participant =>
      participant.name.toLowerCase().includes(searchTerm) ||
      participant.email.toLowerCase().includes(searchTerm) ||
      participant.github_id.toLowerCase().includes(searchTerm)
    );

    return of(filteredParticipants);
  }

  /**
   * Initialize storage with sample data (for development/demo purposes)
   */
  initializeWithSampleData(): void {
    const sampleParticipants: CreateParticipantDto[] = [
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
        whatsapp: '+12345678901',
        whatsapp_country: 'US',
        linkedin: 'https://linkedin.com/in/johndoe',
        github_id: 'johndoe',
        python_skill: 8,
        angular_skill: 7,
        javascript_skill: 9,
        html_skill: 8,
        css_skill: 7,
        java_skill: 6,
        outcome: 'Excellent progress in full-stack development'
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        whatsapp: '+919876543210',
        whatsapp_country: 'IN',
        linkedin: 'https://linkedin.com/in/janesmith',
        github_id: 'janesmith',
        python_skill: 6,
        angular_skill: 9,
        javascript_skill: 8,
        html_skill: 9,
        css_skill: 8,
        java_skill: 5,
        outcome: 'Strong frontend development skills'
      }
    ];

    // Only initialize if no data exists
    if (this.participants().length === 0) {
      sampleParticipants.forEach(participant => {
        this.create(participant).subscribe();
      });
    }
  }
}
