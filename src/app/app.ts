import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Usuarios } from "./usuarios/usuarios";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Usuarios],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hello-world-angular');
}
