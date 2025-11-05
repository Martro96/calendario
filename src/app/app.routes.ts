import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'finder',
    loadChildren: () =>
      import('./finder/finder.module').then((m) => m.FinderModule),
  },
  {
    path: 'crud',
    loadChildren: () => import('./crud/crud.module').then((m) => m.CrudModule),
  },

  { path: '', pathMatch: 'full', redirectTo: 'finder' },
  { path: '**', redirectTo: 'finder' },
];
