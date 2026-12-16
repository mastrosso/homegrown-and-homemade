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
  selector: 'app-stromboli-with-rapini-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './stromboli-with-rapini.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class StromboliWithRapiniPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'Homemade Stromboli with Italian Meats, Cheeses, and Homegrown Rapini',
    subtitle: 'Garden Rapini • Molten Cheese • Gabagool • Rustic Italian comfort',
    youtubeId: '4t3mZZ3ICyU',
    ingredients: [
      '2/3 Cup warm water (between 100-115°F)',
      'Packet of yeast',
      '1 or 2 Teaspoons of pure cane sugar, raw honey, or pure maple syrup',
      '2 Tablespoons (30ml) extra-virgin olive oil (one tablespoon for the dough and one for the rapini)',
      '1 Teaspoon salt',
      '1 and 1/2 Cups 00 flour or all-purpose flour',
      'Eggwash (1 egg beaten with some milk)',
      'Pizza sauce',
      'Italian meats (you can try different combinations)',
      'Shredded Mozzarella Cheese',
      'Sliced Provolone Cheese',
      'Big bunch rapini (broccoli rabe)',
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
      'Saute the rapini (broccoli rabe) in extra virgin olive oil with garlic and red chili pepper flakes (or fresh chili).',
      'When the dough has finished rising, roll it out in a rectangular baking tray.',
      'Preheat oven to 450 degrees.',
      'Spoon a pizza sauce (tomato sauce or crushed tomtoes) and distribute evenly.',
      'Sprinkle on some mozzarella cheese.',
      'Assemble the Italian deli meats.',
      'Add a layer of provolone cheese.',
      'Add the broccoli rabe.',
      'Brush eggwash around the perimeter of the stromboli to help make everything stick.',
      'Roll it up kind of like rolling a joint and seal the edges together.',
      'Put a few slits in the top for steam to escape.',
      'Brush it with eggwash (egg beaten with milk).',
      'Bake in the oven until golden brown, usually 15 to 20 minutes.'
    ],
    notes: [
     'My recipe is for a single stromboli, but the dough comes out better if you double it and make 2 strombolis.',
     'If doubling the recipe, you still only need 1 yeast packet. Everything else should be doubled.'
    ],
  };

  ngOnInit() {
    const pageTitle = 'Homemade Stromboli with Italian Meats, Cheeses, and Homegrown Rapini';
    const description = 'Garden Rapini • Molten Cheese • Gabagool • Rustic Italian comfort';
    const url = 'https://www.homegrownandhomemade.org/recipes/stromboli-with-rapini';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/episode-one.png';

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
