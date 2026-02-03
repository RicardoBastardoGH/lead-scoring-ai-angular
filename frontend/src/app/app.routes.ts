import { Routes } from '@angular/router';

export const routes: Routes = [
  // lead-scorer module
  {
    path: 'lead-scorer',
    // loadComponent: () => import('./lead-scorer/lead-scorer').then((m) => m.LeadScorer),
    loadChildren: () =>
      import('./lead-scorer/lead-scorer-routing-module').then((m) => m.LeadScorerRoutingModule),
  },

  // default route
  {
    path: '',
    redirectTo: 'lead-scorer',
    pathMatch: 'full',
  },

  {
    path: '**',
    redirectTo: 'lead-scorer',
  },
];
