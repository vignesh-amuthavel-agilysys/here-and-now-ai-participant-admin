import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ParticipantsListComponent } from './components/participants-list/participants-list.component';
import { ParticipantForm } from './components/participant-form/participant-form';
import { Dashboard } from './components/dashboard/dashboard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'participants',
    component: ParticipantsListComponent
  },
  {
    path: 'participants/new',
    component: ParticipantForm
  },
  {
    path: 'participants/:id',
    component: ParticipantForm
  },
  {
    path: 'participants/:id/edit',
    component: ParticipantForm
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
