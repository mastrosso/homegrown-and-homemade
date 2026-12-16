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
  selector: 'app-beef-and-broccoli-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './beef-and-broccoli.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class BeefAndBroccoliPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'Beef and Broccoli Stir Fry',
    subtitle: 'velvet beef • fresh broccoli • homemade sauce • happy belly',
    youtubeId: 'SlCdjFXN1Nw',
    ingredients: [
      '1 pound of flank steak',
      '1 head of broccoli',
      'Vegetable oil',
      'Garlic',
      'Ginger',
      'Shaoxing Wine',
      'Cornstarch',
      'Oyster Sauce',
      'Beef Broth',
      'Soy Sauce',
      'Dark Soy Sauce',
      'Brown Sugar',
      'Sesame Oil',
      'White Pepper',
      '1/4 cup brown sugar',
      '1/2 cup of hoisin sauce',
      '1/4 cup of rice vinegar',
      'crushed red pepper flakes'
    ],
    steps: [
      'First we cut the beef into quarter inch strips, slicing against the grain (lines) of the meat.',
      'Next, we will velvet the beef, which is the process Chinese restaurants use to tenderize the meat. First mix a quarter to half teaspoon of baking soda with a couple tablespoons of water, then massage it into the beef.',
      'Add 2 teaspoons of cornstarch, 2 teaspoons of vegetable oil, and a teaspoon of oyster sauce to the beef and mix with your hands again. Let it marinade for 20 minutes to one hour max. The baking soda is very powerful so do not use too much or let the meat sit too long.',
      'Wash the cutting board and then cut the broccoli head into florets.',
      'Mince 2 or 3 cloves of garlic and roughly a half teaspoon of fresh ginger. If using dried ground ginger, use a quarter teaspoon and add it to the sauce.',
      'Make the sauce: mix together a cup of beef broth, 2 tablespoons soy sauce, 1 tablespoon dark soy sauce, 1 tablespoon oyster sauce, tablespoon of brown sugar, a few dashes of sesame oil, and a few dashes of white pepper.',
      'Get that wok smoking hot with a couple tablespoons of vegetable oil in it and then throw in the velvet beef. Let it sear for about thirty seconds on one side to get a little caramelization, then stir fry it for another minute or so until cooked.',
      'Remove the beef then throw in the broccoli florets. Stir fry for about a minute or two, I like my broccoli a little more crunchy but if you like your broccoli soggy then you can cook it longer.',
      'Remove the broccoli florets and toss onto the same plate that you have the beef set aside on.',
      'Add another tablespoon of oil to the pan, let it heat for 20 seconds, then throw in the garlic and ginger. Stir them around for only about 5 seconds, it is very easy to burn the garlic so be careful and be quick.',
      'Pour a couple glugs of Shaoxing Wine around the perimeter of the wok and then deglaze the pan by scraping all the browned bits off the pan. You can use another type of cooking wine (preferably a type of rice wine) if you do not have Shaoxing Wine, but it will taste less authentic.',
      'After the alcohol has cooked off a bit (about thirty seconds to a minute tops) then add in your stir fry sauce.',
      'Stir the sauce and let some of the moisture cook off. Bring the sauce to a heavy simmer and then add in a cornstarch slurry - that is half water and half cornstarch. Usually you only need a little bit, like one or two tablespoons of slurry in order to thicken the sauce. Do not use too much.',
      'Once the sauce is thickened to your liking, add the beef and broccoli back to the pan. Stir everything together for about 30 seconds and then take the wok off the heat. Enjoy! :-)'
    ],
    notes: [
      // 'If the rapini is very bitter, blanch it 30–60 seconds in the pasta water before sautéing.',
      // 'A ladle of pasta water + olive oil makes the sauce cling to the orecchiette.',
      // 'Don’t be shy with black pepper at the end—this dish loves it.',
    ],
  };

  ngOnInit() {
    const pageTitle = 'Beef and Broccoli Stir Fry';
    const description = 'velvet beef • fresh broccoli • homemade sauce • happy belly';
    const url = 'https://www.homegrownandhomemade.org/recipes/beef-and-broccoli';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/BeefAndBroccoli.png';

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
