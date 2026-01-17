import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { PublicacionesService, Publicacion } from '../../services/publicaciones.services';
import { addIcons } from 'ionicons'; 
import { camera } from 'ionicons/icons'; 

@Component({
  selector: 'app-publicacion-form',
  templateUrl: './publicacion-form.component.html',
  styleUrls: ['./publicacion-form.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PublicacionFormComponent  implements OnInit {

  publicacion = {
    titulo: '',
    descripcion: '',
    imagen: ''
  };

  constructor(private publicacionesService: PublicacionesService) { 
    addIcons({ camera });
  }

  ngOnInit() {}

  async tomarFoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera
      });
      this.publicacion.imagen = 'data:image/jpeg;base64,' + image.base64String;
    } catch (error) {
      console.log('No se tomó foto');
    }
  }

  async guardar() {
    if (this.publicacion.titulo.length < 5) {
      alert('El título debe tener mínimo 5 caracteres.');
      return;
    }
    if (this.publicacion.descripcion.length < 20) {
      alert('La descripción debe tener mínimo 20 caracteres.');
      return;
    }

    const nuevaPublicacion: Publicacion = {
      id: Date.now().toString(),
      titulo: this.publicacion.titulo,
      descripcion: this.publicacion.descripcion,
      fecha: new Date().toISOString(),
      imagen: this.publicacion.imagen
    };

    await this.publicacionesService.agregarPublicacion(nuevaPublicacion);
    
    this.publicacion = { titulo: '', descripcion: '', imagen: '' };
    alert('Publicación guardada con éxito');
  }
}