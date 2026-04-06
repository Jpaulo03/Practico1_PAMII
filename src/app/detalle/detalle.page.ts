import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { PlaceHolderService } from '../services/place-holder.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class DetallePage implements OnInit {
  producto: any = null;

  constructor(
    private route: ActivatedRoute,
    private apiService: PlaceHolderService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.apiService.getProductoDetalle(id).subscribe({
        next: (data) => this.producto = data,
        error: (err) => console.error('Error al cargar detalle', err)
      });
    }
  }
}