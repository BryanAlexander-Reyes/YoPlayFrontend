import { RequestManagerUsuario } from './request-manager';
import { Observable } from 'rxjs';
import { Injectable  } from '@angular/core';
import { RespuestaDeportes } from '../models/torneo-auth';
import { HttpClient } from '@angular/common/http';
import { RespuestaDistribuciones } from '../models/torneo-auth';
import { TorneoEntrada, RespuestaCreacionTorneo } from '../models/torneo-auth';
import {RespuestaTiposReglamento,ReglamentoEntrada,RespuestaCreacionReglamento} from '../models/torneo-auth';
@Injectable({
    providedIn:'root'
})

export class Torneo {

    constructor(private requestManager: RequestManagerUsuario){}
    
public crear(datos: TorneoEntrada): Observable<RespuestaCreacionTorneo> {
    return this.requestManager.post<RespuestaCreacionTorneo>('api/torneo', datos);
}

public buscar():Observable<RespuestaDeportes> {
    return this.requestManager.get<RespuestaDeportes>('api/tipo_deporte');
}

public buscarReglamentos(
    idDeporte: number
): Observable<RespuestaTiposReglamento> {

    return this.requestManager.get<RespuestaTiposReglamento>(
        `api/tipo_reglamento/${idDeporte}`
    );
}
public buscarDistribucion():Observable<RespuestaDistribuciones>{
    return this.requestManager.get<RespuestaDistribuciones>('api/tipo_distribucion');
}
public crearReglamento(
    datos: ReglamentoEntrada
): Observable<RespuestaCreacionReglamento> {

    return this.requestManager.post<RespuestaCreacionReglamento>(
        'api/reglamento',
        datos
    );
}
public descargarPDF(idTorneo: number): Observable<Blob> {
    return this.requestManager.getBlob(
        `api/torneos/${idTorneo}/pdf`
    );
}
}












