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
    IdUsuario: number;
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
export interface TipoReglamento {
    Id: number;
    TipoDeporte: Deporte;
    NombreTipo: string;
    Descripcion: string;
    Activo: boolean;
}

export interface RespuestaTiposReglamento {
    ok: boolean;
    Mensaje: string;
    Data: TipoReglamento[];
}

export interface ReglaEntrada {
    regla: string;
}

export interface ReglamentoEntrada {
    id_torneo: number;
    id_tipo_reglamento: number;
    id_tipo_deporte: number;
    idioma: string;
    reglas: ReglaEntrada[];
}

export interface RespuestaCreacionReglamento {
    ok: boolean;
    Mensaje: string;
    id_reglamento?: number;
    id_torneo?: number;
    id_reglas?: number;
    cantidad_reglas?: number;
}