import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {UsuarioService} from '../../../ApisMidUsuario/usuario.service';
import { SesionService } from '../../../services/sesion.service';
import { EventEmitter, Output } from '@angular/core';
import { UsuarioAuth } from '../../../models/usuario-auth';
import { Environment } from '../../../../environments/environments';
import { LoginGoogle } from '../../../models/login-google';

declare const google: any;

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  
})
export class LoginComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    this.inicializacionGoogle();
  }

  private readonly googleClienteId = Environment.googleClientID;
  constructor(
    private router: Router,
    private authService: UsuarioService,
    private sesionService: SesionService, 
  ) {}
  @Output() irARegistro = new EventEmitter<void>();
  @Output() abrirRecuperarComponent = new EventEmitter<void>();
  // para el boton de google
  @ViewChild('botonGoogle')botonGoogle!: ElementRef<HTMLDivElement>;

  goToRegister(): void {
    this.irARegistro.emit();
  }

  abrirRecuperar(): void {
    this.abrirRecuperarComponent.emit();
  }
  email: string = '';
  password: string = '';
  @Output() mostrarSpan = new EventEmitter<void>();

  // contraseña y usuario para prueba
  login(): void {
    const usuario:UsuarioAuth = {
      correo: this.email,
      contrasena: this.password
    };
    this.authService.iniciarSesion(usuario).subscribe({
      next: (respuesta) => {
        this.sesionService.guardarUsuario(respuesta.id_usuario);

        this.mostrarSpan.emit();

        setTimeout(() => {
          this.router.navigate(['/home']);
        }, 1500);
      },
      error:(error)=>{
        alert(error.mensaje);
      }
    });
}

private inicializacionGoogle(): void{
  if (typeof google === 'undefined'){
    console.log("la biblioteca de google no se ha cargado correctamente");
    return;
  }
  google.accounts.id.initialize({
    client_id: this.googleClienteId,
    callback: (respuesta: any) =>{
      this.procesarTokenGoogle(respuesta.credential);
    }
  });
  google.accounts.id.renderButton(
    this.botonGoogle.nativeElement,
    {
      theme: 'outline',
      size:'large',
      shape:'pill',
      text:'signin_with',
      logo_alignment:'left'
    }
  );
}

private procesarTokenGoogle(token:string):void{
  if (!token){
    console.error("No fue posible obtener el token de Google");
    return;
  }
  const usuario: LoginGoogle ={
    token: token
  };
  this.authService.iniciarSesionGoogle(usuario).subscribe({
      next: (respuesta) => {
        this.sesionService.guardarUsuario(respuesta.id_usuario);

        this.mostrarSpan.emit();

        setTimeout(() => {
          this.router.navigate(['/home']);
        }, 1500);
      },
      error:(error)=>{
        alert(error.mensaje);
      }
    });
    return;
}
}
