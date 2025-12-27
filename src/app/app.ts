import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgOptimizedImage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly year = new Date().getFullYear();

  readonly navLinks = [
    { path: '/home', label: 'Home' },
    { path: '/videos', label: 'Videos' },
    { path: '/recipes', label: 'Recipes' },
  ];
}
