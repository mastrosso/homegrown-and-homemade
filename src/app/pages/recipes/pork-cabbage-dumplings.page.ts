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
  selector: 'app-pork-cabbage-dumplings-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pork-cabbage-dumplings.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class PorkCabbageDumplingsPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;
  videoUrl2!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );

  this.videoUrl2 = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/sZTHCtEgI3U`
  );
}
  readonly recipe: Recipe = {
    title: 'Pork and Cabbage Dumplings with Stir Fried Bok Choy',
    subtitle: 'juicy pork • homegrown cabbage • homegrown bok choy • dumpling art',
    youtubeId: 'qTESgLtyxcc',
    ingredients: [
      '1 package of dumpling or wonton wrappers',
      '1 pound of ground pork',
      '1 head of homegrown Chinese Cabbage',
      '4 cloves of garlic (2 for dumplings 2 for bok choy)',
      '1 teaspoon of minced ginger (bok choy only)',
      'Sugar',
      'Soy Sauce',
      'Sesame Oil',
      'Rice Vinegar',
      'Salt',
      'White Pepper',
      'Cooking Oil',
      'Jasmine Rice (optional - suggested side)'
    ],
    steps: [
      'Harvest the Chinese cabbage and chop it up into tiny pieces. If the pieces are cut too large then the filling will be more rough to work with.',
      'Mince the garlic.',
      'In a mixing bowl, add the pork, cabbage, half of the garlic, 1 teaspoon salt, 1 teaspoon sugar, 1 tablespoon of soy sauce, 1 tablespoon of sesame oil, and a dash of white pepper.',
      'Mix everything together, put saran wrap over the bowl, and refrigerate for at least an hour so that the flavors may combine. Use within 24 hours.',
      'Let\'s make the dumpling sauce now. Combine 2 tablespoons of soy sauce with 2 teaspoons of rice vinegar, some sugar, a dash of sesame oil, and a little bit of garlic (like a quarter clove).',
      'Once the mixture has sat for a while, break out your dumpling wrappers on a cutting board.',
      'Put a little cup or small container of water next to the cutting board.',
      'Now sit down and start making the dumplings. It might take a while.',
      'Put a teaspoon of filling into the wrapper, then dip a finger in the water and wet the edges of the wrapper.',
      'Fold the dumpling over so that the edges meet and press together gently to seal it.',
      'Crimp the edges a bit by slightly folding them over sideways in at least 4 points.',
      'Repeat the previous three steps fifty times (or however many dumplings you can make, I made approximately 50).',
      'Since you will probably not cook all of the dumplings now, put the excess dumplings into a ziploc bag and stuff them in the freezer for some other time.',
      'If you are going to eat rice with this like I did, then go start the rice now. I suspect you already know how to make rice (if not, please read the instructions on the bag).',
      'Now go harvest the bok choy (if you are only making the dumplings, you can skip this step and the other bok choy steps)',
      'Peel and mince some ginger, about a teaspoon (ginger is strong so don\'t use too much then set aside.',
      'Chop up the bok choy. Don\'t cut the pieces too small since they will decrease in size as they cook.',
      'Heat up some cooking oil on medium high in a pan or small pot. Make sure to use a pan or pot that you also have a lid for. Set aside a half cup of water next to the pot.',
      'Put the dumplings into the hot oil (with the folded side on top, unfolded side on the bottom).',
      'Within a minute or so the bottoms of the dumplings will be browned. At this point, pour the cup of water into the pan. The dumplings should be covered only about halfway up with water, there should not be too much water in the pan.',
      'Put on the lid and cook for three to four minutes. Then remove the lid and keep cooking until the water has evaporated to help the bottoms get more crispy. Use a metal spatula to take them out - the way they stick to the bottom of the pan is why this style of dumpling is also known as potstickers.',
      'Now put some cooking oil in a wok on high heat (we are going to make the bok choy now, if only making dumplings then you are already done).',
      'First throw in the garlic and ginger, stir them vigorously into the oil for about 10 seconds then immediately add the bok choy. Be very quick so the garlic does not burn!',
      'Stir fry for 2 or 3 minutes then add some soy sauce, sesame oil, white pepper, and bonus points if you have some MSG to toss in.',
      'If you made rice, put the rice in a bowl with the stir fried bok choy on top and serve the dumplings on a plate alongside the dipping sauce.'
    ],
    notes: [
    ],
  };

  ngOnInit() {
    const pageTitle = 'Pork and Cabbage Dumplings with Stir Fried Bok Choy';
    const description = 'juicy pork • homegrown cabbage • homegrown bok choy • dumpling art';
    const url = 'https://www.homegrownandhomemade.org/recipes/pork-cabbage-dumplings';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/PorkCabbageDumplings7.png';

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
