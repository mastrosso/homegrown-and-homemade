import { Component } from '@angular/core';

@Component({
  selector: 'app-videos-page',
  standalone: true,
  template: `
    <section class="mx-auto max-w-6xl px-4 py-10">
      <h2 class="text-3xl font-extrabold tracking-tight text-slate-900">Videos</h2>
      <p class="mt-2 max-w-prose text-slate-700">
        This section is ready for your YouTube embeds or a list of recent uploads.
      </p>

      <div class="mt-8 grid gap-4 md:grid-cols-3">
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm font-semibold text-emerald-700">Garden Walkthrough</p>
          <p class="mt-1 text-slate-700">A peek at what's growing right now.</p>
          <div class="mt-4 h-28 rounded-xl bg-gradient-to-br from-emerald-100 to-sky-100"></div>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm font-semibold text-amber-700">Harvest & Cook</p>
          <p class="mt-1 text-slate-700">From the garden straight to the pan.</p>
          <div class="mt-4 h-28 rounded-xl bg-gradient-to-br from-amber-100 to-emerald-100"></div>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm font-semibold text-sky-700">DIY / Builds</p>
          <p class="mt-1 text-slate-700">Raised beds, trellises, and tools.</p>
          <div class="mt-4 h-28 rounded-xl bg-gradient-to-br from-sky-100 to-violet-100"></div>
        </div>
      </div>
    </section>
  `,
})
export class VideosPageComponent {}
