import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
})
export class Todo {
  task = '';
  taskList: { task: string }[] = [];

  addTask() {
    this.taskList.push({ task: this.task });
    this.task = '';
  }
}
