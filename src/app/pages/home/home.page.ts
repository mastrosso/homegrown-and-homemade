import { Component, ViewEncapsulation, Inject, PLATFORM_ID  } from '@angular/core';
import { RouterLink } from '@angular/router';
import { isPlatformBrowser, NgTemplateOutlet } from '@angular/common';
import { App } from '../../app';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './home.page.html',
  encapsulation: ViewEncapsulation.None
})
export class HomePageComponent {
  constructor(public app: App) {}


  // isMobile = false;
  // isBrowser = false;

  // private onResize = () => this.updateViewport();

  // constructor(@Inject(PLATFORM_ID) platformId: Object) {
  //   this.isBrowser = isPlatformBrowser(platformId);
  // }

  // ngOnInit() {
  //   this.checkViewport();
  //   window.addEventListener('resize', this.checkViewport.bind(this));

  //   if (this.isBrowser) {
  //     this.updateViewport();
  //     window.addEventListener('resize', this.onResize);
  //   }
  // }

  // ngOnDestroy() {
  // if (this.isBrowser) {
  //   window.removeEventListener('resize', this.onResize);
  //   }
  // }

  // checkViewport() {
  //   this.isMobile = window.innerWidth <= 768;
  // }

  // updateViewport() {
  //   if (typeof window === 'undefined') {
  //   return;
  // }
  //   if (!this.isBrowser) return;

  //   this.isMobile = window.innerWidth <= 768;
  // }
  
}
