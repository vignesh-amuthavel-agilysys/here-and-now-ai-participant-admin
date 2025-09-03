import { Injectable } from '@angular/core';

export interface Country {
  name: string;
  code: string;
  countryCode: string;
  flag: string;
  pattern: RegExp;
  placeholder: string;
  maxLength: number;
}

@Injectable({
  providedIn: 'root'
})
export class PhoneValidationService {
  // Popular countries with their phone number patterns
  private readonly countries: Country[] = [
    {
      name: 'India',
      code: 'IN',
      countryCode: '+91',
      flag: '🇮🇳',
      pattern: /^[6-9]\d{9}$/,
      placeholder: '9876543210',
      maxLength: 10
    },
    {
      name: 'United States',
      code: 'US',
      countryCode: '+1',
      flag: '🇺🇸',
      pattern: /^[2-9]\d{2}[2-9]\d{2}\d{4}$/,
      placeholder: '2345678900',
      maxLength: 10
    },
    {
      name: 'United Kingdom',
      code: 'GB',
      countryCode: '+44',
      flag: '🇬🇧',
      pattern: /^[1-9]\d{8,9}$/,
      placeholder: '7700900123',
      maxLength: 10
    },
    {
      name: 'Canada',
      code: 'CA',
      countryCode: '+1',
      flag: '🇨🇦',
      pattern: /^[2-9]\d{2}[2-9]\d{2}\d{4}$/,
      placeholder: '4165551234',
      maxLength: 10
    },
    {
      name: 'Australia',
      code: 'AU',
      countryCode: '+61',
      flag: '🇦🇺',
      pattern: /^[2-578]\d{8}$/,
      placeholder: '412345678',
      maxLength: 9
    },
    {
      name: 'Germany',
      code: 'DE',
      countryCode: '+49',
      flag: '🇩🇪',
      pattern: /^[1-9]\d{10,11}$/,
      placeholder: '15123456789',
      maxLength: 12
    },
    {
      name: 'France',
      code: 'FR',
      countryCode: '+33',
      flag: '🇫🇷',
      pattern: /^[1-9]\d{8}$/,
      placeholder: '123456789',
      maxLength: 9
    },
    {
      name: 'Japan',
      code: 'JP',
      countryCode: '+81',
      flag: '🇯🇵',
      pattern: /^[7-9]\d{9}$/,
      placeholder: '9012345678',
      maxLength: 10
    },
    {
      name: 'China',
      code: 'CN',
      countryCode: '+86',
      flag: '🇨🇳',
      pattern: /^1[3-9]\d{9}$/,
      placeholder: '13812345678',
      maxLength: 11
    },
    {
      name: 'Brazil',
      code: 'BR',
      countryCode: '+55',
      flag: '🇧🇷',
      pattern: /^[1-9]\d{10}$/,
      placeholder: '11987654321',
      maxLength: 11
    },
    {
      name: 'Singapore',
      code: 'SG',
      countryCode: '+65',
      flag: '🇸🇬',
      pattern: /^[89]\d{7}$/,
      placeholder: '81234567',
      maxLength: 8
    },
    {
      name: 'UAE',
      code: 'AE',
      countryCode: '+971',
      flag: '🇦🇪',
      pattern: /^[5]\d{8}$/,
      placeholder: '501234567',
      maxLength: 9
    },
    {
      name: 'South Africa',
      code: 'ZA',
      countryCode: '+27',
      flag: '🇿🇦',
      pattern: /^[6-8]\d{8}$/,
      placeholder: '712345678',
      maxLength: 9
    }
  ];

  getCountries(): Country[] {
    return [...this.countries].sort((a, b) => a.name.localeCompare(b.name));
  }

  getCountryByCode(code: string): Country | null {
    return this.countries.find(country => country.code === code) || null;
  }

  getDefaultCountry(): Country {
    return this.countries.find(country => country.code === 'IN') || this.countries[0];
  }

  validatePhoneNumber(phoneNumber: string, countryCode: string): {
    isValid: boolean;
    error?: string;
    formattedNumber?: string;
  } {
    const country = this.getCountryByCode(countryCode);
    
    if (!country) {
      return {
        isValid: false,
        error: 'Invalid country selected'
      };
    }

    // Remove all non-numeric characters
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    
    if (!cleanNumber) {
      return {
        isValid: false,
        error: 'Phone number is required'
      };
    }

    if (cleanNumber.length > country.maxLength) {
      return {
        isValid: false,
        error: `Phone number too long. Maximum ${country.maxLength} digits for ${country.name}`
      };
    }

    if (cleanNumber.length < (country.maxLength - 2)) {
      return {
        isValid: false,
        error: `Phone number too short for ${country.name}`
      };
    }

    if (!country.pattern.test(cleanNumber)) {
      return {
        isValid: false,
        error: `Invalid phone number format for ${country.name}`
      };
    }

    // Format the number with country code
    const formattedNumber = `${country.countryCode}${cleanNumber}`;

    return {
      isValid: true,
      formattedNumber
    };
  }

  formatPhoneNumber(phoneNumber: string, countryCode: string): string {
    const result = this.validatePhoneNumber(phoneNumber, countryCode);
    return result.formattedNumber || phoneNumber;
  }

  // Extract country and number from full international format
  parseInternationalNumber(internationalNumber: string): {
    countryCode: string;
    phoneNumber: string;
  } | null {
    if (!internationalNumber.startsWith('+')) {
      return null;
    }

    for (const country of this.countries) {
      if (internationalNumber.startsWith(country.countryCode)) {
        return {
          countryCode: country.code,
          phoneNumber: internationalNumber.substring(country.countryCode.length)
        };
      }
    }

    return null;
  }
}
