import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { PhoneValidationService } from '../services/phone-validation.service';

export class PhoneValidators {
  static phoneNumber(phoneService: PhoneValidationService, countryCodeControl: AbstractControl): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return { required: true };
      }

      const countryCode = countryCodeControl.value;
      if (!countryCode) {
        return { invalidCountry: true };
      }

      const result = phoneService.validatePhoneNumber(control.value, countryCode);
      
      if (!result.isValid) {
        return { phoneNumber: { message: result.error } };
      }

      return null;
    };
  }

  static createPhoneValidator(phoneService: PhoneValidationService, getCountryCode: () => string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null; // Let required validator handle empty values
      }

      const countryCode = getCountryCode();
      if (!countryCode) {
        return { invalidCountry: true };
      }

      const result = phoneService.validatePhoneNumber(control.value, countryCode);
      
      if (!result.isValid) {
        return { phoneNumber: { message: result.error } };
      }

      return null;
    };
  }
}
