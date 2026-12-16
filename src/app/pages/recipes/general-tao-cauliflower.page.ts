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
  selector: 'app-general-tao-cauliflower-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './general-tao-cauliflower.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class GeneralTaoCauliflowerPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'General Tao Cauliflower',
    subtitle: 'fresh cauliflower • crispy crunch • zingy sauce • steamed rice',
    youtubeId: 'M2kFhos56Lg',
    ingredients: [
      '1 head of cauliflower',
      '1 cup flour',
      '1 cup cornstarch',
      'salt',
      '2 eggs',
      'peanut oil',
      'soy sauce',
      'white pepper',
      '2–3 cloves garlic, minced',
      '1 teaspoon minced fresh ginger or 1/4 teaspoon ground dried ginger',
      '1/4 cup brown sugar',
      '1/2 cup of hoisin sauce',
      '1/4 cup of rice vinegar',
      'crushed red pepper flakes'
    ],
    steps: [
      'Mix the flour, cornstarch, and salt in a bowl.',
      'In a separate bowl, beat the eggs with 1/4 cup of the peanut oil, a tablespoon of soy sauce, and a couple dashes of white pepper.',
      'Make the sauce by mixing together the hoisin sauce, brown sugar, rice vinegar, garlic, ginger, 1/4 cup soy sauce, and the red pepper flakes.',
      'Start heating up a pot with enough oil to fully cover the chicken while you chop the cauliflower.',
      'Coat the cauliflower pieces in the egg mixture.',
      'Dredge the cauliflower pieces in the flour / cornstarch mixture.',
      'Fry in the hot oil until the breading is nice and crispy then put on a wire rack. You might need to do multiple batches.',
      'Add the sauce ingredients to a hot wok.',
      'Simmer the sauce for a few minutes then finish it off with a cornstarch slurry to thicken. A cornstarch slurry is just a couple teaspoons of cornstarch mixed with a couple teaspoons of water.',
      'Once the sauce is thickened to your liking, add the fried cauliflower to the wok to coat with the sauce.',
      'Eat and enjoy!',
    ],
    notes: [
      // 'If the rapini is very bitter, blanch it 30–60 seconds in the pasta water before sautéing.',
      // 'A ladle of pasta water + olive oil makes the sauce cling to the orecchiette.',
      // 'Don’t be shy with black pepper at the end—this dish loves it.',
    ],
  };

  ngOnInit() {
    const pageTitle = 'General Tao Cauliflower';
    const description = 'fresh cauliflower • crispy crunch • zingy sauce • steamed rice';
    const url = 'https://www.homegrownandhomemade.org/recipes/general-tao-cauliflower';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/General-Tao-Cauliflower.png';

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
