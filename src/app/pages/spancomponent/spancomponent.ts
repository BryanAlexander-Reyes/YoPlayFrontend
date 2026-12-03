import { Component, input, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpanAuthService } from '../../services/auth-span';
import { SpanAuth } from '../../models/span-auth';


@Component({
  selector: 'app-span-content',
  standalone: true,
  imports: [CommonModule],
  templateUrl:'./spancomponent.html' ,
  styleUrls: ['./spancomponent.css']
})
export class SpanComponent  implements OnInit{
   
  @Input() estado: SpanAuth | undefined;
  
  constructor (private span:SpanAuthService){}

  ngOnInit():void{
    if (!this.estado) {
      this.contenido();
    }
  }

  contenido():void{
    this.estado=this.span.obtenerEstadoLoading();
  }

}