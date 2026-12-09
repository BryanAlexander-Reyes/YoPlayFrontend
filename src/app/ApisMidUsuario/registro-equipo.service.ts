import { RequestManagerUsuario } from "./request-manager";
import { Observable } from "rxjs";
import {
    EquipoRegistro, 
    RespuestaRegistroEquipo
} from '../models/equipo_registro'
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})

export class RegistroEquipoService {
    constructor( private requestManager : RequestManagerUsuario){}

    public registrarEquipo(equipo: EquipoRegistro): Observable<RespuestaRegistroEquipo>{
        return this.requestManager.post<RespuestaRegistroEquipo>('api/equipo/registro', equipo)
    }
}