export interface Tutoriales {
    Id: number;
    NombreTutorial: string;
    LinkTutorial: string;
    FechaPublicacion: string;
    Descripcion: string;
    Activo: boolean;
    FechaCreacion: string;
    FechaModificacion: string;
}

export interface RespuestaTutoriales {
    succes: boolean;
    status: number;
    Messaje: string;
    Data?: Tutoriales[];
}