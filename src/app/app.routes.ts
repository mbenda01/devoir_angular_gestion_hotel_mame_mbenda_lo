import { Routes } from '@angular/router';
import { ListeDemandesComponent } from './features/pages/liste-demandes/liste-demandes.component';
import { AddDemandeComponent } from './features/pages/add-demande/add-demande.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/reservations',
    pathMatch: 'full'
  },
  {
    path: 'reservations',
    component: ListeDemandesComponent,
    title: 'Mes Réservations - Gestion Hôtel'
  },
  {
    path: 'nouvelle-reservation',
    component: AddDemandeComponent,
    title: 'Nouvelle Réservation - Gestion Hôtel'
  },
  {
    path: '**',
    redirectTo: '/reservations'
  }
];
