export interface IntegranteRegistro {
  nombre:string;
  posicion:string;
  numero:string;
  correo?: string;
  telefono?: string;
}

export interface EquipoRegistro {
    id_torneo:number;
    id_usuario:number;
    nombre_equipo:string;
    categoria:string;
    region:string;
    integrantes: IntegranteRegistro[];
}

export interface EquipoRegistrado{
    id_torneo:number;
    id_usuario:number;
    id_equipo:number;
    nombre_equipo:string;
    categoria:string;
    region:string;
    cantidad_jugadores:number;
}

export interface RespuestaRegistroEquipo{
    ok:boolean;
    mensaje:string;
    equipo:EquipoRegistrado;
    integrantes:IntegranteRegistro[];
}