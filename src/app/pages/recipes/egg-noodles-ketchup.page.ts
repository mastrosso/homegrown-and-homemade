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
  selector: 'app-egg-noodles-ketchup-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './egg-noodles-ketchup.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class EggNoodlesKetchupPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'Egg Noodles with Ketchup',
    subtitle: 'Fresh Cabbage • Polish Kielbasa • Egg Noods • Tomato Broth',
    youtubeId: 'rfkDy3de1Yc',
    ingredients: [
      '1 head of homegrown cabbage',
      'Package of egg noodles',
      'Pound or two of kielbasa',
      '7 slices of bacon',
      '5 cloves of garlic',
      '3 tablespoons tomato paste',
      'small can of chicken stock (or roughly 2 cups)',
      'a few splashes of Shaoxing rice wine',
      'Fresh parsley',
      '1 teaspooon paprika',
      '1/4 teaspoon caraway seed',
      'Sea salt',
      'Freshly ground black pepper'
    ],
    steps: [
      'Start boiling some water',
      'Chop the gahhhlic, chop the onion, chop the cabbage.',
      'Slice up the kielbasa into quarter inch thick slices',
      'Start boiling the egg noodles and strain when done',
      'Fry up the bacon then remove from pan onto paper towels or wire rack.',
      'Saute the onions in the bacon fat.',
      'Now remove the onions and fry up the kielbasa',
      'Remove the kielbasa and throw in the cabbage.',
      'After the cabbage wilts slightly, sprinkle the seasonings on it, saute it for a few seconds, then drizzle in the rice wine and deglaze the pan.',
      'Add the tomato paste and stir it into the cabbage. I don\'t actually use ketchup, although some people do.',
      'Add the chicken stock, kielbasa, onions, and half the bacon then bring to a simmer.',
      'Throw in a little fresh parsley and the egg noodles.',
      'Stir everything together.',
      'Now go live the rest of your life like a schnook.',
    ],
    notes: [
        'This is a Polish dish known as Haluski but around in these here parts we call it Egg Noodles n Ketchup.'
    ],
  };

  ngOnInit() {
    const pageTitle = 'Egg Noodles with Ketchup';
    const description = 'Fresh Cabbage • Polish Kielbasa • Egg Noods • Tomato Broth';
    const url = 'https://www.homegrownandhomemade.org/recipes/egg-noodles-ketchup';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/EggNoodsKetchup1.png';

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
