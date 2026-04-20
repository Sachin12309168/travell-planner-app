import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'trip',
    loadComponent: () => import('./pages/trip/trip.page').then( m => m.TripPage)
  },
  {
    path: 'budget',
    loadComponent: () => import('./pages/budget/budget.page').then( m => m.BudgetPage)
  },
  {
    path: 'weather',
    loadComponent: () => import('./pages/weather/weather.page').then( m => m.WeatherPage)
  },
  {
    path: 'itinerary',
    loadComponent: () => import('./pages/itinerary/itinerary.page').then( m => m.ItineraryPage)
  },
  {
    path: 'transport',
    loadComponent: () => import('./pages/transport/transport.page').then( m => m.TransportPage)
  },
  {
    path: 'share-trip',
    loadComponent: () => import('./pages/share-trip/share-trip.page').then( m => m.ShareTripPage)
  },
];
