import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MaterialModule } from './shared/material.module';

// Import ng2-charts
import { BaseChartDirective } from 'ng2-charts';

// Import components
import { ParticipantsListComponent } from './components/participants-list/participants-list.component';
import { DeleteConfirmationDialogComponent } from './components/delete-confirmation-dialog/delete-confirmation-dialog.component';
import { ParticipantForm } from './components/participant-form/participant-form';
import { Dashboard } from './components/dashboard/dashboard';

@NgModule({
  declarations: [
    App,
    ParticipantsListComponent,
    DeleteConfirmationDialogComponent,
    ParticipantForm,
    Dashboard
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
    MaterialModule,
    BaseChartDirective
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
