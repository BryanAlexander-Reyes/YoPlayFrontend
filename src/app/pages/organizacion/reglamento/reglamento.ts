import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute} from '@angular/router';

interface reglamento {
  regla: string;
}


@Component({
  selector: 'app-reglamento',
  imports: [FormsModule],
  templateUrl: './reglamento.html',
  styleUrl: './reglamento.css',
})
export class Reglamento  implements OnInit {

  idTorneo: number | null = null
  IdTipoDeporte: number | null = null
  mostrarErrores:boolean=false;
  aceptar:boolean=false;
  reglamentos: reglamento[] = [
    {
      regla: ''
    }
  ];
  
 

  mostrarvalidar=false;

  idioma: string = 'Español';

  reglamentoEstandar: string = 'FIFA';

  generarPdf: boolean = false;

 

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}  

  ngOnInit():void{
    const torneo = this.route.snapshot.queryParamMap.get('idTorneo');
    const deporte = this.route.snapshot.queryParamMap.get('idTipoDeporte');

    console.log('ID del torneo:', torneo);
    console.log('ID del deporte:', deporte);

    if(torneo===null || deporte===null){
      console.error('faltan los identificadores')
      return;
    }
    const idTorneo = Number(torneo);
    const idDeporte = Number(deporte);

   if(
    !Number.isInteger(idDeporte)||
    !Number.isInteger(idTorneo)||
    idTorneo <=0 ||
    idDeporte <= 0
   ){
    console.error('los identificadores no son validos');
   }
   this.IdTipoDeporte = idDeporte
   this.idTorneo = idTorneo

   console.log('id del torneo:',idTorneo)
   console.log('id del deporte:', idDeporte)
  }

  agregaregla(): void {
    this.reglamentos.push({
      regla: ''
    });
  }

  eliminaregla(index: number): void {
    if (this.reglamentos.length > 1) {
      this.reglamentos.splice(index, 1);
    }
  }

  crearReglamento(): void {

    this.mostrarErrores=true;

    if(!this.aceptar){
    this.ocultarerrores();
    return;
    }
    const reglamentoGuardado = {
      reglas: this.reglamentos,
      idioma: this.idioma,
      reglamentoEstandar: this.reglamentoEstandar,
      generarPdf: this.generarPdf,
    };
 
    localStorage.setItem(
      'reglamento',
      JSON.stringify(reglamentoGuardado)
    );
    console.log(JSON.stringify(reglamentoGuardado, null, 2));
    this.mostrarvalidar=true
    setTimeout(() => {

      this.router.navigate(['/torneos_activos'], {
      });

    }, 2000);
  }
  ocultarerrores():void{
    setTimeout(()=>{
      this.mostrarErrores=false;
    },5000);
  }
}