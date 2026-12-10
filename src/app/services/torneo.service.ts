import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Encuentro } from '../models/encuentro';

@Injectable({
  providedIn: 'root'
})
export class TorneoService {

  constructor() {}

  private encuentros: Encuentro[] = [

    {
      Id: 1,
      Fecha: '2026-12-10',
      IdTorneo: 1,
      IdTipoDistribucion: 1,
      FaseTorneo: 'Inicial',
      IdEquipo1: 1,
      ResultadoEquipo1: 'true',
      IdEquipo2: 2,
      ResultadoEquipo2: 'false',
      Activo: true,
      FechaCreacion: '2026-12-10',
      FechaModificacion: '2026-12-10'
    },

    {
      Id: 2,
      Fecha: '2026-12-10',
      IdTorneo: 1,
      IdTipoDistribucion: 1,
      FaseTorneo: 'Inicial',
      IdEquipo1: 3,
      ResultadoEquipo1: 'true',
      IdEquipo2: 4,
      ResultadoEquipo2: 'true',
      Activo: true,
      FechaCreacion: '2026-12-10',
      FechaModificacion: '2026-12-10'
    },

    {
      Id: 3,
      Fecha: '2026-12-10',
      IdTorneo: 1,
      IdTipoDistribucion: 1,
      FaseTorneo: 'Inicial',
      IdEquipo1: 1,
      ResultadoEquipo1: 'false',
      IdEquipo2: 3,
      ResultadoEquipo2: 'true',
      Activo: true,
      FechaCreacion: '2026-12-10',
      FechaModificacion: '2026-12-10'
    }

  ];

  obtenerEncuentros(idTorneo: number): Observable<Encuentro[]> {

    const encuentrosTorneo = this.encuentros.filter(
      encuentro => encuentro.IdTorneo === idTorneo
    );

    return of(encuentrosTorneo);

  }
}