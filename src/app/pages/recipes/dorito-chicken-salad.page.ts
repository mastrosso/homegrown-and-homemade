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
  selector: 'app-dorito-chicken-salad-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dorito-chicken-salad.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class DoritoChickenSaladPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'Garden Salad with Dorito Chicken Tenders',
    subtitle: 'homegrown lettuce • crispy tendies • garden radishes • crunchy doritos',
    youtubeId: 'kOFO7XbBpt4',
    ingredients: [
      'Head of lettuce',
      'Radishes',
      'Cucumbers',
      'Cherry Tomatoes',
      'Quinoa',
      'Fresh Mozzarella',
      'Cruotons',
      'Chicken Tenderloins',
      'Flour',
      'Egg',
      'Chinese Hot Mustard Doritos',
      'Greek Dressing (or something homemade!)',
    ],
    steps: [
      'Start off by cooking the quinoa according to the package instructions. This should be done at least a couple of hours before so you can chill it.',
      'Slice the radishes and cucumbers. Cut the mozzarella into squares.',
      'Pound the chicken tenderloins with the palm of your hand a bit.',
      'Crush up the doritos by putting them on a plate and smashing them with your fists.',
      'Bread the chicken tenders in flour (seasoned to your liking), beaten eggs, and crushed doritos.',
      'Fry the tendies in hot oil (preferably deep fry but pan frying works too).',
      'Drain the tendies on a wire rack and let them cool slightly while you assemble the salad (watch my video to see how I do it)',
      'The base of the salad is first quinoa, then lettuce, then radishes, cucumbers, cherry tomatoes, crutons, and mozzarella.',
      'Slice the tendies into little strips then put on top of the salad. You can toss the salad beforehand if you want everything more mixed.',
      'Drizzle the salad dressing all over.',
      'Enjoy the comforting fried chicken with the refreshing salad!',
    ],
    notes: [
      // 'If the rapini is very bitter, blanch it 30–60 seconds in the pasta water before sautéing.',
      // 'A ladle of pasta water + olive oil makes the sauce cling to the orecchiette.',
      // 'Don’t be shy with black pepper at the end—this dish loves it.',
    ],
  };

  ngOnInit() {
    const pageTitle = 'Garden Salad with Dorito Chicken Tenders';
    const description = 'homegrown lettuce • crispy tendies • garden radishes • crunchy doritos';
    const url = 'https://www.homegrownandhomemade.org/recipes/dorito-chicken-salad';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/Dorito-Chicken-Salad-4.png';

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
