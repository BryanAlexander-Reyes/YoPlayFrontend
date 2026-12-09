import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {TorneosService, Torneo} from "../../../services/auth-services-torneosCurso";
import {RegistroEquipos} from "../../organizacion/registro-equipos/registro-equipos";


@Component({
  selector: 'app-inscripcion-componente',
  imports: [CommonModule, RegistroEquipos],
  templateUrl: './inscripcion-componente.html',
  styleUrl: './inscripcion-componente.css',
})
export class InscripcionComponente implements OnInit{
  torneo: Torneo | undefined;
  id_torneo:number = 0;
  constructor(private torneosService: TorneosService,
    private route:ActivatedRoute
  ){}
  ngOnInit(): void {
    this.id_torneo = Number(
      this.route.snapshot.paramMap.get('id')
    );
    if(!Number.isInteger(this.id_torneo) || this.id_torneo <= 0 ){
      console.log('ID del toeneo no es valido')
      return;
    }
    this.torneo=this.torneosService.obtenerTorneoPorId(this.id_torneo);
    console.log('ID del torneo: ',this.id_torneo);
    console.log('el torneo encontrado es:', this.torneo)
  }
}
