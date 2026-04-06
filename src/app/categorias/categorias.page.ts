import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { PlaceHolderService } from '../services/place-holder.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.page.html',
  styleUrls: ['./categorias.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class CategoriasPage implements OnInit {
  categorias: any[] = [];

  constructor(private apiService: PlaceHolderService) { }

  ngOnInit() {
    this.apiService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data.slice(0, 4); 
      },
      error: (err) => console.error('Error al cargar categorías', err)
    });
  }
}