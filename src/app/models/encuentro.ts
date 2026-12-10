export interface Encuentro {

  Id: number;
  Fecha: string;
  IdTorneo: number;
  IdTipoDistribucion: number;
  FaseTorneo: string;
  IdEquipo1: number;
  ResultadoEquipo1: string;
  IdEquipo2: number;
  ResultadoEquipo2: string;
  Activo: boolean;
  FechaCreacion: string;
  FechaModificacion: string;

}