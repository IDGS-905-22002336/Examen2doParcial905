import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { CategoriasService } from '../../services/categorias.service';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule, RouterModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss'
})
export class InicioComponent implements OnInit {
  totalProductos = 0;
  totalCategorias = 0;
  productosDestacados: Producto[] = [];

  constructor(
    private productosService: ProductosService,
    private categoriasService: CategoriasService
  ) {}

  ngOnInit(): void {
    this.productosService.getProductos().subscribe(productos => {
      this.totalProductos = productos.length;
      this.productosDestacados = productos.slice(0, 3);
    });

    this.categoriasService.getCategorias().subscribe(categorias => {
      this.totalCategorias = categorias.length;
    });
  }
}
