import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private supabase = createClient(environment.supabaseUrl, environment.supabaseKey);

  // Estado reactivo con Angular Signals
  enviando = signal(false);
  enviadoOk = signal(false);
  errorMensaje = signal('');

  // Modelo de datos del formulario (8 campos)
  prospecto = {
    nombre_jugador: '',
    rut_jugador: '',
    fecha_nacimiento: '',
    sede: 'Peñalolén',
    categoria: 'Sub-14',
    posicion: 'Volante',
    telefono_apoderado: '',
    correo_apoderado: ''
  };

  seleccionarPrograma(categoriaSugerida: string) {
    this.prospecto.categoria = categoriaSugerida;
    document.getElementById('formulario-captacion')?.scrollIntoView({ behavior: 'smooth' });
  }

  async registrarProspecto() {
    this.enviando.set(true);
    this.errorMensaje.set('');

    const { error } = await this.supabase
      .from('prospectos_captacion')
      .insert([this.prospecto]);

    this.enviando.set(false);

    if (error) {
      this.errorMensaje.set('No pudimos registrar la postulación. Revisa los datos e intenta nuevamente.');
      console.error('Error Supabase:', error);
    } else {
      this.enviadoOk.set(true);
    }
  }

  nuevaPostulacion() {
    this.enviadoOk.set(false);
    this.prospecto = {
      nombre_jugador: '',
      rut_jugador: '',
      fecha_nacimiento: '',
      sede: 'Peñalolén',
      categoria: 'Sub-14',
      posicion: 'Volante',
      telefono_apoderado: '',
      correo_apoderado: ''
    };
  }
}
