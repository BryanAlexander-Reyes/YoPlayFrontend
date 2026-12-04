import { Component, EventEmitter, Input, Output, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SpanAuth } from '../../models/span-auth';
import { UsuarioService } from '../../ApisMidUsuario/usuario.service';
import { CodigoVerificacion } from '../../models/usuario-registro';


@Component({
  selector: 'app-validador-componente',
  imports: [FormsModule],
  templateUrl: './validador-componente.html',
  styleUrl: './validador-componente.css',
})
export class ValidadorComponente {
  constructor(private usuarioService: UsuarioService,
    private detectorCambios : ChangeDetectorRef
  ) {}
  @Output() codigoConfirmado = new EventEmitter<void>();

  @Input() estado!: SpanAuth;
  @Input() correo: string = '';
  @Input() proposito: 'registro' | 'recuperacion' = 'registro';
  @Output() tokenVerificado = new EventEmitter<string>();

  codigo1 = '';
  codigo2 = '';
  codigo3 = '';
  codigo4 = '';
  codigo5 = '';
  codigo6 = '';

  // animacion
  estadoAnimacion: 'inicial' | 'verificando' | 'exitoso' | 'error' = 'inicial';
  // ================

  siguienteInput(event: Event, siguiente: HTMLInputElement): void {
    const inputActual = event.target as HTMLInputElement;

    if (inputActual.value.length === 1) {
      siguiente.focus();
    }
  }
  codigoValido(): boolean {
    const codigoIngresado =
      this.codigo1 + this.codigo2 + this.codigo3 + this.codigo4 + this.codigo5 + this.codigo6;

    return /^\d{6}$/.test(codigoIngresado);
  }

  confirmarCodigo(): void {
    if (!this.codigoValido() ||
      this.estadoAnimacion === 'verificando' || 
    this.estadoAnimacion === 'exitoso'
    ) {
      return;
    }
    this.estadoAnimacion = 'verificando';
    this.detectorCambios.markForCheck();
    const solicitud: CodigoVerificacion = {
      correo: this.correo,
      codigo:
        this.codigo1 + this.codigo2 + this.codigo3 + this.codigo4 + this.codigo5 + this.codigo6,
      proposito: this.proposito,
    };
    this.usuarioService.enviarCodigoVerificacion(solicitud).subscribe({
      next: (respuesta) => {
        console.log(respuesta.Mensaje);
        if (this.proposito === 'recuperacion') {
          if (!respuesta.token) {
            console.error('No se recibio el token de recuperacion');
            this.estadoAnimacion = 'error';
            this.detectorCambios.markForCheck();
            return;
          }
          this.estadoAnimacion = 'exitoso';
          this.detectorCambios.markForCheck();
          setTimeout(() => {
            this.tokenVerificado.emit(respuesta.token);
          }, 1500);
        } else {
          this.estadoAnimacion = 'exitoso';
          this.detectorCambios.markForCheck();
          setTimeout(() => {
            this.codigoConfirmado.emit();
          }, 1500);
          
        }
      },
      error: (error) => {
        console.error(error);
        this.estadoAnimacion = 'error';
        this.detectorCambios.markForCheck();
        
      },
    });
  }
}
