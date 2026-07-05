import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface ContactoForm {
  nombre: string;
  telefono: string;
  email: string;
  asunto: string;
  mensaje: string;
  newsletter: boolean;
}

@Component({
  selector: 'app-contacto',
  imports: [FormsModule, CommonModule],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss'
})
export class ContactoComponent {
  contacto: ContactoForm = {
    nombre: '',
    telefono: '',
    email: '',
    asunto: '',
    mensaje: '',
    newsletter: false
  };

  enviarMensaje() {
    if (this.contacto.nombre && this.contacto.email && this.contacto.asunto && this.contacto.mensaje) {
      console.log('Mensaje enviado:', this.contacto);
      alert('Gracias por tu mensaje');
      this.contacto = {
        nombre: '',
        telefono: '',
        email: '',
        asunto: '',
        mensaje: '',
        newsletter: false
      };
    } else {
      alert('completa todos los campos obligatorios.');
    }
  }
}
