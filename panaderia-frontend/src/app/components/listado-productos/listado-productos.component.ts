import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-listado-productos',
  templateUrl: './listado-productos.component.html',
  styleUrls: ['./listado-productos.component.scss'],
  imports: [CommonModule]
})
export class ListadoProductosComponent {
  @Input() productos: Producto[] = [];
  @Output() editar = new EventEmitter<Producto>();
  @Output() eliminar = new EventEmitter<Producto>();

  editarProducto(producto: Producto) {
    this.editar.emit(producto);
  }

  eliminarProducto(producto: Producto) {
    this.eliminar.emit(producto);
  }

  trackByProducto(index: number, producto: Producto): number {
    return producto.id || index;
  }

  onImageHover(event: Event, isHovering: boolean) {
    const img = event.target as HTMLImageElement;
    const overlay = img.parentElement?.querySelector('.image-overlay') as HTMLElement;
    const actionButtons = overlay?.querySelector('.action-buttons') as HTMLElement;

    if (isHovering) {
      img.style.transform = 'scale(1.05)';
      if (overlay) overlay.style.backgroundColor = 'rgba(0,0,0,0.3)';
      if (actionButtons) actionButtons.style.opacity = '1';
    } else {
      img.style.transform = 'scale(1)';
      if (overlay) overlay.style.backgroundColor = 'transparent';
      if (actionButtons) actionButtons.style.opacity = '0';
    }
  }
}
