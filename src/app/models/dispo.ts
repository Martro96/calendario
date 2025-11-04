export interface DispoFilter {
  dia: string;
  inicio: string;
  fin: string;
  tipo: 'profesor' | 'aula';
}

export interface DispoItem {
  id: number;
  nombre: string;                   
  dia: string;
  inicio: string;
  fin: string;
  estado: 'disponible' | 'ocupado'; 
  tipo: 'profesor' | 'aula';        
  aula?: string;                    
}
