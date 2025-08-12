// app.routes.ts
import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth-guard';
import { RoleGuard } from './core/guards/role-guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.authRoutes)
  },
  {
    path: '',
    loadComponent: () => import('./layout/main-layout/main-layout').then(m => m.MainLayout),
    canActivate: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.dashboardRoutes)
      },
      {
        path: 'users',
        loadChildren: () => import('./features/users/user.routes').then(m => m.userRoutes),
        canActivate: [RoleGuard],
        data: { role: 'Super Admin' }
      },
      // {
      //   path: 'products',
      //   loadChildren: () => import('./features/products/products.routes').then(m => m.productsRoutes),
      //   canActivate: [RoleGuard],
      //   data: { role: 'Super Admin' }
      // },
      // {
      //   path: 'orders',
      //   loadChildren: () => import('./features/orders/orders.routes').then(m => m.ordersRoutes)
      // },
      { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '/auth/login' }
];
