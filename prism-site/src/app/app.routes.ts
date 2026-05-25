import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'library' },
      {
        path: 'library',
        loadComponent: () =>
          import('./pages/library/library').then((m) => m.LibraryPage),
        title: 'All Standards · PRISM',
      },
      {
        path: 'card-variants',
        loadComponent: () =>
          import('./pages/card-variants/card-variants').then(
            (m) => m.CardVariantsPage,
          ),
        title: 'Card Variants · PRISM',
      },
      {
        path: 'simple-list',
        loadComponent: () =>
          import('./pages/simple-list/simple-list').then(
            (m) => m.SimpleListPage,
          ),
        title: 'Simple List · PRISM',
      },
      {
        path: 'contact-sheet',
        loadComponent: () =>
          import('./pages/contact-sheet/contact-sheet').then(
            (m) => m.ContactSheetPage,
          ),
        title: 'Contact Sheet · PRISM',
      },
    ],
  },
  { path: '**', redirectTo: 'library' },
];
