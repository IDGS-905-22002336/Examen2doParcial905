export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagenRuta: string;
  categoriaId: number | string;
  categoria?: {
    id: number;
    nombre: string;
  };
}
