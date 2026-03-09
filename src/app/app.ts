import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Form } from "./form/form";
import { Home } from "./home/home";
import { TodoItem } from './components/todo-item/todo-item';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Form, Home, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-web');
}
