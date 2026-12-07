import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from '../usuario/login/login';
import { RegisterComponent } from '../usuario/register/register';
import {RestablecerComponent} from '../usuario/restablecer-component/restablecer-component';
import { ValidadorComponente } from '../validador-componente/validador-componente';
import { SpanComponent } from '../spancomponent/spancomponent';
import { SpanAuth } from '../../models/span-auth';

@Component({
  selector: 'app-auth-animation-component',
  imports: [CommonModule, FormsModule, LoginComponent, RegisterComponent, RestablecerComponent, ValidadorComponente, SpanComponent],
  templateUrl: './auth-animation-component.html',
  styleUrl: './auth-animation-component.css',
})
export class AuthAnimationComponent {
  mostrarRestablecer=false;
  mostrarValidador=false;
  mostrarCarga = false;
  esatadoCarga: SpanAuth | undefined;
  codigoVerificado =false;
  correoRegistro:string='';

  activarCarga(): void {
    this.mostrarCarga = true;
    
  }

  abrirModal(){
    this.mostrarRestablecer=true;
    
  };
  abrirModalValidacion(correo:string):void{
    this.correoRegistro = correo;
    this.mostrarValidador=true;
  }

  continuarRegistro():void{
    this.mostrarValidador=false;
    this.codigoVerificado=true;
  }
  cerrarRecuperar(){
      this.mostrarRestablecer=false;
    }

  registroActivo: boolean = false;

  mostrarRegistro(): void {
    this.registroActivo = true;
  }

  mostrarLogin(): void {
    this.registroActivo = false;
    this.codigoVerificado=false;
    this.correoRegistro='';
    this.mostrarValidador= false;
  }
  actualizarCarga(estado: SpanAuth):void{
    this.esatadoCarga=estado;
    this.mostrarCarga=true;
  }
  cerrarCarga():void{
    this.mostrarCarga=false;
    this.esatadoCarga=undefined;
  }
  @ViewChild(RegisterComponent)
  registerComponent!: RegisterComponent
}