import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { IonicModule, AlertController } from '@ionic/angular'; 
import { Publicacion } from '../../services/publicaciones.services';
import { addIcons } from 'ionicons'; 
import { trash } from 'ionicons/icons'; 

@Component({
  selector: 'app-publicacion-list',
  templateUrl: './publicacion-list.component.html',
  styleUrls: ['./publicacion-list.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class PublicacionListComponent  implements OnInit {

  @Input() publicaciones: Publicacion[] = [];
 
  @Output() eliminarEvento = new EventEmitter<string>();

  constructor(private alertController: AlertController) { 
    addIcons({ trash });
  }

  ngOnInit() {}

  async confirmarEliminacion(id: string) {
    const alert = await this.alertController.create({
      header: 'Confirmar',
      message: '¿Estás seguro de que deseas eliminar esta publicación?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            
            this.eliminarEvento.emit(id);
          }
        }
      ]
    });
    await alert.present();
  }
}