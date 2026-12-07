import { Injectable } from '@angular/core';
import { RequestManagerUsuario } from './request-manager';
import { Observable } from 'rxjs';
import { UsuarioAuth, UsuarioSesion } from '../models/usuario-auth';
import { UsuarioRegistro, UsuarioRegistroResponse } from '../models/usuario-registro';
import { CorreoRegistro, CorreoRegistroResponse } from '../models/usuario-registro';
import { CodigoVerificacion, CodigoVerificacionResponse } from '../models/usuario-registro';
import { cambiarContrasenaResponse, recuperarContrasena } from '../models/usuario-CambioContrasena';
import { cambiarContrasena } from '../models/usuario-CambioContrasena';
import { LoginGoogle } from '../models/login-google';


@Injectable({
    providedIn: 'root',
})
export class UsuarioService {
    constructor(private requestManager: RequestManagerUsuario){}


    public iniciarSesion(usuario: UsuarioAuth): Observable<UsuarioSesion> {
        return this.requestManager.post<UsuarioSesion>('api/login', usuario);
    }

    

    public registrarUsuario(usuario:UsuarioRegistro):Observable<UsuarioRegistroResponse>{
        return this.requestManager.post<UsuarioRegistroResponse>('api/creacion-usuario', usuario);
    }

    public verificarCorreo(correo: CorreoRegistro):Observable<CorreoRegistroResponse>{
        return this.requestManager.post<CorreoRegistroResponse>('api/enviarcorreoregistro',correo)
    }

    public enviarCodigoVerificacion(usuario: CodigoVerificacion):Observable<CodigoVerificacionResponse>{
        return this.requestManager.post<CodigoVerificacionResponse>('api/verificarcodigocorreo', usuario);
    }

    public recuperarContrasena(usuario: CorreoRegistro):Observable<recuperarContrasena>{
        return this.requestManager.post<recuperarContrasena>('api/recuperarcontrasena', usuario);
    }

    public cambiarContrasena(usuario: cambiarContrasena): Observable<cambiarContrasenaResponse> {
        return this.requestManager.put<cambiarContrasenaResponse>('api/cambiarcontrasena', usuario);
    }
    public iniciarSesionGoogle(usuario: LoginGoogle):  Observable<UsuarioSesion>{
        return this.requestManager.post<UsuarioSesion>('api/loginGoogle', usuario)
    }

    // traer los datos de documentos
    public obtenerDocumentos(): Observable<any> {
        return this.requestManager.getDocumentos<any>('v1/documentos');
    }
}