import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { App } from '../../app';
import { Title } from '@angular/platform-browser';

interface Recipe {
  episode: number;
  title: string;
  description: string;
  image: string;
  link: string;
}

@Component({
  selector: 'app-recipes-page',
  standalone: true,
  templateUrl: './recipes.page.html',
  imports: [RouterLink],
  encapsulation: ViewEncapsulation.None
})
export class RecipesPageComponent {
  buttonColor = 'blue';
  title = "";

  constructor(public app: App, private titleService: Title) {
    this.titleService.setTitle('Recipes | Homegrown & Homemade');
  }

  order: 'newest' | 'oldest' = 'newest';

  recipes: Recipe[] = [
    {
      episode: 1,
      title: 'Homemade Stromboli with Italian Meats, Cheeses, and Homegrown Rapini',
      description: 'A rustic Italian classic with homemade dough and fresh from the garden broccoli rabe.',
      image: 'images/recipes/episode-one.png',
      link: '/recipes/stromboli-with-rapini'
    },
    {
      episode: 2,
      title: 'Orecchiette with Italian Sausage, Cannellini Beans, and Homegrown Rapini',
      description: 'Hearty, bitter broccoli rabe balanced with sausage and beans.',
      image: 'images/recipes/episode-two.jpg',
      link: '/recipes/orecchiette-rapini-sausage'
    },
    {
      episode: 3,
      title: 'The Mastrosso Sandwich',
      description: 'A badass sandwich that will put you in your place.',
      image: 'images/recipes/MastrossoSandwich.png',
      link: '/recipes/the-mastrosso-sandwich'
    },
    {
      episode: 4,
      title: 'General Tao Cauliflower',
      description: 'A vegetarian twist on the Chinese takeout favorite.',
      image: 'images/recipes/General-Tao-Cauliflower.png',
      link: '/recipes/general-tao-cauliflower'
    },
    {
      episode: 5,
      title: 'Beef and Broccoli Stir Fry',
      description: 'Chinese takeout copycat with homegrown broccoli and homemade sauce.',
      image: 'images/recipes/BeefAndBroccoli.png',
      link: '/recipes/beef-and-broccoli'
    },
    {
      episode: 6,
      title: 'Garden Salad with Dorito Chicken Tenders',
      description: 'Refreshing garden salad made with homegrown ingredients and homemade tendies.',
      image: 'images/recipes/Dorito-Chicken-Salad-4.png',
      link: '/recipes/dorito-chicken-salad'
    },
    {
      episode: 7,
      title: 'Collard Greens with Bacon and Onions',
      description: 'Fresh from the garden Collard Greens with onions, spices, and crispy bacon.',
      image: 'images/recipes/CollardGreens1.png',
      link: '/recipes/collards-bacon-onions'
    },
    {
      episode: 8,
      title: 'Cheesy Chicken and Broccoli Stromboli',
      description: 'A homemade stromboli with homegrown broccoli, three cheeses, and homemade tendies.',
      image: 'images/recipes/BroccoliStromboli4.png',
      link: '/recipes/chicken-broccoli-stromboli'
    },
    {
      episode: 9,
      title: 'Carne Asada Tacos',
      description: 'My mom marinated the carne asada, then I came over the next day with my homegrown radishes and arugula to make tacos with her.',
      image: 'images/recipes/CarneAsadaTacos4.png',
      link: '/recipes/carne-asada-tacos'
    },
    {
      episode: 10,
      title: 'Pork and Cabbage Dumplings with Stir Fried Bok Choy',
      description: 'Chinese dumplings have always been one of my favorite foods. Homegrown ingredients make the experience become magical.',
      image: 'images/recipes/PorkCabbageDumplings7.png',
      link: '/recipes/pork-cabbage-dumplings'
    },
    {
      episode: 11,
      title: 'Homegrown Arugula and Prosciutto Pizza',
      description: 'When the garden Arugula comes up, I make this pizza. It is one of my personal favorites.',
      image: 'images/recipes/ArugulaProsciuttoPizza6.png',
      link: '/recipes/arugula-prosciutto-pizza'
    },
    {
      episode: 12,
      title: 'Egg Noodles with Ketchup',
      description: 'Learn how to make the infamous dish from the Goodfellas final scene with some homegrown cabbage. AKA Haluski.',
      image: 'images/recipes/EggNoodlesKetchup1.png',
      link: '/recipes/egg-noodles-ketchup'
    },
    {
      episode: 13,
      title: 'Italian Wedding Soup',
      description: 'A family favorite that I remember eating during my childhood at important events.',
      image: 'images/recipes/ItalianWeddingSoup4.png',
      link: '/recipes/italian-wedding-soup'
    }
  ];

  get sortedRecipes() {
    return this.order === 'newest'
      ? [...this.recipes].sort((a,b)=> b.episode - a.episode)
      : [...this.recipes].sort((a,b)=> a.episode - b.episode);
  }

  setOrder(order: 'newest' | 'oldest') {
    this.order = order;
  }
}