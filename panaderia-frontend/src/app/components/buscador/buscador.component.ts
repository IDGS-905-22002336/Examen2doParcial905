import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoriasService, Categoria } from '../../services/categorias.service';

@Component({
  selector: 'app-buscador',
  templateUrl: './buscador.component.html',
  imports: [CommonModule]
})
export class BuscadorComponent implements OnInit {
  @Output() filtro = new EventEmitter<string>();
  @Output() categoriaSeleccionada = new EventEmitter<number>();
  categorias: Categoria[] = [];
  categoriaActiva: number = 0;

  constructor(private categoriasService: CategoriasService) {}

  ngOnInit(): void {
    this.categoriasService.getCategorias().subscribe(data => {
      this.categorias = data;
    });
  }

  buscar(valor: string) {
    this.filtro.emit(valor);
  }

  seleccionarCategoria(id: number) {
    this.categoriaActiva = this.categoriaActiva === id ? 0 : id;
    this.categoriaSeleccionada.emit(this.categoriaActiva);
  }

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement)?.value || '';
    this.buscar(value);
  }

  resetCategoria() {
    this.categoriaActiva = 0;
  }
}
