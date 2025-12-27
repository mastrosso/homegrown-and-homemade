import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <div class="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p
            class="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-3 py-1 text-sm text-emerald-800 shadow-sm backdrop-blur"
          >
            🌱 Homegrown • 🍳 Homemade
          </p>

          <h1 class="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Welcome to <span class="text-emerald-700">Homegrown</span> and
            <span class="text-amber-700">Homemade</span>
          </h1>

          <p class="mt-4 max-w-prose text-lg text-slate-700">
            Garden-to-kitchen goodness: videos, recipes, and the simple joy of growing things and
            making them into something delicious.
          </p>

          <div class="mt-7 flex flex-wrap gap-3">
            <a
              routerLink="/videos"
              class="inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              Watch Videos
            </a>
            <a
              routerLink="/recipes"
              class="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              Browse Recipes
            </a>
          </div>
        </div>

        <div class="relative">
          <div
            class="absolute -inset-3 rounded-3xl bg-gradient-to-br from-emerald-200/60 via-amber-200/40 to-sky-200/50 blur-xl"
            aria-hidden="true"
          ></div>

          <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-4 shadow-xl">
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 sm:col-span-2">
               <img src="../images/HomegrownAndHomemadeBanner.jpg" />
              </div>
              <div class="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
                <img src="../images/HomeGrownAndHomeMade2.jpg" />
              </div>
              <div class="rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
                <img src="../images/HomegrownAndHomeMade3.jpg" />
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HomePageComponent {}
