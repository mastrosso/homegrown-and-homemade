import { Component } from '@angular/core';

@Component({
  selector: 'app-recipes-page',
  standalone: true,
  template: `
    <section class="mx-auto max-w-6xl px-4 py-10">
      <h2 class="text-3xl font-extrabold tracking-tight text-slate-900">Recipes</h2>
      <p class="mt-2 max-w-prose text-slate-700">
        Cozy, simple recipes that work great with homegrown ingredients.
      </p>

      <div class="mt-8 grid gap-4 md:grid-cols-2">
        <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h3 class="text-lg font-bold text-slate-900">Garden Veggie Skillet</h3>
              <p class="mt-1 text-slate-700">Quick, colorful, and perfect for busy nights.</p>
            </div>
            <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              20 min
            </span>
          </div>
          <ul class="mt-4 list-inside list-disc text-slate-700">
            <li>Whatever you harvested today</li>
            <li>Garlic + olive oil</li>
            <li>A pinch of salt and curiosity</li>
          </ul>
        </article>

        <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h3 class="text-lg font-bold text-slate-900">Herby Omelet Wrap</h3>
              <p class="mt-1 text-slate-700">A fresh breakfast that feels fancy but isn't.</p>
            </div>
            <span class="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              10 min
            </span>
          </div>
          <ul class="mt-4 list-inside list-disc text-slate-700">
            <li>Eggs, herbs, and cheese</li>
            <li>Greens from the garden</li>
            <li>Wrap it up and go</li>
          </ul>
        </article>
      </div>

      <div class="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
        <p class="text-sm font-semibold text-emerald-900">Next step</p>
        <p class="mt-1 text-slate-700">
          When you're ready, we can wire this page to real recipe data (JSON, a simple API, or a CMS).
        </p>
      </div>
    </section>
  `,
})
export class RecipesPageComponent {}
