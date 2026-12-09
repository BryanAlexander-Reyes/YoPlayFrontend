import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SesionService } from '../../../services/sesion.service';
import { RegistroEquipoService } from '../../../ApisMidUsuario/registro-equipo.service';
import { EquipoRegistro } from '../../../models/equipo_registro';

interface Miembro {
  nombre: string;
  posicion: string;
  numero: string;
  correo?: string;
  telefono?: string;
}

interface Datos {
  nombreequipo: string;
  categoria: string;
  region: string;
  nombreCapitan: string;
  telefonoCapitan: string;
  correoCapitan: string;
  numeroCapitan: string;
}

@Component({
  selector: 'app-registro-equipos',
  imports: [FormsModule],
  templateUrl: './registro-equipos.html',
  styleUrl: './registro-equipos.css',
})
export class RegistroEquipos {
  @Input() id_torneo: number = 0;

  constructor(
    private router: Router,
    private sesionService: SesionService,
    private registroEquipoService: RegistroEquipoService,
  ) { }

  mostrarvalidar = false;
  mostrarErrores: boolean = false;
  aceptaTerminos: boolean = false;
  registrando: boolean = false;
  mostrarErrorRegistro: boolean = false;
  mensajeErrorRegistro: string = '';

  dato: Datos[] = [
    {
      nombreequipo: '',
      categoria: '',
      region: '',
      nombreCapitan: '',
      telefonoCapitan: '',
      correoCapitan: '',
      numeroCapitan: '',
    },
  ];

  miembros: Miembro[] = [
    {
      nombre: '',
      posicion: '',
      numero: '',
      correo: '',
      telefono: '',
    },
    {
      nombre: '',
      posicion: '',
      numero: '',
      correo: '',
      telefono: '',
    },
    {
      nombre: '',
      posicion: '',
      numero: '',
      correo: '',
      telefono: '',
    },
  ];

  agregarMiembro(): void {
    this.miembros.push({
      nombre: '',
      posicion: '',
      numero: '',
      correo: '',
      telefono: '',
    });
  }

  quitarMiembros(index: number): void {
    if (this.miembros.length > 1) {
      this.miembros.splice(index, 1);
    }
  }

  registrarEquipo(): void {
    if (this.registrando) {
      return;
    }

    // verificacion de usuario
    const usuario = this.sesionService.obtenerUsuario();
    if (!usuario || !Number.isInteger(usuario.id_usuario) || usuario.id_usuario <= 0) {
      console.error(' No existe una sesion valida');
      return;
    }
    const id_usuario = usuario.id_usuario;
    if (!Number.isInteger(this.id_torneo) || this.id_torneo <= 0) {
      console.error(' ID del torneo no es valido');
      return;
    }

    console.log('Id del usuario: ', id_usuario);
    console.log('ID del torneo:', this.id_torneo);
    // ===================================================
    this.mostrarErrores = true;

    const datos = this.dato[0];

    const datosEquipoValidos =
      datos.nombreequipo.trim() !== '' &&
      datos.categoria.trim() !== '' &&
      datos.region.trim() !== '' &&
      datos.nombreCapitan.trim() !== '' &&
      /^\d+$/.test(datos.telefonoCapitan.trim()) &&
      /^[^\s@/]+@[^\s@]+\.[^\s@]+$/.test(datos.correoCapitan.trim()) &&
      /^\^d{1,3}$/.test(datos.numeroCapitan.trim()) &&
      /^\d{1,3}$/.test(datos.numeroCapitan.trim());

    const miembrosValidos =
      this.miembros.length > 0 &&
      this.miembros.every(
        (miembro) =>
          miembro.nombre.trim() !== '' &&
          miembro.posicion.trim() !== '' &&
          /^\d{1,3}$/.test(miembro.numero.trim()),
      );
    const existeOtroCapitan = this.miembros.some(
      (miembro) =>
        miembro.posicion
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') == 'capitan'
    )

    if (!datosEquipoValidos) {
      this.ocultarErrores();
      return;
    }

    if (!miembrosValidos) {
      this.ocultarErrores();
      return;
    }
    if (existeOtroCapitan){
      this.abrirErrorRegistro(
        'El equipo únicamente puede tener un Capitán.'
      );
      return;
    }

    if (!this.aceptaTerminos) {
      this.ocultarErrores();
      return;
    }

    const equipo: EquipoRegistro = {
      id_torneo: this.id_torneo,
      id_usuario: id_usuario,
      nombre_equipo: datos.nombreequipo,
      categoria: datos.categoria,
      region: datos.region,
      integrantes: [{
        nombre:datos.nombreCapitan.trim(),
        posicion: 'Capitán',
        numero: datos.numeroCapitan.trim(),
        correo: datos.correoCapitan.trim(),
        telefono: datos.telefonoCapitan.trim(),
      },
      ...this.miembros.map((miembro) => ({
        nombre: miembro.nombre,
        posicion: miembro.posicion,
        numero: miembro.numero,
        correo: miembro.correo?.trim() || undefined,
        telefono: miembro.telefono?.trim() || undefined,
      })),
    ],
    };
    this.registrando = true;
    this.registroEquipoService.registrarEquipo(equipo).subscribe({
      next: (respuesta) => {
        if (!respuesta.ok) {
          this.abrirErrorRegistro(respuesta.mensaje || 'No fue posible registrar el equipo.');
          return;
        }

        console.log(respuesta.mensaje);
        this.mostrarvalidar = true;

        setTimeout(() => {
          this.router.navigate(['/torneos_activos']);
        }, 2000);
      },

      error: (error) => {
        console.error(error);

        if (error.codigo === 'ErrorRollback' || error.status === 0 || error.status >= 500) {
          this.abrirErrorRegistro(
            'No fue posible confirmar el registro. Verifica si el equipo fue creado antes de intentarlo nuevamente.',
          );
          return;
        }

        this.abrirErrorRegistro(error.mensaje || 'No fue posible registrar el equipo.');
      },
    });
  }
  ocultarErrores(): void {
    setTimeout(() => {
      this.mostrarErrores = false;
    }, 5000);
  }
  abrirErrorRegistro(mensaje: string): void {
    this.mensajeErrorRegistro = mensaje;
    this.mostrarErrorRegistro = true;
    this.mostrarvalidar = false;
    this.registrando = false;
  }
  cerrarErrorRegistro(): void {
    this.mostrarErrorRegistro = false;
    this.mensajeErrorRegistro = '';
  }
}
