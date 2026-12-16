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
  selector: 'app-arugula-prosciutto-pizza-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './arugula-prosciutto-pizza.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class ArugulaProsciuttoPizzaPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'Homemade Pizza with Homegrown Arugula and Prosciutto',
    subtitle: 'Garden Arugula • Melted Cheese • Imported Prosciutto • Homemade Dough',
    youtubeId: 'ggVVEWdzgWw',
    ingredients: [
      '2/3 Cup warm water (between 100-115°F)',
      'Packet of yeast',
      '1 or 2 Teaspoons of pure cane sugar, raw honey, or pure maple syrup',
      '2 Tablespoons (30ml) extra-virgin olive oil (one tablespoon for the dough and one for the rapini)',
      '1 Teaspoon salt',
      '1 and 1/2 Cups 00 flour or all-purpose flour',
      'Pizza sauce',
      'Prosciutto',
      'Shredded Mozzarella Cheese',
      'Homegrown Arugula',
      'Balsamic Vinegar'
    ],
    steps: [
      'Add the sugar to the water, stir it, and then heat to between 100 and 115 degrees fahrenheit.',
      'Add the yeast. Stir again and let it sit for 5 to 10 minutes.',
      'While the yeast is growing, add the flour and the salt to a mixing bowl. Stir the flour and salt to evenly combine them.',
      'Mix the yeast water and a tablespoon of olive oil with the flour in the mixing bowl until it forms a dough.',
      'Knead the dough on a cutting board.',
      'Form into a dough ball by pulling the sides underneath it and sealing it up.',
      'Rub the dough ball with a little olive oil.',
      'Put the dough ball into a mixing bowl and let it rise for two to four hours in a warm area, preferably 80 degrees.',
      'When the dough has finished rising, roll it out in a rectangular baking tray.',
      'Preheat oven to 450 degrees.',
      'Spoon a pizza sauce (tomato sauce or crushed tomtoes) and distribute evenly.',
      'Sprinkle on some mozzarella cheese.',
      'Pop it in the oven and cook it most of the way (not quite all the way).',
      'A couple minutes before the pizza is done, take it out and add the prosciutto. I like the prosciutto to warm up a bit, but I find that it gets overcooked if added in the beginning, so I add it towards the end.',
      'Once the pizza comes out, throw the fresh arugula on top. You could alternatively add the arugula with the prosciutto a couple minutes before the pizza finishes cooking, but I prefer the arugula to be totally fresh and raw.',
      'Splash on a little balsamic vinegar if you wish. You can also use balsamic glaze or just skip this step if you don\'t like balsamic.',
      'Enjoy the pizza of your labor.',
    ],
    notes: [
     'My recipe is for a single pizza, but the dough comes out better if you double it and make 2 pizzas.',
     'If doubling the recipe, you still only need 1 yeast packet. Everything else should be doubled.'
    ],
  };

  ngOnInit() {
    const pageTitle = 'Homemade Pizza with Homegrown Arugula and Prosciutto';
    const description = 'Garden Arugula • Melted Cheese • Imported Prosciutto • Homemade Dough';
    const url = 'https://www.homegrownandhomemade.org/recipes/arugula-prosciutto-pizza';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/ArugulaProsciuttoPizza6.png';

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
