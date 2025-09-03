import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('HERE AND NOW AI');
  protected readonly subtitle = signal('Participant Management System');
  protected readonly slogan = signal('designed with passion for innovation');
  protected readonly website = signal('https://hereandnowai.com');
  protected readonly email = signal('info@hereandnowai.com');
  protected readonly mobile = signal('+91 996 296 1000');
  protected readonly logoUrl = signal('https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/logo-of-here-and-now-ai.png');

  getCurrentYear(): number {
    return new Date().getFullYear();
  }
}
