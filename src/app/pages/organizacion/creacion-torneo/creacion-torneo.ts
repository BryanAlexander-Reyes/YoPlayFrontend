import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SpanAuth } from '../../../models/span-auth';
import { SpanComponent } from '../../spancomponent/spancomponent';
import { SpanAuthService } from '../../../services/auth-span';
import { ValidadorComponente } from '../../validador-componente/validador-componente';
import { Torneo as TorneoService } from '../../../ApisMidUsuario/auth-services-torneo';
import { Deporte, TorneoEntrada } from '../../../models/torneo-auth';
import { Distribucion } from '../../../models/torneo-auth';
import { PremiacionEntrada } from '../../../models/torneo-auth';
import { ImagenEntrada } from '../../../models/torneo-auth';
import { SesionService } from '../../../services/sesion.service';

interface Divicion {
  etapa: string;
  cantidad_grupos: number | null;
}

export interface Premiacion {
  cantidad: number;
  descripcion: string;
}

@Component({
  selector: 'app-creacion-torneo',
  imports: [FormsModule],
  templateUrl: './creacion-torneo.html',
  styleUrl: './creacion-torneo.css',
})
export class CreacionTorneo implements OnInit {
  mostrarvalidador = false;
  spancomponten!: SpanAuth;

  constructor(
    private router: Router,
    private span: SpanAuthService,
    private torneoService: TorneoService,
    private sesionService: SesionService,
  ) {
    this.spancomponten = this.span.obtenerestadoCreaciontorneo();
  }

  ngOnInit(): void {
    this.torneoService.buscar().subscribe({
      next: (respuesta) => {
        this.deportesDisponibles = respuesta.Data;
        console.log('Deportes cargando:', this.deportesDisponibles);
      },
      error: (error) => {
        console.error('Error al consultar los deportes:', error);
      },
    });
    this.torneoService.buscarDistribucion().subscribe({
      next: (respuesta) => {
        this.distribucionesDisponibles = respuesta.Data;
        console.log('Distribuciones cargadas:', this.distribucionesDisponibles);
      },
      error: (error) => {
        console.error('Error al consultar las distribuciones:', error);
      },
    });
  }

  esDistribucionGrupos(): boolean {
    const distribucion = this.distribucionesDisponibles.find(
      (distribucion) => distribucion.Id === this.distribucionesSeleccionada,
    );
    console.log('ID seleccionado:', this.distribucionesSeleccionada);
    console.log('Distribución encontrada:', distribucion);
    console.log('Es grupos:', distribucion?.Divicion === 'grupos');

    return distribucion?.Divicion === 'grupos';
  }
  cambiarDisitribucion(): void {
    this.cantidadGrupos = null;
    console.log('usuario cmabio la distribucion');
  }

  validarCantidadGrupos(): boolean {
    if (!this.esDistribucionGrupos()) {
      return true;
    }
    if (this.cantidadGrupos === null) {
      return false;
    }
    return this.cantidadPermitidads.includes(this.cantidadGrupos);
  }
  validarCantidadEquipos(): boolean {
    if (this.contador <= 0) {
      return false;
    }
    if (!this.esDistribucionGrupos()) {
      return true;
    }
    if (this.cantidadGrupos === null) {
      return false;
    }
    return this.contador >= this.cantidadGrupos * 2;
  }

  validarCantidadPremio(cantidad: number | null): boolean {
    return cantidad !== null && Number.isInteger(cantidad) && cantidad > 0;
  }

  mostrarErrores: boolean = false;
  errornombre = '';
  errorLugar = '';
  errorPremiacion = '';
  errorDeporte = '';
  errorDivision = '';
  errorGrupos = '';
  errorFlayer = '';
  errorEquipos = '';
  errorObjetivo = '';
  errorFechaInicio = '';
  errorFechaFin = '';
  errorFechas = '';
  fechaminima = ';';

  nombre: string = '';
  contador: number = 0;
  lugar: string = '';
  objetivo: string = '';
  fechaInicio: string = '';
  fechaFin: string = '';
  flayer: string | null = null;

  Mensaje: string = '';
  mostrarMensaje: boolean = false;
  tipoImagen: string = '';
  creandoTorneo: boolean = false;
  idTorneoCreado: number | null = null;
  deportesDisponibles: Deporte[] = [];
  deporteSeleccionado: number | null = null;
  distribucionesDisponibles: Distribucion[] = [];
  distribucionesSeleccionada: number | null = null;
  cantidadGrupos: number | null = null;
  cantidadPermitidads: number[] = [4, 5, 6, 7, 8];

  opciondivision: string[] = ['grupos', 'todo contra todo', 'directa'];

  diviciones: Divicion[] = [
    {
      etapa: '',
      cantidad_grupos: null,
    },
  ];

  premiaciones: Premiacion[] = [
    {
      cantidad: 0,
      descripcion: '',
    },
    {
      cantidad: 0,
      descripcion: '',
    },
  ];

  sumarcontador(): void {
    this.contador++;
    console.log('Cantidad de equipos:', this.contador);
  }

  restarcontador(): void {
    if (this.contador > 0) {
      this.contador--;
      console.log('Cantidad de equipos:', this.contador);
    }
  }

  agregarpremio(): void {
    this.premiaciones.push({
      cantidad: 0,
      descripcion: '',
    });
  }

  quitarpremiacion(index: number): void {
    if (this.premiaciones.length > 1) {
      this.premiaciones.splice(index, 1);
    }
  }

  validargrupos(divicion: Divicion): boolean {
    if (divicion.etapa !== 'grupos') {
      return true;
    }

    const cantidad = divicion.cantidad_grupos;

    if (cantidad === null || cantidad < 2 || cantidad > 8 || cantidad % 2 !== 0) {
      return false;
    }

    return true;
  }

  seleccionarFlayer(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      this.flayer = null;
      this.tipoImagen = '';
      return;
    }
    const archivo = input.files[0];

    this.tipoImagen = archivo.type;

    const lector = new FileReader();

    lector.onload = () => {
      this.flayer = lector.result as string;
    };

    lector.readAsDataURL(archivo);
  }

  limpiarErrores(): void {
    this.errornombre = '';
    this.errorLugar = '';
    this.errorPremiacion = '';
    this.errorDeporte = '';
    this.errorDivision = '';
    this.errorGrupos = '';
    this.errorFlayer = '';
    this.errorEquipos = '';
    this.errorObjetivo = '';
    this.errorFechaInicio = '';
    this.errorFechaFin = '';
    this.errorFechas = '';
    this.fechaminima = '';
  }

  reglamento(): void {
    if (this.creandoTorneo || this.idTorneoCreado !== null) {
      return;
    }
    this.mostrarErrores = true;

    const usuario = this.sesionService.obtenerUsuario();

    if (!usuario || !Number.isInteger(usuario.id_usuario) || usuario.id_usuario <= 0) {
      alert('Debes iniciar sesión para crear un torneo');
      return;
    }

    this.mostrarErrores = true;

    setTimeout(() => {
      this.mostrarErrores = false;
    }, 5000);

    if (!this.nombre.trim()) return;

    if (!this.lugar.trim()) return;

    if (
      this.premiaciones.some(
        (p) => !this.validarCantidadPremio(p.cantidad) || !p.descripcion.trim(),
      )
    ) {
      this.errorPremiacion = 'Debe completar correctamente la premiaciones';
      return;
    }

    if (this.deporteSeleccionado === null) return;

    if (this.distribucionesSeleccionada === null) {
      this.errorDivision = 'Debe seleccionar una distribucion';
      return;
    }
    if (!this.validarCantidadGrupos()) {
      this.errorGrupos = 'Debe seleccionar entre 4 y 8 grupos';
      return;
    }
    if (!this.validarCantidadEquipos()) {
      this.errorEquipos = 'Debe registrar suficiente equipos';
      return;
    }

    if (!this.flayer) return;

    if (!this.objetivo.trim()) return;

    if (!this.fechaInicio || !this.fechaFin) return;

    if (this.fechaFin <= this.fechaInicio) return;

    const premiacionesMID: PremiacionEntrada[] = this.premiaciones.map((p) => ({
      CantidadPremiacion: p.cantidad ?? 0,
      Descripcion: p.descripcion.trim(),
      Activo: true,
    }));

    const imagenMID: ImagenEntrada = {
      UrlImagen: this.flayer,
      TipoImagen: this.tipoImagen,
      Activo: true,
    };

    const torneoMID: TorneoEntrada = {
      IdUsuario: usuario.id_usuario,
      IdTipoDeporte: this.deporteSeleccionado,
      NombreTorneo: this.nombre.trim(),
      FechaInicio: this.fechaInicio,
      FechaFin: this.fechaFin,
      Ubicacion: this.lugar.trim(),
      Objetivo: this.objetivo.trim(),
      FechaFase: '',
      CantidadEquipo: this.contador,
      IdTipoDistribucion: this.distribucionesSeleccionada,
      CantidadGrupos: this.cantidadGrupos ?? 0,
      Imagen: imagenMID,
      Premiaciones: premiacionesMID,
      Activo: true,
    };

    this.creandoTorneo = true;

    this.torneoService.crear(torneoMID).subscribe({
      next: (respuesta) => {
        const idTorneo = respuesta.torneo?.Data?.Id;

        if (!respuesta.ok) {
          if (idTorneo !== undefined) {
            this.idTorneoCreado = idTorneo;
          }

          this.creandoTorneo = false;
          console.error(respuesta.Mensaje);
          return;
        }

        if (idTorneo === undefined) {
          console.error('No se pudo obtener el ID del torneo');
          return;
        }

        this.idTorneoCreado = idTorneo;
        this.creandoTorneo = false;

        this.Mensaje = respuesta.Mensaje;
        this.mostrarMensaje = true;

        console.log('ID del torneo:', this.idTorneoCreado);
        console.log('Mensaje:', this.Mensaje);

        const torneosGuardados: TorneoEntrada[] = JSON.parse(
          localStorage.getItem('torneos') || '[]',
        );

        torneosGuardados.push(torneoMID);

        try {
          localStorage.setItem('torneos', JSON.stringify(torneosGuardados));

          console.log('Torneo creado:', torneoMID);
          console.log('Todos los torneos:', torneosGuardados);

          this.spancomponten = this.span.obtenerestadoCreaciontorneo();
          this.mostrarvalidador = true;
          setTimeout(() => {
            console.log('ID torneo enviado:', idTorneo);
            console.log('ID deporte enviado:', torneoMID.IdTipoDeporte);
            this.router.navigate(['/reglamento'], {
              queryParams: {
                idTorneo: idTorneo,
                idTipoDeporte: torneoMID.IdTipoDeporte,
              },
            });
          }, 2000);
        } catch (error) {
          console.error('Error al guardar el torneo:', error);
        }
      },
      error: (error) => {
        this.creandoTorneo = false;
        console.error('Error de petición:', error);
      },
    });
  }
}
