export interface Deporte{
    Id: number;
    NombreDeporte: string;
    Descripcion:string;
    Activo:boolean;
}

export interface RespuestaDeportes{
    ok: boolean;
    Mensaje: string;
    Data: Deporte[];
}

export interface Distribucion {
    Id: number;
    Divicion: string;
    Activo: boolean;
}

export interface RespuestaDistribuciones{
    ok:boolean;
    Mensaje: string;
    Data:Distribucion[];
}

export interface Divicion {
  etapa: string;
  cantidad_grupos: number | null;
}

export interface Premiacion {
  cantidad:number;
  descripcion:string;
}

export interface ImagenEntrada{
    UrlImagen:string;
    TipoImagen:string;
    Activo:boolean;
}

export interface PremiacionEntrada{
    CantidadPremiacion:number;
    Descripcion:string;
    Activo:boolean;
}

export interface TorneoEntrada{
    IdTipoDeporte:number;
    NombreTorneo:string;
    FechaInicio:string;
    FechaFin:string;
    Ubicacion:string;
    Objetivo:string;
    FechaFase:string;
    CantidadEquipo:number;
    IdTipoDistribucion:number;
    CantidadGrupos:number;
    Imagen:ImagenEntrada;
    Premiaciones:PremiacionEntrada[];
    Activo:boolean;
}

export interface RespuestaCreacionTorneo{
    ok:boolean;
    Mensaje:string;
    premiacion?:number[];
    torneo?:{
        Data:{
            Id:number;
        };
    };
}