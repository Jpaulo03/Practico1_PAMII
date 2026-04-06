import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PlaceHolderService } from '../services/place-holder.service';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class ProductosPage implements OnInit {
  productos: any[] = [];
  categoriaId: string = '';

  constructor(
    private route: ActivatedRoute,
    private apiService: PlaceHolderService
  ) { }

  ngOnInit() {
    this.categoriaId = this.route.snapshot.paramMap.get('categoria') || 'todas';
    this.cargarProductos();
  }

  cargarProductos() {
    this.apiService.getProductos(this.categoriaId).subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error('Error al cargar productos', err)
    });
  }
}