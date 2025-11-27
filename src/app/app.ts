import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Button],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  toggleDarkMode() {
    const element = document.querySelector('html');
    if (element instanceof HTMLElement) {
      element.classList.toggle('app-dark');
    }
  }
}
