import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { MidTorneoDetalle, MidTorneosService } from '../../../services/mid-torneos.service';

import { EquiposComponent } from '../equipos/equipos';
import { Fixture } from '../fixture/fixture';

import { catchError, finalize, map, of, switchMap } from 'rxjs';

import { EquiposService } from '../../../services/auth-service-equipos';
import { SesionService } from '../../../services/sesion.service';

@Component({
  selector: 'app-inf-torneos-component',
  imports: [CommonModule, EquiposComponent, Fixture],
  templateUrl: './inf-torneos-component.html',
  styleUrl: './inf-torneos-component.css',
})
export class InfTorneosComponent implements OnInit {
  torneo: MidTorneoDetalle | undefined;

  cargando = true;
  error = false;

  idTorneo: number | null = null;

  esCreador: boolean = false;

  tablaEquipos: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private readonly midTorneosService: MidTorneosService,
    private readonly ngZone: NgZone,
    private readonly changeDetector: ChangeDetectorRef,
    private equiposService: EquiposService,
    private sesionService: SesionService,
  ) {
    this.tablaEquipos = this.equiposService.obtenerEquipos();
  }

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => Number(params.get('id'))),

        switchMap((id) => this.cargarTorneo(id)),
      )
      .subscribe((torneo) => {
        this.ngZone.run(() => {
          this.torneo = torneo;

          this.validarCreador();

          this.changeDetector.detectChanges();
        });
      });
  }

  private cargarTorneo(id: number) {
    this.idTorneo = id;
    this.cargando = true;
    this.error = false;

    // Restablecer permisos al cambiar de torneo
    this.esCreador = false;
    this.torneo = undefined;

    if (!Number.isInteger(id) || id <= 0) {
      this.error = true;
      this.cargando = false;

      return of(undefined);
    }

    return this.midTorneosService.obtenerTorneoPorId(id).pipe(
      catchError(() => {
        this.error = true;

        return of(undefined);
      }),

      finalize(() => {
        this.cargando = false;

        this.changeDetector.detectChanges();
      }),
    );
  }

  private validarCreador(): void {
    this.esCreador = false;

    const usuario = this.sesionService.obtenerUsuario();

    if (!usuario || !this.torneo) {
      return;
    }

    const idUsuario = Number(usuario.id_usuario);

    // Temporal: reemplazar por el ID del creador del MID
    const idCreador = 1;

    this.esCreador = Number.isInteger(idUsuario) && idUsuario > 0 && idUsuario === idCreador;
  }
}
