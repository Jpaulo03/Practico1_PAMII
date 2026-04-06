import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class PlaceHolderService {
  private apiUrl = 'https://fakestoreapi.com';

  constructor(private http: HttpClient) { }

  getCategorias(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/products/categories`);
  } 

  getProductos(categoria?: string): Observable<any[]> {
    if (categoria && categoria !== `todas`) {
      return this.http.get<any[]>(`${this.apiUrl}/products/category/${categoria}`);
    } 
    return this.http.get<any[]>(`${this.apiUrl}/products`);
  } 

  getProductoDetalle(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/products/${id}`);
  }
}