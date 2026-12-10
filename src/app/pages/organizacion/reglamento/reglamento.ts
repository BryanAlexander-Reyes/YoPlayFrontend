import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Torneo as TorneoService } from '../../../ApisMidUsuario/auth-services-torneo';
import { TipoReglamento, ReglamentoEntrada } from '../../../models/torneo-auth';
interface reglamento {
  regla: string;
}

@Component({
  selector: 'app-reglamento',
  imports: [FormsModule],
  templateUrl: './reglamento.html',
  styleUrl: './reglamento.css',
})
export class Reglamento implements OnInit {
  tiposReglamentoDisponibles: TipoReglamento[] = [];
  tipoReglamentoSeleccionado: number | null = null;
  creandoReglamento: boolean = false;
  idReglamentoCreado: number | null = null;
  errorReglamento: string = '';
  idTorneo: number | null = null;
  IdTipoDeporte: number | null = null;
  mostrarErrores: boolean = false;
  aceptar: boolean = false;
  reglamentos: reglamento[] = [
    {
      regla: '',
    },
  ];

  mostrarvalidar = false;

  idioma: string = 'Español';

  generarPdf: boolean = false;
  descargandoPdf: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private torneoService: TorneoService,
  ) {}

ngOnInit(): void {

    const torneo = this.route.snapshot.queryParamMap.get('idTorneo');
    const deporte = this.route.snapshot.queryParamMap.get('idTipoDeporte');

    if (torneo === null || deporte === null) {
        console.error('Faltan los identificadores');
        return;
    }

    const idTorneo = Number(torneo);
    const idDeporte = Number(deporte);

    if (
        !Number.isInteger(idTorneo) ||
        !Number.isInteger(idDeporte) ||
        idTorneo <= 0 ||
        idDeporte <= 0
    ) {
        console.error('Los identificadores no son válidos');
        return;
    }

    this.idTorneo = idTorneo;
    this.IdTipoDeporte = idDeporte;

    console.log('ID del torneo:', this.idTorneo);
    console.log('ID del deporte:', this.IdTipoDeporte);

    this.cargarTiposReglamento(idDeporte);
}
cargarTiposReglamento(idDeporte: number): void {

    this.torneoService.buscarReglamentos(idDeporte).subscribe({

        next: (respuesta) => {

            this.tiposReglamentoDisponibles = respuesta.Data ?? [];

            console.log(
                'Tipos de reglamento disponibles:',
                this.tiposReglamentoDisponibles
            );
        },

        error: (error) => {

            console.error(
                'Error al consultar los tipos de reglamento:',
                error
            );

            this.errorReglamento =
                'No se pudieron cargar los tipos de reglamento';
        }
    });
}
  agregaregla(): void {
    this.reglamentos.push({
      regla: '',
    });
  }

  eliminaregla(index: number): void {
    if (this.reglamentos.length > 1) {
      this.reglamentos.splice(index, 1);
    }
  }

  ocultarerrores(): void {
    setTimeout(() => {
        this.mostrarErrores = false;
    }, 5000);
}
crearReglamento(): void {

    if (
        this.creandoReglamento ||
        this.idReglamentoCreado !== null
    ) {
        return;
    }

    this.mostrarErrores = true;
    this.errorReglamento = '';


    if (
        this.idTorneo === null ||
        this.IdTipoDeporte === null
    ) {
        this.errorReglamento =
            'No se identificó el torneo o el deporte';
        return;
    }


    if (this.tipoReglamentoSeleccionado === null) {
        this.errorReglamento =
            'Debe seleccionar un tipo de reglamento';
        return;
    }


    if (
        this.reglamentos.length === 0 ||
        this.reglamentos.some(r => !r.regla.trim())
    ) {
        this.errorReglamento =
            'Debe completar todas las reglas';
        return;
    }


    if (!this.aceptar) {
        this.ocultarerrores();
        return;
    }


    const reglamentoMID: ReglamentoEntrada = {

        id_torneo: this.idTorneo,

        id_tipo_deporte: this.IdTipoDeporte,

        id_tipo_reglamento: this.tipoReglamentoSeleccionado,

        idioma: this.idioma,

        reglas: this.reglamentos.map(r => ({
            regla: r.regla.trim()
        }))
    };


    this.creandoReglamento = true;

    console.log('Reglamento enviado al MID:', reglamentoMID);

    this.torneoService.crearReglamento(reglamentoMID).subscribe({

        next: (respuesta) => {

            this.creandoReglamento = false;

            if (!respuesta.ok) {
                this.errorReglamento = respuesta.Mensaje;
                return;
            }

            if (
                respuesta.id_reglamento === undefined ||
                respuesta.id_reglamento <= 0
            ) {
                this.errorReglamento =
                    'No se pudo confirmar el ID del reglamento';
                return;
            }

            this.idReglamentoCreado = respuesta.id_reglamento;

            console.log('Reglamento creado:', respuesta);
            console.log('ID reglamento:', respuesta.id_reglamento);
            console.log('ID reglas:', respuesta.id_reglas);

            this.mostrarvalidar = true;

            setTimeout(() => {

                this.router.navigate(['/torneos_activos']);

            }, 2000);
        },

        error: (error) => {

            this.creandoReglamento = false;

            this.errorReglamento =
                error.mensaje ||
                'No se pudo crear el reglamento';

            console.error('Error al crear reglamento:', error);
        }
    });
}

descargarPDF(): void {

    if (
        this.idTorneo === null ||
        this.idReglamentoCreado === null ||
        this.descargandoPdf
    ) {
        return;
    }

    const idTorneo = this.idTorneo;

    this.descargandoPdf = true;
    this.errorReglamento = '';

    this.torneoService.descargarPDF(idTorneo).subscribe({

        next: (respuesta) => {

            const url = URL.createObjectURL(respuesta);

            const enlace = document.createElement('a');

            enlace.href = url;

            enlace.download = `reglamento-torneo-${idTorneo}.pdf`;

            document.body.appendChild(enlace);

            enlace.click();

            enlace.remove();

            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 1000);

            this.descargandoPdf = false;

            this.router.navigate(['/torneos_activos']);
        },

        error: (error) => {

            this.descargandoPdf = false;

            this.errorReglamento =
                'El reglamento fue creado, pero no se pudo descargar el PDF';

            console.error('Error al descargar el PDF:', error);
        }
    });
}

}