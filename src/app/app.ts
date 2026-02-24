import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Identity } from './identity/identity';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Identity],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-angular-app');
}
