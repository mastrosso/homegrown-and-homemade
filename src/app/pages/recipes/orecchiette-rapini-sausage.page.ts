import { Component, ViewEncapsulation, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { App } from '../../app';
import { DomSanitizer, SafeResourceUrl, Meta, Title } from '@angular/platform-browser';


type Recipe = {
  title: string;
  subtitle?: string;
  youtubeId: string;
  ingredients: string[];
  steps: string[];
  notes?: string[];
};

@Component({
  selector: 'app-orecchiette-rapini-sausage-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './orecchiette-rapini-sausage.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class OrecchietteRapiniSausagePageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'Orecchiette with Rapini, Sausage, and Cannellini Beans',
    subtitle: 'bitter greens • spicy sausage • tender beans • olive oil',
    youtubeId: 's02Qh7mxsn8',
    ingredients: [
      '½–1 lb orecchiette pasta',
      'Extra virgin olive oil',
      '1–2 lb Italian sausage',
      '1 big bunch rapini (broccoli rabe)',
      '1–2 cans cannellini beans, drained and rinsed',
      '2–3 cloves garlic, chopped',
      'Fresh chili pepper or dried crushed red pepper',
      'White wine (or pasta water / chicken stock)',
      'A lemon or two',
      'Freshly grated Parmigiano Reggiano (or Pecorino)',
      'Freshly ground black pepper',
      'Sea salt',
    ],
    steps: [
      'Bring a pot of well-salted water to a boil.',
      'Chop the garlic. Chop the rapini.',
      'Pan-fry the sausage in a little extra virgin olive oil, breaking it into small pieces. ',
      'Drop the orecchiette into the boiling water and cook until al dente.',
      'Grate Parmigiano Reggiano and set aside.',
      'Remove sausage from pan',
      'In the sausage pan, add a little more olive oil. Lightly sauté the garlic and chili flakes/pepper.',
      'After roughly 30 seconds, add the rapini. Season with a sprinkle of sea salt and black pepper and sauté until mostly wilted.',
      'Add the sausage back in along with the beans.',
      'Add a splash of white wine (or pasta water / chicken stock). Crank up the heat and stir.',
      'Drain the pasta and toss it into the pan. Add a couple swigs of olive oil, squeeze some lemon juice, and mix until everything is coated.',
      'Finish with Parmigiano Reggiano (or pecorino or whatever) on top and more freshly ground black pepper.',
    ],
    notes: [
      // 'If the rapini is very bitter, blanch it 30–60 seconds in the pasta water before sautéing.',
      // 'A ladle of pasta water + olive oil makes the sauce cling to the orecchiette.',
      // 'Don’t be shy with black pepper at the end—this dish loves it.',
    ],
  };

  ngOnInit() {
    const pageTitle = 'Orecchiette with Rapini, Sausage, and Cannellini Beans';
    const description = 'bitter greens • spicy sausage • tender beans • olive oil';
    const url = 'https://www.homegrownandhomemade.org/recipes/orecchiette-rapini-sausage';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/episode-two.jpg';

    this.title.setTitle(`${pageTitle} | Homegrown & Homemade`);

    // Open Graph
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });

    // Twitter
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
  }

  trackByIndex(i: number) {
    return i;
  }
}
