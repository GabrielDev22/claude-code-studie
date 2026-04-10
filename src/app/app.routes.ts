import { Routes } from '@angular/router';
import { AnimeListComponent } from './layout/anime-list/anime-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'anime', pathMatch: 'full' },
  { path: 'anime', component: AnimeListComponent },
];

