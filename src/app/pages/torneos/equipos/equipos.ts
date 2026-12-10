
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface EncuentroVista {
  Id: number;
  equipo_1: string;
  equipo_2: string;
  fecha: string;
  hora: string;
  ResultadoEquipo1: string;
  ResultadoEquipo2: string;
}

@Component({
  selector: 'app-equipos',
  imports: [CommonModule],
  templateUrl: './equipos.html',
  styleUrl: './equipos.css',
})
export class EquiposComponent {
  @Input() esCreador: boolean = false;
  cardEncuentro: EncuentroVista[] = [
    {
      Id: 1,
      equipo_1: 'Atlanta',
      equipo_2: 'Saravena',
      fecha: '14/08/26',
      hora: '3:45 pm',
      ResultadoEquipo1: '',
      ResultadoEquipo2: ''
    },
    {
      Id: 2,
      equipo_1: 'Malaga',
      equipo_2: 'Salpicon',
      fecha: '15/08/26',
      hora: '4:00 pm',
      ResultadoEquipo1: '',
      ResultadoEquipo2: ''
    },
    {
      Id: 3,
      equipo_1: 'Casanare',
      equipo_2: 'Arauca',
      fecha: '16/08/26',
      hora: '2:30 pm',
      ResultadoEquipo1: '',
      ResultadoEquipo2: ''
    },
    {
      Id: 4,
      equipo_1: 'R.A',
      equipo_2: 'ComboAlphinito',
      fecha: '17/08/26',
      hora: '5:00 pm',
      ResultadoEquipo1: '',
      ResultadoEquipo2: ''
    }
  ];

  // Cantidad total de encuentros
  get totalEncuentros(): number {
    return this.cardEncuentro.length;
  }

  // Encuentros sin resultado
  get encuentrosPendientes(): number {
    return this.cardEncuentro.filter(
      encuentro => !encuentro.ResultadoEquipo1 ||
                   !encuentro.ResultadoEquipo2
    ).length;
  }

  // Encuentros con resultado seleccionado
  get encuentrosFinalizados(): number {
    return this.totalEncuentros - this.encuentrosPendientes;
  }

  // Seleccionar el resultado del encuentro
  seleccionarResultado(
    encuentro: EncuentroVista,
    resultado: 'equipo1' | 'equipo2' | 'empate'
  ): void {

    switch (resultado) {

      case 'equipo1':
        encuentro.ResultadoEquipo1 = 'Ganador';
        encuentro.ResultadoEquipo2 = 'Perdedor';
        break;

      case 'equipo2':
        encuentro.ResultadoEquipo1 = 'Perdedor';
        encuentro.ResultadoEquipo2 = 'Ganador';
        break;

      case 'empate':
        encuentro.ResultadoEquipo1 = 'Empate';
        encuentro.ResultadoEquipo2 = 'Empate';
        break;
    }

    console.log('Resultado del encuentro:', {
      Id: encuentro.Id,
      ResultadoEquipo1: encuentro.ResultadoEquipo1,
      ResultadoEquipo2: encuentro.ResultadoEquipo2
    });
  }
}
