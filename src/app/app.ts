import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoParent } from "./features/todo/todo-parent/todo-parent";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TodoParent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('To_Do');
}
