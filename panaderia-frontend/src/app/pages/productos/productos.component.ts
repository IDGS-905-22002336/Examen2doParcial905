import { Component, OnInit } from '@angular/core';
import { ProductosService } from '../../services/productos.service';
import { Producto } from '../../models/producto';
import { BuscadorComponent } from "../../components/buscador/buscador.component";
import { ListadoProductosComponent } from "../../components/listado-productos/listado-productos.component";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategoriasService, Categoria } from '../../services/categorias.service';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.component.html',
  imports: [BuscadorComponent, ListadoProductosComponent, FormsModule, CommonModule]
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  categorias: Categoria[] = [];
  mostrarFormulario = false;
  nuevoProducto: Partial<Producto> = {
    nombre: '',
    descripcion: '',
    precio: 0,
    imagenRuta: '',
    categoriaId: ''
  };
  selectedFile: File | null = null;
  productoEditandoId: number | null = null;

  constructor(private productosService: ProductosService, private categoriasService: CategoriasService) {}

  ngOnInit(): void {
    this.productosService.getProductos().subscribe({
      next: (data) => {
        console.log('Productos recibidos:', data);
        this.productos = data;
        this.productosFiltrados = data;
      },
      error: (error) => {
        console.error('Error al obtener productos:', error);
      }
    });
    this.categoriasService.getCategorias().subscribe({
      next: (data) => {
        console.log('Categorías recibidas:', data);
        this.categorias = data;
      },
      error: (error) => {
        console.error('Error al obtener categorías:', error);
      }
    });
  }

  categoriaActual = 0;
  termino = '';

  filtrarCategoria(categoriaId: number) {
    this.categoriaActual = categoriaId;
    this.aplicarFiltros();
  }

  filtrarPorNombre(valor: string) {
    this.termino = valor;
    this.aplicarFiltros();
  }

  aplicarFiltros() {
    this.productosFiltrados = this.productos.filter(p =>
      p.nombre.toLowerCase().includes(this.termino.toLowerCase()) &&
      (this.categoriaActual === 0 || p.categoriaId === this.categoriaActual)
    );
  }

  limpiarFiltros() {
    this.termino = '';
    this.categoriaActual = 0;
    this.aplicarFiltros();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    } else {
      this.selectedFile = null;
    }
  }

  agregarProducto() {
    if (!this.nuevoProducto.nombre || !this.nuevoProducto.descripcion || !this.nuevoProducto.precio || (!this.selectedFile && !this.productoEditandoId) || !this.nuevoProducto.categoriaId) {
      return;
    }
    const formData = new FormData();
    formData.append('nombre', this.nuevoProducto.nombre!);
    formData.append('descripcion', this.nuevoProducto.descripcion!);
    formData.append('precio', this.nuevoProducto.precio!.toString());
    formData.append('categoriaId', this.nuevoProducto.categoriaId!.toString());
    if (this.selectedFile) {
      formData.append('imagen', this.selectedFile);
    }
    if (this.productoEditandoId) {
      this.productosService.actualizarProducto(this.productoEditandoId, formData).subscribe(() => {
        const idx = this.productos.findIndex(p => p.id === this.productoEditandoId);
        if (idx !== -1) {
          this.productos[idx] = {
            ...this.productos[idx],
            ...this.nuevoProducto,
            categoria: this.categorias.find(c => c.id == this.nuevoProducto.categoriaId)
          };
        }
        this.aplicarFiltros();
        this.mostrarFormulario = false;
        this.nuevoProducto = { nombre: '', descripcion: '', precio: 0, imagenRuta: '', categoriaId: '' };
        this.selectedFile = null;
        this.productoEditandoId = null;
      });
    } else {
      this.productosService.agregarProducto(formData).subscribe((producto) => {
        this.productos.push(producto);
        this.aplicarFiltros();
        this.mostrarFormulario = false;
        this.nuevoProducto = { nombre: '', descripcion: '', precio: 0, imagenRuta: '', categoriaId: '' };
        this.selectedFile = null;
      });
    }
  }

  onEditarProducto(producto: Producto) {
    this.mostrarFormulario = true;
    this.nuevoProducto = { ...producto };
    this.productoEditandoId = producto.id;
    this.selectedFile = null;
  }

  onEliminarProducto(producto: Producto) {
    if (confirm(`¿Seguro que deseas eliminar el producto "${producto.nombre}"?`)) {
      this.productosService.eliminarProducto(producto.id).subscribe(() => {
        this.productos = this.productos.filter(p => p.id !== producto.id);
        this.aplicarFiltros();
      });
    }
  }

  toggleFormulario() {
    this.mostrarFormulario = !this.mostrarFormulario;
    if (!this.mostrarFormulario) {
      this.nuevoProducto = { nombre: '', descripcion: '', precio: 0, imagenRuta: '', categoriaId: '' };
      this.selectedFile = null;
      this.productoEditandoId = null;
    }
  }
}
