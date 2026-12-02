import { RequestManagerUsuario } from './request-manager';
import { Observable } from 'rxjs';
import { Injectable  } from '@angular/core';
import { RespuestaDeportes } from '../models/torneo-auth';
import { HttpClient } from '@angular/common/http';
import { RespuestaDistribuciones } from '../models/torneo-auth';
import { TorneoEntrada, RespuestaCreacionTorneo } from '../models/torneo-auth';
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

    buscarReglamentos(idDeporte: number) {
  return this.requestManager.get(
    `http://localhost:8082/v1/tipo_reglamento?query=TipoDeporte__Id:${idDeporte}`
  );
}

public buscarDistribucion():Observable<RespuestaDistribuciones>{
    return this.requestManager.get<RespuestaDistribuciones>('api/tipo_distribucion');
}
}












