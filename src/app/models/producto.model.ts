// src/app/models/producto.model.ts
export interface Producto {
  id?: number;        // Opcional porque al crear no lo enviamos
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}