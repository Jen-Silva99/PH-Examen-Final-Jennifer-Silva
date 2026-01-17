import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Publicacion {
  id: string;
  titulo: string;
  descripcion: string;
  fecha: string;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})
export class PublicacionesService {
  private KEY_STORAGE = 'publicaciones_data'; 

  constructor() { }

  // 1. Método para obtener todas las publicaciones guardadas
  async getPublicaciones(): Promise<Publicacion[]> {
    const { value } = await Preferences.get({ key: this.KEY_STORAGE });
    return value ? JSON.parse(value) : [];
  }

  // 2. Método para agregar una nueva publicación
  async agregarPublicacion(publicacion: Publicacion) {
    const publicaciones = await this.getPublicaciones();
    publicaciones.unshift(publicacion); 
    await this.guardar(publicaciones);
  }

  // 3. Método para eliminar una publicación por su ID
  async eliminarPublicacion(id: string) {
    let publicaciones = await this.getPublicaciones();
    publicaciones = publicaciones.filter(p => p.id !== id);
    await this.guardar(publicaciones);
  }

  private async guardar(publicaciones: Publicacion[]) {
    await Preferences.set({
      key: this.KEY_STORAGE,
      value: JSON.stringify(publicaciones)
    });
  }
}