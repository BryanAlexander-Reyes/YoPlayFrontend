import { Component, EventEmitter, Input, Output, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
HttpClient;
import { Environment } from '../../../../environments/environments';
import { UsuarioService } from '../../../ApisMidUsuario/usuario.service';
import { CorreoRegistro, UsuarioRegistro } from '../../../models/usuario-registro';
import { SpanAuth } from '../../../models/span-auth';
import { SpanAuthService } from '../../../services/auth-span';
import { Router } from '@angular/router';


interface TipoDocumento {
  Id: number;
  TipoDocumento: string;
}
@Component({
  selector: 'app-register',
  imports: [NgIf, FormsModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent implements OnInit {
  private readonly Document_URL = `${Environment.base}/v1/documento`;
  ngOnInit(): void {
    this.fechaMaxima = this.obtenerFechaActual();
    this.http.get<TipoDocumento[]>(this.Document_URL).subscribe({
      next: (respuesta) => {
        this.tipoDocumento = (respuesta as any).Data;
        console.log('tipos de documentos:', this.tipoDocumento);
      },
      error: (error) => {
        console.error('Error al consultar los tipos de documentos: ', error);
      },
    });
  }

  registerForm: FormGroup;
  errorCorreo: string = '';
  fechaMaxima: string = '';
  registrando: boolean = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private usuarioService: UsuarioService,
    private detectorCambios: ChangeDetectorRef,
    private span: SpanAuthService,
    private router: Router,
  ) {
    this.registerForm = this.fb.group({
      // formulario1
      email: ['', [Validators.required, Validators.email,
      Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
      ]
      ],
      password: [
        '', [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(/[A-Z]/),
          Validators.pattern(/[a-z]/),
          Validators.pattern(/[0-9]/),
          Validators.pattern(/[^a-zA-Z0-9\s]/),
        ]],
      confirmPassword: ['', Validators.required],

      // formulario2
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      tipoDocumento: ['', Validators.required],
      identificacion: ['', Validators.required],
      telefono: ['', Validators.required],
      fechaNacimiento: ['', Validators.required],
      terminos: [false, Validators.requiredTrue],
    });
  }
  // validador para correo electronico
  get correoValido(): boolean {
    return this.registerForm.get('email')?.valid ?? false;
  }

  get correoInvalido(): boolean {
    const control = this.registerForm.get('email');

    return !!control && control.dirty && control.invalid;
  }
  // validar para el check de la contraseña
  get contrasena(): string {
    return this.registerForm.get('password')?.value || '';
  }
  get cumpleLogintud(): boolean {
    return this.contrasena.length >= 8;
  }
  get cumpleMayuscula(): boolean {
    return /[A-Z]/.test(this.contrasena);
  }
  get cumpleMinuscula(): boolean {
    return /[a-z]/.test(this.contrasena);
  }
  get cumpleNumero(): boolean {
    return /[0-9]/.test(this.contrasena);
  }
  get cumpleSimbolo(): boolean {
    return /[^a-zA-Z0-9\s]/.test(this.contrasena);
  }
  // confirmacion de contraseña
  get confirmarContrasena(): string {
    return this.registerForm.get('confirmPassword')?.value || '';
  }
  get contrasenasCoinciden(): boolean {
    return this.confirmarContrasena !== '' && this.contrasena === this.confirmarContrasena;
  }
  // para validar el nombre
  get nombreValido(): boolean {
    return this.registerForm.get('nombre')?.valid ?? false;
  }
  get nombreInvalido(): boolean {
    const control = this.registerForm.get('nombre');
    return !!control && control.touched && control.invalid;
  }
  // validar el apellido
  get apellidoValido(): boolean {
    return this.registerForm.get('apellido')?.valid ?? false;
  }
  get apellidoInvalido(): boolean {
    const control = this.registerForm.get('apellido');
    return !!control && control.touched && control.invalid;
  }

  // para el boton de siguiente y registro
  get puedeContinuar(): boolean {
    return (
      this.correoValido && (this.registerForm.get('password')?.valid ?? false) && this.contrasenasCoinciden
    );
  }
  get puedeRegistrar(): boolean {
    return (
      this.registerForm.valid &&
      this.contrasenasCoinciden &&
      this.codigoVerificado &&
      !this.registrando
    )
  }

  tipoDocumento: TipoDocumento[] = [];

  @Output() irALogin = new EventEmitter<void>();
  @Output() irValidadorComponent = new EventEmitter<string>();
  @Output() iractualizarComponent = new EventEmitter<SpanAuth>();
  @Output() cerrarComponent = new EventEmitter<void>();

  mostrarSegundoFormulario = false;
  @Input() codigoVerificado = false;

  siguiente() {
    this.errorCorreo = '';
    const controles = this.registerForm.controls;

    const camposPrimerPaso = ['email', 'password', 'confirmPassword'];

    camposPrimerPaso.forEach((campo) => {
      const control = controles[campo];
      if (control) {
        control.markAsTouched();
      } else {
        console.error(`No existe el control: ${campo}`);
      }
    });

    if (
      controles['email'].invalid ||
      controles['password'].invalid ||
      controles['confirmPassword'].invalid
    ) {
      return;
    }
    if (controles['password'].value !== controles['confirmPassword'].value) {
      controles['confirmPassword'].setErrors({
        noCoincide: true,
      });
      return;
    }

    const solicitud: CorreoRegistro = {
      correo: controles['email'].value,
    };
    this.iractualizarComponent.emit(this.span.obtenerEstadoVerificarCorreo());

    this.usuarioService.verificarCorreo(solicitud).subscribe({
      next: (respuesta) => {
        console.log(respuesta.Mensaje);
        this.iractualizarComponent.emit(this.span.obtenerEstadoCorreoVerificado());
        setTimeout(() => {
          console.log('tiempocompletado');
          this.cerrarComponent.emit();
          this.irValidadorComponent.emit(solicitud.correo);

        }, 1500);
      },
      error: (error) => {
        console.log('Error recibido:', error);

        if (error.codigo === 'CorreoExistente') {
          this.errorCorreo = error.mensaje;
        }

        this.iractualizarComponent.emit(
          this.span.obtenerEstadoError()
        );

        this.detectorCambios.markForCheck();

        setTimeout(() => {
          this.cerrarComponent.emit();
          this.detectorCambios.markForCheck();
        }, 1500);
      },
    });
  }
  mostrarPrimerFormulario() {
    this.mostrarSegundoFormulario = false;
  }
  registrar() {
    if (this.registrando) {
      return;
    }
    if (this.registerForm.invalid || !this.contrasenasCoinciden) {
      this.registerForm.markAllAsTouched();
      return;
    }
    if (!this.codigoVerificado) {
      return;
    }
    this.registrando = true;

    const solicitud: UsuarioRegistro = {
      Nombre: this.registerForm.value.nombre,
      apellido: this.registerForm.value.apellido,
      email: this.registerForm.value.email,
      contrasena: this.registerForm.value.password,
      tipo_documento: { id: Number(this.registerForm.value.tipoDocumento) },
      numero_documento: this.registerForm.value.identificacion,
      fecha_nacimiento: this.registerForm.value.fechaNacimiento,
      telefono: this.registerForm.value.telefono,
      terminos: this.registerForm.value.terminos,
    };

    if (this.registerForm.invalid) {
      console.log('El formulario tiene errores');
      this.registerForm.markAllAsTouched();
      return;
    }
    if (!this.codigoVerificado) {
      console.log('El código no ha sido verificado, no se puede registrar el usuario');
    } else {
      this.iractualizarComponent.emit(this.span.obtenerRegistroUsuario())
      this.usuarioService.registrarUsuario(solicitud).subscribe({
        next: (respuesta) => {
          console.log('Usuario Registrado:', respuesta);

          this.iractualizarComponent.emit(this.span.obtenerEstadoRegistroVerificado());
          setTimeout(() => {
            this.registrando = false;
            this.registerForm.reset({
              terminos: false
            });
            this.errorCorreo = '';
            this.cerrarComponent.emit();
            this.irALogin.emit();
          }, 1500);
        },
        error: (error) => {
          const datos = this.registerForm.value;
          console.log('Todos los datos del registro:');
          console.log(datos);
          console.error(error);
          this.iractualizarComponent.emit(
            this.span.obtenerEstadoError()
          );
          this.detectorCambios.markForCheck();
          setTimeout(() => {
            this.cerrarComponent.emit();
            this.registrando = false;
            this.detectorCambios.markForCheck();
          }, 1500)
        },
      });
    }
    console.log(solicitud.tipo_documento);
  }
  // login
  volverALogin() {
    this.irALogin.emit();
  }
  // ir a tyc
  irATerminosYCondiciones(): void {
    this.router.navigate(['/tyc']);
  }
  obtenerFechaActual(): string {
    const fecha = new Date();
    const anio = fecha.getFullYear();
    const mes = fecha.getMonth() + 1;
    const dia = fecha.getDate();

    console.log(anio, mes, dia)


    return `${anio}-${mes}-${dia}`;
  }
}
