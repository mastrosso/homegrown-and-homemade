import { Routes } from '@angular/router';

import { HomePageComponent } from './pages/home/home.page';
import { RecipesPageComponent } from './pages/recipes/recipes.page';
import { VideosPageComponent } from './pages/videos/videos.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePageComponent },
 // { path: 'home',  component: HomePageComponent },
  { path: 'videos', component: VideosPageComponent },
  { path: 'recipes', component: RecipesPageComponent },
  { path: '**', redirectTo: '' },
];
