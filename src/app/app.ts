import { Component, signal } from '@angular/core';
import { Todo } from './todo/todo';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [Todo],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('to-do-list');
}
