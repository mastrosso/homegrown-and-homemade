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
  selector: 'app-collards-bacon-onions-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './collards-bacon-onions.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class CollardsBaconOnionsPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'Collard Greens with Bacon and Onions',
    subtitle: 'earthy greens • sweet onions • homemade broth • crispy bacon',
    youtubeId: 'b9k3jucg5IE',
    ingredients: [
      '1 bunch of collard greens',
      '1 large onion or 2 small onions',
      '2 cloves of garlic',
      'Several pieces of bacon',
      'Chicken broth',
      'Freshly Ground Black Pepper',
      'Red Pepper Flakes',
      'Cayenne Pepper',
      'Paprika',
      'Hot Sauce',
      'Rice Vinegar',
      'Fried Chicken (optional)'
    ],
    steps: [
      'Go outside and harvest the collard greens.',
      'Cut the rough fibrous stalk out of the collard greens and either feed em to the chickens or throw em in the compost pile.',
      'Cut the collard green leaves into pieces as shown in the video.',
      'Chop up the garlic and the onions.',
      'Now fry up the bacon on medium heat, get it nice n crispy then dry on a paper towel.',
      'Throw in the garlic and red pepper flakes, saute for about 10 to seconds and swirl around in the oil then add the onions',
      'Saute everything together for another minute or so.',
      'Add in the collard greens and saute them in with the garlic and onions for a couple of minutes.',
      'Add in the chicken broth, freshly ground black pepper, cayenne pepper, and paprika.',
      'Remove the broccoli florets and toss onto the same plate that you have the beef set aside on.',
      'Simmer for 30 minutes to 1 hour on a medium low heat.',
      'Towards the end, add in a little hot sauce and rice vinegar (or other type of vinegar).',
      'At the very end crumble the bacon on top. I do not cook the bacon in the broth because it gets soggy. So I cook it first and remove it, using the fats for flavor in the broth but keeping the bacon crispy for when I serve the dish.',
      'I typically eat this dish with fried chicken and cornbread but you can do as you please!'    
    ],
    notes: [
      // 'If the rapini is very bitter, blanch it 30–60 seconds in the pasta water before sautéing.',
      // 'A ladle of pasta water + olive oil makes the sauce cling to the orecchiette.',
      // 'Don’t be shy with black pepper at the end—this dish loves it.',
    ],
  };

  ngOnInit() {
    const pageTitle = 'Collard Greens with Bacon and Onions';
    const description = 'earthy greens • sweet onions • homemade broth • crispy bacon';
    const url = 'https://www.homegrownandhomemade.org/recipes/collards-bacon-onions';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/CollardGreens1.png';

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
