export interface Profesor {
  id?: number;
  nombre: string;
  dia: string;
  inicio: string;
  fin: string;
  estado: 'disponible' | 'ocupado'; 
  asignatura?: string;
  aula?: number;
  departamento?:string;
  email?:string;
}
