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
  selector: 'app-carne-asada-tacos-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './carne-asada-tacos.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class CarneAsadaTacosPageComponent implements OnInit {
  videoUrl!: SafeResourceUrl;

constructor(public app: App, private sanitizer: DomSanitizer, private title: Title, private meta: Meta) {
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${this.recipe.youtubeId}`
  );
}
  readonly recipe: Recipe = {
    title: 'Carne Asada Tacos',
    subtitle: 'marinated steak • homegrown radishes • homegrown arugula • fun music',
    youtubeId: 'jWoVahZbp9A',
    ingredients: [
      '1 flank steak',
      '2 oranges',
      '3 limes',
      '4 teaspoons extra virgin olive oil',
      '5 cloves of garlic',
      '1 or 2 jalapeno peppers',
      'Bunch of cilantro',
      'Little bit of soy sauce',
      '1 tablespoon brown sugar',
      '2 teaspoons salt',
      '1 teaspoon black pepper',
      '1 teaspoon oregano',
      '1 teaspoon chili powder',
      '1 teaspoon cumin',
      '1 teaspoon paprika',
      '1 teaspoon cayenne pepper',
      'Tortillas (any kind you want)',
      'Homegrown Radishes',
      'Homegrown Arugula',
      'Homemade Guacamole',
      'Home Canned garden salsa'
    ],
    steps: [
      'Mix together the orange juice, lime juice, olive oil, soy sauce, jalapeno, garlic, cilantro, brown sugar, salt, pepper, oregano, chili powder, cumin, paprika, and cayenne in a large measuring cup.',
      'Put the flank steak in a big ziploc bag then pour the marinade on top.',
      'Squeeze the air out of the bag before sealing then massage the marinade into the meat. Let it sit overnight.',
      'The next day, go out to the garden so you can harvest the radishes, arugula, and cilantro.',
      'Gather your other toppings of choice such as salsa and/or guacamole - bonus points if they are homemade!',
      'Preheat the grill to a high heat in the range of 400 to 500 degrees.',
      'While the grill preheats, wash and slice the radishes.',
      'Grill the flank steak on both sides until it is done to your liking.',
      'Take the carne asada off the grill and put it onto a cutting board.',
      'Let the carne asada rest for a few minutes while you set the table and such.',
      'Slice the carne asada against the grain into thin slices.',
      'Now break out the tortillas and go make your tacos!!! ¡Ándale Andale!',
    ],
    notes: [
       'I don\'t have any footage of the Carne Asada marinate process because my mom did it but I think you can figure it out :-)',
    ],
  };

  ngOnInit() {
    const pageTitle = 'Carne Asada Tacos';
    const description = 'marinated steak • homegrown radishes • homegrown arugula • homemade salsa';
    const url = 'https://www.homegrownandhomemade.org/recipes/carne-asada-tacos';
    const image = 'https://www.homegrownandhomemade.org/assets/recipes/CarneAsada4.png';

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
