import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Participant, CreateParticipantDto, UpdateParticipantDto } from '../../models/participant.model';
import { ParticipantsService } from '../../services/participants.service';
import { NotificationService } from '../../services/notification.service';
import { PhoneValidationService, Country } from '../../services/phone-validation.service';
import { PhoneValidators } from '../../validators/phone.validators';

@Component({
  selector: 'app-participant-form',
  standalone: false,
  templateUrl: './participant-form.html',
  styleUrl: './participant-form.scss'
})
export class ParticipantForm implements OnInit {
  // Injected services
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly participantsService = inject(ParticipantsService);
  private readonly notificationService = inject(NotificationService);
  private readonly phoneService = inject(PhoneValidationService);

  // Component state
  readonly isEditMode = signal(false);
  readonly isViewMode = signal(false);
  readonly isLoading = signal(false);
  readonly participant = signal<Participant | null>(null);

  // Phone validation
  countries: Country[] = [];
  selectedCountry: Country | null = null;

  // Form
  participantForm!: FormGroup;

  ngOnInit(): void {
    this.countries = this.phoneService.getCountries();
    this.selectedCountry = this.phoneService.getDefaultCountry();
    this.initializeForm();
    this.checkEditMode();
  }

  private initializeForm(): void {
    this.participantForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      whatsapp_country: [this.selectedCountry?.code || 'IN', [Validators.required]],
      whatsapp: ['', [
        Validators.required,
        PhoneValidators.createPhoneValidator(
          this.phoneService, 
          () => this.participantForm?.get('whatsapp_country')?.value || 'IN'
        )
      ]],
      linkedin: ['', [Validators.required, Validators.pattern(/^https?:\/\/(www\.)?linkedin\.com\/.*$/)]],
      github_id: ['', [Validators.required, Validators.minLength(1)]],
      python_skill: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
      angular_skill: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
      javascript_skill: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
      html_skill: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
      css_skill: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
      java_skill: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
      outcome: ['', [Validators.required]]
    });

    // Update selected country when country changes
    this.participantForm.get('whatsapp_country')?.valueChanges.subscribe(countryCode => {
      this.selectedCountry = this.phoneService.getCountryByCode(countryCode);
      // Re-validate phone number when country changes
      this.participantForm.get('whatsapp')?.updateValueAndValidity();
    });
  }

  private checkEditMode(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const url = this.route.snapshot.url;
      const isEdit = url.some(segment => segment.path === 'edit');
      
      if (isEdit) {
        this.isEditMode.set(true);
        this.isViewMode.set(false);
      } else {
        this.isEditMode.set(false);
        this.isViewMode.set(true);
      }
      
      this.loadParticipant(id);
      
      // If in view mode, disable the form
      if (this.isViewMode()) {
        this.participantForm.disable();
      }
    }
  }

  private loadParticipant(id: string): void {
    this.isLoading.set(true);
    
    this.participantsService.get(id).subscribe({
      next: (participant: Participant | null) => {
        if (participant) {
          this.participant.set(participant);
          this.populateForm(participant);
        } else {
          this.notificationService.showError('Participant not found');
          this.router.navigate(['/participants']);
        }
        this.isLoading.set(false);
      },
      error: (error: any) => {
        console.error('Error loading participant:', error);
        this.notificationService.showError('Failed to load participant data');
        this.isLoading.set(false);
        this.router.navigate(['/participants']);
      }
    });
  }

  private populateForm(participant: Participant): void {
    // Parse existing phone number if it's in international format
    const phoneData = this.phoneService.parseInternationalNumber(participant.whatsapp);
    
    this.participantForm.patchValue({
      name: participant.name,
      email: participant.email,
      whatsapp_country: participant.whatsapp_country || (phoneData?.countryCode) || 'IN',
      whatsapp: phoneData?.phoneNumber || participant.whatsapp.replace(/^\+\d+/, ''),
      linkedin: participant.linkedin,
      github_id: participant.github_id,
      python_skill: participant.python_skill,
      angular_skill: participant.angular_skill,
      javascript_skill: participant.javascript_skill,
      html_skill: participant.html_skill,
      css_skill: participant.css_skill,
      java_skill: participant.java_skill,
      outcome: participant.outcome
    });
  }

  onSubmit(): void {
    if (this.participantForm.valid) {
      this.isLoading.set(true);
      const formValue = this.participantForm.value;

      if (this.isEditMode()) {
        this.updateParticipant(formValue);
      } else {
        this.createParticipant(formValue);
      }
    } else {
      this.markFormGroupTouched(this.participantForm);
      this.notificationService.showError('Please fill in all required fields correctly');
    }
  }

  private createParticipant(formValue: any): void {
    // Format phone number with country code
    const phoneValidation = this.phoneService.validatePhoneNumber(
      formValue.whatsapp, 
      formValue.whatsapp_country
    );

    const newParticipant: CreateParticipantDto = {
      name: formValue.name,
      email: formValue.email,
      whatsapp: phoneValidation.formattedNumber || formValue.whatsapp,
      whatsapp_country: formValue.whatsapp_country,
      linkedin: formValue.linkedin,
      github_id: formValue.github_id,
      python_skill: Number(formValue.python_skill),
      angular_skill: Number(formValue.angular_skill),
      javascript_skill: Number(formValue.javascript_skill),
      html_skill: Number(formValue.html_skill),
      css_skill: Number(formValue.css_skill),
      java_skill: Number(formValue.java_skill),
      outcome: formValue.outcome
    };

    this.participantsService.create(newParticipant).subscribe({
      next: (participant: Participant) => {
        this.notificationService.showSuccess('Participant created successfully!');
        this.router.navigate(['/participants']);
      },
      error: (error: any) => {
        console.error('Error creating participant:', error);
        this.notificationService.showError('Failed to create participant. Please try again.');
        this.isLoading.set(false);
      }
    });
  }

  private updateParticipant(formValue: any): void {
    if (!this.participant()) return;

    // Format phone number with country code
    const phoneValidation = this.phoneService.validatePhoneNumber(
      formValue.whatsapp, 
      formValue.whatsapp_country
    );

    const updatedParticipant: UpdateParticipantDto = {
      name: formValue.name,
      email: formValue.email,
      whatsapp: phoneValidation.formattedNumber || formValue.whatsapp,
      whatsapp_country: formValue.whatsapp_country,
      linkedin: formValue.linkedin,
      github_id: formValue.github_id,
      python_skill: Number(formValue.python_skill),
      angular_skill: Number(formValue.angular_skill),
      javascript_skill: Number(formValue.javascript_skill),
      html_skill: Number(formValue.html_skill),
      css_skill: Number(formValue.css_skill),
      java_skill: Number(formValue.java_skill),
      outcome: formValue.outcome
    };

    this.participantsService.update(this.participant()!.id, updatedParticipant).subscribe({
      next: (participant: Participant) => {
        this.notificationService.showSuccess('Participant updated successfully!');
        this.router.navigate(['/participants']);
      },
      error: (error: any) => {
        console.error('Error updating participant:', error);
        this.notificationService.showError('Failed to update participant. Please try again.');
        this.isLoading.set(false);
      }
    });
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  onCancel(): void {
    this.router.navigate(['/participants']);
  }

  onEdit(): void {
    if (this.participant()) {
      this.router.navigate(['/participants', this.participant()!.id, 'edit']);
    }
  }

  getErrorMessage(controlName: string): string {
    const control = this.participantForm.get(controlName);
    if (!control || !control.errors || !control.touched) return '';

    const errors = control.errors;
    if (errors['required']) return 'This field is required';
    if (errors['email']) return 'Please enter a valid email address';
    if (errors['minlength']) return `Minimum length is ${errors['minlength'].requiredLength}`;
    if (errors['pattern']) return 'Please enter a valid format';
    if (errors['min']) return `Minimum value is ${errors['min'].min}`;
    if (errors['max']) return `Maximum value is ${errors['max'].max}`;
    if (errors['phoneNumber']) return errors['phoneNumber'].message;
    if (errors['invalidCountry']) return 'Please select a valid country';
    
    return 'Invalid input';
  }

  // Skill level labels for better UX
  getSkillLevelText(value: number): string {
    if (value <= 2) return 'Beginner';
    if (value <= 4) return 'Basic';
    if (value <= 6) return 'Intermediate';
    if (value <= 8) return 'Advanced';
    return 'Expert';
  }

  // Phone validation helper methods
  onCountryChange(): void {
    const countryCode = this.participantForm.get('whatsapp_country')?.value;
    this.selectedCountry = this.phoneService.getCountryByCode(countryCode);
    
    // Clear phone number when country changes
    this.participantForm.get('whatsapp')?.setValue('');
    this.participantForm.get('whatsapp')?.updateValueAndValidity();
  }

  onPhoneInput(event: any): void {
    let value = event.target.value;
    // Remove non-numeric characters except spaces and dashes for better UX
    value = value.replace(/[^\d\s-]/g, '');
    event.target.value = value;
    this.participantForm.get('whatsapp')?.setValue(value);
  }

  getSelectedCountry(): Country | null {
    return this.selectedCountry;
  }

  getSelectedCountryCode(): string {
    return this.selectedCountry?.countryCode || '+91';
  }

  getPhonePlaceholder(): string {
    return this.selectedCountry?.placeholder || '9876543210';
  }

  getPhoneMaxLength(): number {
    return this.selectedCountry?.maxLength || 10;
  }

  isPhoneValid(): boolean {
    const phoneControl = this.participantForm.get('whatsapp');
    const countryControl = this.participantForm.get('whatsapp_country');
    
    if (!phoneControl?.value || !countryControl?.value) return false;
    
    const result = this.phoneService.validatePhoneNumber(
      phoneControl.value,
      countryControl.value
    );
    
    return result.isValid;
  }

  getFormattedPhonePreview(): string {
    const phoneControl = this.participantForm.get('whatsapp');
    const countryControl = this.participantForm.get('whatsapp_country');
    
    if (!phoneControl?.value || !countryControl?.value) return '';
    
    return this.phoneService.formatPhoneNumber(
      phoneControl.value,
      countryControl.value
    );
  }
}
