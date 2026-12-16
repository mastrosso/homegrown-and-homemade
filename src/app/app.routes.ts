import { Routes } from '@angular/router';

import { HomePageComponent } from './pages/home/home.page';
import { RecipesPageComponent } from './pages/recipes/recipes.page';
import { VideosPageComponent } from './pages/videos/videos.page';
import { OrecchietteRapiniSausagePageComponent } from './pages/recipes/orecchiette-rapini-sausage.page'
import { StromboliWithRapiniPageComponent } from './pages/recipes/stromboli-with-rapini.page';
import { TheMastrossoSandwichPageComponent } from './pages/recipes/the-mastrosso-sandwich.page';
import { JoinTheFamilyPageComponent } from './pages/join/join-the-family.page';
import { GeneralTaoCauliflowerPageComponent } from './pages/recipes/general-tao-cauliflower.page';
import { BeefAndBroccoliPageComponent } from './pages/recipes/beef-and-broccoli.page';
import { DoritoChickenSaladPageComponent } from './pages/recipes/dorito-chicken-salad.page';
import { CollardsBaconOnionsPageComponent } from './pages/recipes/collards-bacon-onions.page';
import { ChickenBroccoliStromboliPageComponent } from './pages/recipes/chicken-broccoli-stromboli.page';
import { CarneAsadaTacosPageComponent } from './pages/recipes/carne-asada-tacos.page';
import { PorkCabbageDumplingsPageComponent } from './pages/recipes/pork-cabbage-dumplings.page';
import { ArugulaProsciuttoPizzaPageComponent } from './pages/recipes/arugula-prosciutto-pizza.page';
import { EggNoodlesKetchupPageComponent } from './pages/recipes/egg-noodles-ketchup.page';
import { ItalianWeddingSoupPageComponent } from './pages/recipes/italian-wedding-soup.page';
import { SecretsPageComponent } from './pages/secrets-of-the-masterbones/secrets-of-the-masterbones.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePageComponent },
 // { path: 'home',  component: HomePageComponent },
  { path: 'join-the-family', component: JoinTheFamilyPageComponent },
  { path: 'videos', component: VideosPageComponent },
  { path: 'recipes', component: RecipesPageComponent },
  { path: 'secrets-of-the-masterbones', component: SecretsPageComponent },
  { path: 'recipes/orecchiette-rapini-sausage', component: OrecchietteRapiniSausagePageComponent },
  { path: 'recipes/stromboli-with-rapini', component: StromboliWithRapiniPageComponent },
  { path: 'recipes/the-mastrosso-sandwich', component: TheMastrossoSandwichPageComponent },
  { path: 'recipes/general-tao-cauliflower', component: GeneralTaoCauliflowerPageComponent },
  { path: 'recipes/beef-and-broccoli', component: BeefAndBroccoliPageComponent },
  { path: 'recipes/dorito-chicken-salad', component: DoritoChickenSaladPageComponent },
  { path: 'recipes/collards-bacon-onions', component: CollardsBaconOnionsPageComponent },
  { path: 'recipes/chicken-broccoli-stromboli', component: ChickenBroccoliStromboliPageComponent },
  { path: 'recipes/carne-asada-tacos', component: CarneAsadaTacosPageComponent },
  { path: 'recipes/pork-cabbage-dumplings', component: PorkCabbageDumplingsPageComponent },
  { path: 'recipes/arugula-prosciutto-pizza', component: ArugulaProsciuttoPizzaPageComponent },
  { path: 'recipes/egg-noodles-ketchup', component: EggNoodlesKetchupPageComponent },
  { path: 'recipes/italian-wedding-soup', component: ItalianWeddingSoupPageComponent },
  { path: '**', redirectTo: '' },
];
