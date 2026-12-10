import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RespuestaTutoriales } from '../models/tutoriales';
import { Environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class TutorialesService {

  private url = `${Environment.apiTutoriales}tutoriales`;

  constructor(private http: HttpClient) {}

  public obtenerTutoriales(): Observable<RespuestaTutoriales> {
    return this.http.get<RespuestaTutoriales>(this.url, {
      params: {
        query: 'Activo:true',
        sortby: 'FechaPublicacion',
        order: 'desc',
        limit: '100'
      }
    });
  }
}