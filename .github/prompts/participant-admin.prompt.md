---
mode: 'agent'
model: Claude Sonnet 4
description: 'HERE AND NOW AI branded Angular Participant Admin with international phone validation, dashboard analytics, and modern Material Design'
---

# HERE AND NOW AI - Angular Participant Admin Application

## Project Overview
Build a complete Angular web application called **HERE AND NOW AI Participant Management System** that manages "participants" (trainees) **entirely in browser Local Storage**. The app features comprehensive branding, international phone validation, advanced analytics dashboard, and modern Material Design UI.

**HERE AND NOW AI Brand Integration:**
- Organization: HERE AND NOW AI
- Website: https://hereandnowai.com
- Contact: info@hereandnowai.com | +91 996 296 1000
- Slogan: "designed with passion for innovation"
- Brand Colors: Primary #FFDF00 (yellow), Secondary #004040 (teal)
- Logo: Integrated throughout header, footer, and UI elements
- Social Media: LinkedIn, GitHub, YouTube, X (Twitter), Instagram integration

**Enhanced Features:**
- International phone number validation for 13+ countries
- Country-code based WhatsApp number validation
- Comprehensive branding throughout application
- Modern gradient and shadow effects
- Enhanced table UI with brand colors
- Advanced dashboard with 4 interactive charts using raw Chart.js

**Local Storage Details:**
- Storage Key: `participants`
- Data is persisted in browser `localStorage`
- Supports CRUD operations: Create, Read, Update, Delete
- Enhanced Data Structure (per participant):
  - id (auto-increment UUID)
  - name
  - whatsapp (validated phone number)
  - whatsapp_country (country code for validation)
  - email
  - linkedin
  - github_id
  - python_skill (1-10 scale)
  - angular_skill (1-10 scale)
  - javascript_skill (1-10 scale)
  - html_skill (1-10 scale)
  - css_skill (1-10 scale)
  - java_skill (1-10 scale)
  - outcome ("In Progress", "Passed", "Failed")
  - created_at
  - updated_at

---

## TASK 1: Project Setup & Advanced Configuration
**Goal:** Initialize Angular 20+ project with HERE AND NOW AI branding and international features

**Requirements:**
- Create new Angular 20+ project with routing and zoneless change detection
- Set up project structure with proper module-based architecture (not standalone)
- Install dependencies: Angular Material, Chart.js (raw implementation, NOT ng2-charts)
- Configure Google Fonts for Material Icons and Roboto typography
- Integrate HERE AND NOW AI complete branding package
- Set up environment files with brand configuration
- Create TypeScript interfaces with international phone validation support

**Deliverables:**
- `angular.json`, `package.json` with Angular 20+, Material, Chart.js dependencies
- `src/environments/environment.ts` and `environment.prod.ts` with brand config
- `src/app/models/participant.model.ts` with whatsapp_country field
- `src/app/app.module.ts` with comprehensive imports
- `src/app/app-routing-module.ts` with route definitions
- `src/index.html` with HERE AND NOW AI branding and favicon
- `src/app/services/phone-validation.service.ts` for international validation

**Specific Instructions:**
- Use Angular Material for UI with HERE AND NOW AI theming
- Brand colors: Primary #FFDF00, Secondary #004040
- Include 13+ country phone validation (US, India, UK, Canada, Australia, Germany, France, Japan, China, Brazil, Singapore, UAE, South Africa)
- Routes: /participants, /participants/new, /participants/:id, /participants/:id/edit, /dashboard
- Complete header/footer branding with company information
- Google Fonts CDN for Material Icons and Roboto
- Logo integration from HERE AND NOW AI GitHub repository

---

## TASK 2: Enhanced Services with Phone Validation
**Goal:** Create comprehensive service layer with international phone validation and brand integration

**Requirements:**
- Build `ParticipantsService` with all CRUD methods using Angular Signals for reactive state
- Create `PhoneValidationService` supporting 13+ countries with comprehensive validation
- Add `PhoneValidators` class for reactive form validation integration  
- Include `LocalStorageService` to abstract browser Local Storage operations
- Create `NotificationService` for user feedback using Material Snackbar
- Add `ChartService` for Chart.js configuration and management
- Implement error handling with proper TypeScript typing and brand-consistent messages

**Deliverables:**
- `src/app/services/participants.service.ts` with methods: list(), get(id), create(dto), update(id, dto), remove(id), getDashboardStats()
- `src/app/services/phone-validation.service.ts` with Country interface, validation methods, and formatting
- `src/app/validators/phone.validators.ts` for reactive form validation
- `src/app/services/local-storage.service.ts` for handling Local Storage operations
- `src/app/services/notification.service.ts` for centralized user notifications
- `src/app/services/chart.service.ts` for Chart.js configuration
- Proper TypeScript typing for all service methods with international support
- Signal-based reactive state management with phone validation integration

**Specific Instructions:**
- PhoneValidationService supports: India, US, UK, Canada, Australia, Germany, France, Japan, China, Brazil, Singapore, UAE, South Africa
- Each country has: name, code, countryCode (+91, +1, etc.), flag emoji, RegExp pattern, placeholder, maxLength
- Validation methods: validatePhoneNumber(), formatPhoneNumber(), parseInternationalNumber()
- Country selection with searchable dropdown and flag display
- Auto-format phone numbers with country codes
- Generate sample data with proper phone numbers and country codes
- Use Angular Signals for reactive state with phone validation feedback
- Brand-consistent error messages and user feedback

---

## TASK 3: Enhanced Participants List with HERE AND NOW AI Branding
**Goal:** Build branded list view with international phone display and enhanced table styling

**Requirements:**
- Create responsive table with HERE AND NOW AI brand color scheme
- Display international phone numbers with country flags and formatted numbers
- Implement client-side search by name, email, github_id with debounced input
- Add sorting by name, email, github_id, and created_at (ascending/descending)
- Include client-side pagination with configurable page size
- Add delete functionality with confirmation dialog component
- Implement separate view and edit modes with proper routing
- Enhanced table styling with brand colors and visual differentiation
- Add utility actions: copy email, open WhatsApp, open LinkedIn with event propagation handling

**Deliverables:**
- `src/app/components/participants-list/participants-list.component.ts|html|scss`
- `src/app/components/delete-confirmation-dialog/delete-confirmation-dialog.component.ts|html|scss`
- Material table with brand-themed sticky headers and responsive design
- Search input with real-time filtering and clear functionality
- Enhanced sort controls with HERE AND NOW AI brand styling
- Pagination controls with brand color integration
- Delete confirmation dialog with custom brand styling

**Specific Instructions:**
- Use MatTableDataSource for built-in search/sort/pagination
- Show columns: Name, Email, WhatsApp (with country flag), LinkedIn, GitHub, Created At, Actions
- WhatsApp column displays: flag emoji + formatted international number
- Actions column: View (eye icon), Edit (edit icon), Delete (delete icon)
- Implement row click navigation to view mode (/participants/:id)
- Edit button navigates to edit mode (/participants/:id/edit)
- Add $event.stopPropagation() to all button clicks to prevent row click conflicts
- Brand color integration: Primary #FFDF00, Secondary #004040
- Enhanced table styling with alternating row colors and hover effects
- Table border and shadow effects using brand colors
- WhatsApp button opens international format: wa.me/[country_code][number]

---

## TASK 4: Advanced Participant Form with International Phone Validation
**Goal:** Build reactive form with country-based phone validation, comprehensive branding, and enhanced UX

**Requirements:**
- Single component handling create, edit, and view modes based on routing
- International phone validation with country selection dropdown
- Country selector with flag display, search functionality, and popular countries first
- Real-time phone number validation with country-specific patterns
- Reactive forms with comprehensive validation and real-time error display
- Skills fields using Material select dropdowns (1-10 scale) with descriptive labels
- Enhanced form styling with HERE AND NOW AI branding
- Dynamic form submission and navigation based on mode

**Deliverables:**
- `src/app/components/participant-form/participant-form.ts|html|scss`
- Reactive form with international phone validation integration
- Country selection component with flags, search, and validation
- Mode detection logic (create/edit/view) based on route parameters
- Dynamic form headers and actions with brand styling
- Comprehensive validation error messages for each field
- Save/Cancel/Edit functionality with proper navigation
- Loading states during save operations with Material spinner

**Specific Instructions:**
- Use Angular Reactive Forms (FormBuilder, FormGroup) with strict typing
- Phone validation: Country selector + phone input with real-time validation
- Country dropdown: searchable, flag display, popular countries (India, US, UK) at top
- Phone input: dynamic placeholder based on selected country, auto-formatting
- Validators: required for name/email, email format, LinkedIn URL pattern, phone validation per country
- Skills dropdowns: 1-10 with labels (1-3: Beginner, 4-6: Intermediate, 7-10: Advanced)
- Outcome field: "In Progress", "Passed", "Failed" with color-coded display
- WhatsApp validation: uses PhoneValidators.createPhoneValidator() with country context
- Form styling: HERE AND NOW AI brand colors, enhanced Material Design
- View mode: disabled form with "Edit Participant" button
- Edit mode: enabled form with "Update Participant" button  
- Create mode: clean form with "Create Participant" button
- Navigate to participants list after successful operations with success messages

---

## TASK 5: Advanced Dashboard with Raw Chart.js Implementation
**Goal:** Create comprehensive analytics dashboard with 4 interactive visualizations using raw Chart.js (NOT ng2-charts)

**Requirements:**
- Fetch all participants and compute comprehensive statistics
- Display enhanced KPI cards: Total Participants, Average Skill Level, Completion Rate, Pass Rate
- Implement 4 charts using raw Chart.js with manual Canvas manipulation:
  1. **Bar Chart**: Average skill levels comparison across all technologies
  2. **Pie Chart**: Overall skill level distribution (Beginner 1-3, Intermediate 4-6, Advanced 7-10)
  3. **Doughnut Chart**: Participant outcomes distribution (Passed/Failed/In Progress)
  4. **Line Chart**: Participant growth over time with area fill
- Modern dashboard styling with HERE AND NOW AI branding
- Handle empty state gracefully with sample data initialization

**Deliverables:**
- `src/app/components/dashboard/dashboard.ts|html|scss`
- KPI cards section with computed statistics, Material icons, and brand styling
- Four manual Chart.js implementations using @ViewChild references
- Chart.js component registration: CategoryScale, LinearScale, BarElement, BarController, etc.
- Enhanced responsive grid layout with Material cards and brand theming
- Statistics computation methods with null-safe operations
- Loading states and error handling for dashboard data

**Specific Instructions:**
- **IMPORTANT**: Use raw Chart.js implementation, NOT ng2-charts library
- Manual chart creation: @ViewChild('chartCanvas') + new Chart(ctx, config)
- Register required Chart.js components in dashboard component
- Chart configurations:
  1. **Bar Chart**: Skills comparison with brand colors, 0-10 scale, technology labels
  2. **Pie Chart**: Skill distribution with 3 segments (Beginner/Intermediate/Advanced)
  3. **Doughnut Chart**: Outcome distribution with outcome labels and counts
  4. **Line Chart**: Growth over time with area fill and smooth curves
- KPI calculations: Total count, average across all skills, completion %, pass rate %
- Brand color integration: Primary #FFDF00, Secondary #004040 throughout charts
- Responsive design with proper chart sizing and mobile optimization
- Add refresh functionality to reload dashboard data and recreate charts
- Destroy existing chart instances before creating new ones to prevent memory leaks
- Use Angular Signals for reactive state management with chart updates

---

## TASK 6: HERE AND NOW AI Branded Navigation & Layout
**Goal:** Create comprehensive app shell with complete HERE AND NOW AI branding integration

**Requirements:**
- Build branded header with company logo, contact information, and social media links
- Add main navigation using Material toolbar with brand color theming
- Implement branded footer with comprehensive company information
- Navigation links to Dashboard and Participants with active route highlighting
- Responsive design with mobile-first approach and brand consistency
- Social media integration with proper external links
- Complete brand color theming throughout application

**Deliverables:**
- `src/app/app.component.ts|html|scss` with complete HERE AND NOW AI branding
- Branded header section with logo, company info, and contact details
- Main navigation toolbar with Material design and brand colors
- Comprehensive footer with company info, social links, and quick navigation
- Responsive layout that works on mobile/tablet/desktop
- Brand-consistent Material Design theming throughout application
- Proper component routing and navigation flow

**Specific Instructions:**
- **Header Branding**: HERE AND NOW AI logo, company name, slogan, contact info (phone, email, website)
- **Navigation**: Material toolbar with Primary #FFDF00, links to Dashboard/Participants
- **Footer Branding**: Complete company information, social media links, copyright
- Social Media Links: LinkedIn, GitHub, YouTube, X (Twitter), Instagram with proper URLs
- Brand Colors: Primary #FFDF00 (yellow), Secondary #004040 (teal) throughout
- Logo Integration: Use HERE AND NOW AI GitHub repository logo URLs
- App title: "HERE AND NOW AI" with subtitle "Participant Management System"
- Navigation highlighting: Active route indicators with brand accent colors
- Responsive behavior: Header/footer stack properly on mobile devices
- Contact Information: +91 996 296 1000, info@hereandnowai.com, https://hereandnowai.com
- Footer sections: Company info, Social media, Quick links
- Include proper accessibility attributes and ARIA labels

---

## TASK 7: Enhanced Material Module & HERE AND NOW AI Theming
**Goal:** Configure Angular Material with Chart.js integration and complete brand theming

**Requirements:**
- Create comprehensive Material module with all required imports
- Set up Chart.js component registration (NOT ng2-charts)
- Implement HERE AND NOW AI brand theme with custom color palette
- Create responsive design patterns with enhanced CSS Grid and Flexbox
- Apply consistent brand spacing, typography, and color schemes
- Add loading indicators, feedback messages, and smooth transition animations
- Integrate Google Fonts with Material Icons and Roboto

**Deliverables:**
- `src/app/shared/material.module.ts` with comprehensive Material imports
- Global brand theme configuration in `src/styles.scss` with HERE AND NOW AI colors
- Chart.js component registration for manual chart implementation
- Enhanced responsive CSS utilities with brand-consistent design system
- Notification service integration with branded Material Snackbar
- Loading states with branded Material Progress Spinner
- Custom CSS variables for brand colors and theming

**Specific Instructions:**
- **Material Imports**: MatTableModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatCardModule, MatToolbarModule, MatIconModule, MatDialogModule, MatSnackBarModule, MatSelectModule, MatProgressSpinnerModule, MatPaginatorModule, MatSortModule
- **Chart.js Registration**: Import and register CategoryScale, LinearScale, BarElement, BarController, LineController, LineElement, PointElement, PieController, DoughnutController, ArcElement, Title, Tooltip, Legend, Filler
- **Brand Theme**: Primary #FFDF00 (yellow), Secondary #004040 (teal) as CSS variables
- **Enhanced Typography**: Roboto font family with brand-consistent headings and body text
- **Google Fonts**: Include links in index.html for Material Icons and Roboto
- **Brand Color Variables**: :root CSS variables for consistent theming
- **Material Design Enhancement**: Custom theming for brand color integration
- **Responsive Utilities**: 8px grid system with brand-consistent spacing
- **Animation System**: Smooth transitions and hover effects with brand colors
- **Chart.js Setup**: Register components in shared module, not ng2-charts wrapper

---

## TASK 8: Final Integration, Testing & Documentation
**Goal:** Complete end-to-end integration testing and create comprehensive project documentation

**Requirements:**
- Ensure all components work seamlessly with international phone validation
- Test comprehensive CRUD operations with enhanced phone number handling
- Verify dashboard charts display correctly with raw Chart.js implementation
- Test responsive design across devices with HERE AND NOW AI branding
- Validate form submissions with country-based phone validation
- Create comprehensive README with brand information and advanced features

**Deliverables:**
- Complete `README.md` with HERE AND NOW AI branding and feature documentation
- Code comments explaining international phone validation and Chart.js integration
- Final testing and bug fixes for all user flows with phone validation
- Build verification (`ng build --configuration=production`)
- Deployment-ready code with proper error handling and brand consistency

**Specific Instructions:**
README should include:
- **Project Overview**: HERE AND NOW AI Participant Management System
- **Brand Information**: Company details, contact information, social media links
- **Prerequisites**: Node.js 20+, Angular CLI 20+
- **Installation**: `npm install`, `ng serve`, port information
- **Enhanced Features**: 
  - International phone validation for 13+ countries
  - HERE AND NOW AI complete branding integration
  - Raw Chart.js dashboard implementation (4 interactive charts)
  - Advanced Material Design theming with brand colors
  - Country-based WhatsApp number validation
  - Enhanced table styling and visual differentiation
- **Technology Stack**: Angular 20, Material Design, Chart.js (raw), Local Storage, TypeScript
- **Navigation Guide**: Dashboard analytics, participant management, phone validation
- **Phone Validation**: Supported countries, validation patterns, formatting features
- **Chart Implementation**: Raw Chart.js usage, canvas manipulation, responsive design
- **Brand Integration**: Color scheme, logo usage, social media links
- **Local Storage Behavior**: Data persistence, sample data initialization
- **Troubleshooting**: Common issues with phone validation and chart rendering

Add comprehensive comments for:
- **Phone Validation Logic**: Country patterns, validation methods, formatting functions
- **Chart.js Implementation**: Manual canvas creation, Chart.js registration, responsive configuration
- **Service Architecture**: Signal-based state management, Local Storage abstraction
- **Brand Integration**: CSS variables, theming system, component styling
- **Form Validation**: Reactive forms with international phone validation
- **Event Handling**: Navigation logic, phone formatting, chart interactions
- **Responsive Design**: Mobile-first approach, brand-consistent breakpoints
- **Error Handling**: User feedback, validation messages, chart error recovery

---

## Technical Requirements for All Tasks
- **Angular 20+ Framework**: TypeScript in strict mode with zoneless change detection
- **HERE AND NOW AI Branding**: Complete brand integration with colors #FFDF00 (primary) and #004040 (secondary)
- **International Phone Validation**: Support for 13+ countries with comprehensive validation patterns
- **Raw Chart.js Implementation**: Manual chart creation using Chart.js library (NOT ng2-charts wrapper)
- **Material Design Enhanced**: Angular Material with custom brand theming and advanced styling
- **Reactive Forms**: Comprehensive validation including international phone number validation
- **Angular Signals**: Modern reactive state management throughout the application
- **TypeScript Strict Mode**: Proper interfaces, strict typing, and comprehensive error handling
- **Responsive Design**: Mobile-first approach with CSS Grid, Flexbox, and brand-consistent breakpoints
- **Local Storage Only**: Complete persistence in browser Local Storage (no backend required)
- **Brand-Consistent UI**: Enhanced styling with gradients, shadows, and modern Material Design
- **Performance Optimized**: Clean, maintainable, well-commented code with TypeScript documentation

## Acceptance Criteria
- ✅ **Build Success**: App builds successfully with `ng build --configuration=production`
- ✅ **HERE AND NOW AI Branding**: Complete brand integration in header, footer, and throughout UI
- ✅ **International Phone Validation**: 13+ countries supported with real-time validation and formatting
- ✅ **Raw Chart.js Implementation**: 4 interactive charts using manual Chart.js (NOT ng2-charts)
- ✅ **Enhanced CRUD Operations**: All operations persist data correctly with phone validation
- ✅ **Advanced Dashboard**: KPI cards + 4 charts (Bar, Pie, Doughnut, Line) with brand theming
- ✅ **Enhanced Table UI**: Search, sort, pagination with brand colors and visual differentiation
- ✅ **Comprehensive Forms**: View/Edit/Create modes with international phone validation
- ✅ **Responsive Design**: Works across all device sizes with brand-consistent styling
- ✅ **Material Icons Integration**: Google Fonts integration with proper icon display
- ✅ **Event Handling**: Proper event propagation, phone formatting, navigation flow
- ✅ **Code Quality**: Clean, typed, well-documented code following Angular best practices
- ✅ **Brand Consistency**: HERE AND NOW AI colors, typography, and styling throughout
- ✅ **Phone Validation UX**: Country selection, formatting, validation feedback, international support
