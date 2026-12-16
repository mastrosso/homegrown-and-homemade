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
  selector: 'app-chicken-broccoli-stromboli-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './chicken-broccoli-stromboli.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class ChickenBroccoliStromboliPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'Cheesy Chicken and Broccoli Stromboli',
    subtitle: 'fresh broccoli • crispy chicken • melted cheese • homemade dough',
    youtubeId: 'p9Vs-eC6RiQ',
    ingredients: [
      '1 head of homegrown broccoli',
      '2/3 Cup warm water (between 100-115°F)',
      'Packet of yeast',
      '1 or 2 Teaspoons of pure cane sugar, raw honey, or pure maple syrup',
      '2 Tablespoons (30ml) extra-virgin olive oil (one tablespoon for the dough and one for the rapini)',
      '1 Teaspoon salt',
      '1 and 1/2 Cups 00 flour or all-purpose flour',
      'Eggwash (1 egg beaten with some milk)',
      'Extra flour for breading chicken',
      'Eggs for breading chicken',
      'Breadcrumbs',
      'Chicken Tenderloins',
      'Sliced Provolone',
      'Fresh Mozzarella',
      'Freshly grated Parmiggiano Reggiano',
      'Marinara Sauce (for dipping)'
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
      'Go outside and harvest the broccoli.',
      'Chop up the broccoli and set aside.',
      'Bread the chicken tenderloins in seasoned flour, egg, and breadcrumbs (traditional, panko, crushed chips, whatever man).',
      'Push the breading in a bit with the palms of your hands and slightly flatten them.',
      'Fry em up homie.',
      'While the tendies are frying, pre-heat the oven to 400 degrees and roll out the dough in a greased pan.',
      'First put down the provolone cheese.',
      'Now throw on the chopped broccoli.',
      'Put on the fresh mozzarella and the tendies.',
      'Finish it off with the parmigiano reggiano (you can also use regular parmesan or pecorino or whatever)',
      'Roll it up and seal the edges together.',
      'Poke a few holes in the top and brush it with the eggwash to help browning and texture.',
      'Bake in the oven for about 20 minutes or so, could be a little shorter or longer depending on size and preference (at least that\'s what she said).',
      'Let it cool for a few minutes then slice it up on a cutting board and serve it with marinara sauce on the side for dipping.',
    ],
    notes: [
      'My recipe is for a single stromboli, but the dough comes out better if you double it and make 2 strombolis.',
     'If doubling the recipe, you still only need 1 yeast packet. Everything else should be doubled.'
    ],
  };

  ngOnInit() {
    const pageTitle = 'Cheesy Chicken and Broccoli Stromboli';
    const description = 'fresh broccoli • crispy chicken • melted cheese • homemade dough';
    const url = 'https://www.homegrownandhomemade.org/recipes/chicken-broccoli-stromboli';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/BroccoliStromboli4.png';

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
