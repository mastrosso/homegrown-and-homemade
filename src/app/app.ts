import { Component, Inject, PLATFORM_ID, AfterViewInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgOptimizedImage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit {
  readonly year = new Date().getFullYear();

  readonly navLinks = [
    { path: '/', label: 'Home' },
    { path: '/recipes', label: 'Recipes' },
    { path: '/secrets-of-the-masterbones', label: 'Secrets' },
    { path: '/join-the-family', label: 'Join Us' },
  ];

  public isMobile = false;
  public isBrowser = false;
  
  constructor(private breakpointObserver: BreakpointObserver) {
    this.breakpointObserver
      .observe([Breakpoints.Handset])
      .subscribe(result => {
        this.isMobile = result.matches;
        this.isBrowser = !this.isMobile;

        console.log("this.isMobile: " + this.isMobile);
        console.log("this.isBrowser: " + this.isBrowser);
      });
  }

  ngAfterViewInit() {
  this.checkViewport();
}

  checkViewport() {
    if (typeof window === 'undefined') {
    return;
  }

    if (!this.isBrowser) return;

  this.isMobile = window.innerWidth < 768;
  }

  // updateViewport() {
  //   if (typeof window === 'undefined') {
  //   return;
  // }
  //   if (!this.isBrowser) return;

  //   this.isMobile = window.innerWidth <= 768;
  // }
}
