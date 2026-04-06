import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlaceHolderService {
  private apiUrl = 'https://api.escuelajs.co/api/v1';

  constructor(private http: HttpClient) { }

  // Obtener todas las categorías (Platzi devuelve objetos con id, name e image)
  getCategorias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/categories`);
  }

  // Obtener productos (y filtrar si se pasa un ID de categoría)
  getProductos(categoriaId?: string): Observable<any[]> {
    if (categoriaId && categoriaId !== 'todas') {
      return this.http.get<any[]>(`${this.apiUrl}/categories/${categoriaId}/products`);
    }
    return this.http.get<any[]>(`${this.apiUrl}/products`);
  }

  // Obtener el detalle de un solo producto
  getProductoDetalle(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/products/${id}`);
  }
}