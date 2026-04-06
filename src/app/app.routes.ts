import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'categorias',
    pathMatch: 'full',
  },
  {
    path: 'categorias',
    loadComponent: () => import('./categorias/categorias.page').then( m => m.CategoriasPage)
  },
  // Ruta para ver todos los productos o filtrar por categoría
  {
    path: 'productos/:categoria',
    loadComponent: () => import('./productos/productos.page').then( m => m.ProductosPage)
  },
  // Ruta para el detalle del producto pasando el ID
  {
    path: 'detalle/:id',
    loadComponent: () => import('./detalle/detalle.page').then( m => m.DetallePage)
  },
];