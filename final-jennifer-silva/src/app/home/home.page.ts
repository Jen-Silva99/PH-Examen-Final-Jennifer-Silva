import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router'; 
import { PublicacionListComponent } from '../components/publicacion-list/publicacion-list.component';
import { PublicacionesService, Publicacion } from '../services/publicaciones.services';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, PublicacionListComponent, RouterModule],
})
export class HomePage {
  
  listaPublicaciones: Publicacion[] = []; 

  constructor(private publicacionesService: PublicacionesService) { 
    addIcons({ add });
  }
  
  async ionViewWillEnter() {
    await this.cargarDatos();
  }

  async cargarDatos() {
    this.listaPublicaciones = await this.publicacionesService.getPublicaciones();
  }

  async manejarEliminacion(id: string) {
    await this.publicacionesService.eliminarPublicacion(id);
    await this.cargarDatos();
  }
}