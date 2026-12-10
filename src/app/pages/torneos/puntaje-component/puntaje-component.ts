import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  timer,
  Subscription,
  exhaustMap,
  catchError,
  EMPTY
} from 'rxjs';

import { TorneoService } from '../../../services/torneo.service';
import { Encuentro } from '../../../models/encuentro';
import { EquipoPosicion } from '../../../models/equipo-posicion';

@Component({
  selector: 'app-puntaje-component',
  imports: [CommonModule],
  templateUrl: './puntaje-component.html',
  styleUrl: './puntaje-component.css',
})
export class PuntajeComponent implements OnChanges, OnDestroy {

  @Input() visionPuntajes: boolean = false;
  @Input() idTorneo: number = 0;

  tablaPosiciones: EquipoPosicion[] = [];

  private suscripcion?: Subscription;

  constructor(
    private torneoService: TorneoService,
    private detectorCambios: ChangeDetectorRef
  ) {}

  ngOnChanges(cambios: SimpleChanges): void {

    if (cambios['idTorneo']) {

      this.tablaPosiciones = [];

      this.obtenerPuntajes();

    }
  }

  obtenerPuntajes(): void {

    this.suscripcion?.unsubscribe();

    if (this.idTorneo <= 0) {
      return;
    }

    this.suscripcion = timer(0, 5000).pipe(

      exhaustMap(() => {

        return this.torneoService
          .obtenerEncuentros(this.idTorneo)
          .pipe(

            catchError(error => {

              console.error(
                'No fue posible obtener los encuentros',
                error
              );

              return EMPTY;

            })

          );

      })

    ).subscribe(encuentros => {

      this.calcularPuntajes(encuentros);

      this.detectorCambios.markForCheck();

    });
  }

  calcularPuntajes(encuentros: Encuentro[]): void {

    const posiciones = new Map<number, EquipoPosicion>();

    for (const encuentro of encuentros) {

      if (encuentro.IdTorneo !== this.idTorneo) {
        continue;
      }

      if (!encuentro.Activo) {
        continue;
      }

      const equipo1 = this.obtenerEquipo(
        posiciones,
        encuentro.IdEquipo1
      );

      const equipo2 = this.obtenerEquipo(
        posiciones,
        encuentro.IdEquipo2
      );

      const resultado1 = this.convertirResultado(
        encuentro.ResultadoEquipo1
      );

      const resultado2 = this.convertirResultado(
        encuentro.ResultadoEquipo2
      );

      // Resultados pendientes o inválidos

      if (resultado1 === null || resultado2 === null) {
        continue;
      }

      if (!resultado1 && !resultado2) {
        continue;
      }

      // Partidos jugados

      equipo1.pj++;
      equipo2.pj++;

      // Empate

      if (resultado1 && resultado2) {

        equipo1.e++;
        equipo2.e++;

        equipo1.pts += 1;
        equipo2.pts += 1;

      }

      // Ganador equipo 1

      else if (resultado1 && !resultado2) {

        equipo1.g++;
        equipo2.d++;

        equipo1.pts += 3;

      }

      // Ganador equipo 2

      else if (!resultado1 && resultado2) {

        equipo1.d++;
        equipo2.g++;

        equipo2.pts += 3;

      }
    }

    this.tablaPosiciones = Array
      .from(posiciones.values())
      .sort((a, b) => b.pts - a.pts);

  }

  private obtenerEquipo(
    posiciones: Map<number, EquipoPosicion>,
    idEquipo: number
  ): EquipoPosicion {

    let equipo = posiciones.get(idEquipo);

    if (!equipo) {

      equipo = {

        Id: idEquipo,
        equipo: `Equipo ${idEquipo}`,
        pj: 0,
        g: 0,
        e: 0,
        d: 0,
        pts: 0

      };

      posiciones.set(idEquipo, equipo);

    }

    return equipo;

  }

  private convertirResultado(
    resultado: string | boolean
  ): boolean | null {

    if (resultado === true || resultado === 'true') {
      return true;
    }

    if (resultado === false || resultado === 'false') {
      return false;
    }

    return null;

  }

  ngOnDestroy(): void {

    this.suscripcion?.unsubscribe();

  }
}