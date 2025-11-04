import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'finder',
    loadChildren: () =>
      import('./finder/finder.module').then((m) => m.FinderModule),
  },
];
