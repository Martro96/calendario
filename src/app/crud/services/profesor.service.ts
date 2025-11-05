import { Injectable } from '@angular/core'; // decorador que indica que esta clase puede inyectarse como servicio
import { HttpClient } from '@angular/common/http'; // cliente HTTP de Angular
import { Profesor } from '../../models/profesor'; // modelo con la estructura de un profesor
import { Observable, of } from 'rxjs'; // Observable = flujo de datos, of() = crea un Observable inmediato
import { tap } from 'rxjs/operators'; // tap = operador que ejecuta una acción secundaria dentro del flujo (sin modificarlo)

// el decorador @Injectable indica que esta clase puede ser inyectada en otros componentes o servicios
@Injectable({
  providedIn: 'root', // la hace accesible en toda la app sin necesidad de declararla en providers
})
export class ProfesorService {
  // 🔹 ruta al mock local (JSON con los datos base)
  private apiUrl = 'assets/profesores.json';

  // 🔹 array en memoria donde guardaremos los datos cargados o añadidos en tiempo real
  private profesores: Profesor[] = [];

  // 🔹 inyección de dependencias: pedimos una instancia de HttpClient para hacer peticiones HTTP
  constructor(private http: HttpClient) {}

  // =============================================================
  // 🔸 GET ALL → carga todos los profesores
  // =============================================================
  getAll(): Observable<Profesor[]> {
    // si ya tenemos datos en memoria, devolvemos un Observable con esos datos usando 'of'
    if (this.profesores.length > 0) {
      return of(this.profesores);
    }

    // si el array está vacío, hacemos la llamada al JSON mock (solo lectura)
    return this.http.get<Profesor[]>(this.apiUrl).pipe(
      // 'pipe' encadena operadores RxJS
      tap((data) => (this.profesores = data)) // 'tap' ejecuta una acción lateral (guardar los datos en memoria)
    );
  }

  // =============================================================
  // 🔸 GET BY ID → busca un profesor concreto
  // =============================================================
  getById(id: number): Observable<Profesor | undefined> {
    // usamos 'find' para buscar el profesor con ese id dentro del array
    // devolvemos un Observable con el resultado
    const found = this.profesores.find((p) => p.id === id);
    return of(found); // el |undefined sirve para manejar el caso en que no se encuentre
  }

  // =============================================================
  // 🔸 CREATE → añade un nuevo profesor (solo en memoria)
  // =============================================================
  create(prof: Profesor): Observable<Profesor> {
    // 🔹 Creamos un nuevo array con solo los ids de los profesores actuales
    //    - .map() recorre el array this.profesores y devuelve un nuevo array con el resultado de la función que le pasamos.
    //    - Aquí, extraemos solo el id de cada profesor.
    //    - Luego usamos .filter() para eliminar los posibles undefined (por seguridad, aunque en nuestro mock siempre vienen definidos).
    //    - La sintaxis (id): id is number => id !== undefined es un "type predicate":
    //      le dice a TypeScript que después del filtro, todos los valores son números, no undefined.
    const ids = this.profesores
      .map((p) => p.id)
      .filter((id): id is number => id !== undefined);

    // 🔹 Calculamos el id más alto del array actual
    //    - Si el array tiene elementos, usamos Math.max(...ids) para obtener el mayor id.
    //    - El operador spread (...) "desempaqueta" el array en argumentos separados para Math.max().
    //    - Si el array está vacío (no hay profesores todavía), usamos 0 como valor por defecto.
    const maxId = ids.length > 0 ? Math.max(...ids) : 0;

    // 🔹 Definimos el nuevo id sumando 1 al máximo existente
    //    - Así nos aseguramos de que el nuevo id sea único y consecutivo.
    //    - Ejemplo: si los ids actuales son [1, 2, 3], el nuevo será 4.
    const newId = maxId + 1;

    // spread operator (...) copia las propiedades del objeto y añade la nueva propiedad id
    const newProf = { ...prof, id: newId };

    // añadimos al array en memoria
    this.profesores.push(newProf);

    // devolvemos el nuevo profesor como Observable inmediato
    return of(newProf);
  }

  // =============================================================
  // 🔸 UPDATE → modifica un profesor existente (solo en memoria)
  // =============================================================
  update(
    id: number,
    updated: Partial<Profesor>
  ): Observable<Profesor | undefined> {
    // Partial<Profesor> significa que el objeto puede tener algunas (no todas) las propiedades del modelo
    const index = this.profesores.findIndex((p) => p.id === id);

    if (index >= 0) {
      // merge: copiamos el profesor existente y aplicamos los cambios del objeto 'updated'
      this.profesores[index] = { ...this.profesores[index], ...updated };
      return of(this.profesores[index]);
    }

    // si no se encuentra, devolvemos undefined dentro de un Observable
    return of(undefined);
  }

  // =============================================================
  // 🔸 DELETE → elimina un profesor por id (solo en memoria)
  // =============================================================
  delete(id: number): Observable<boolean> {
    // guardamos la longitud antes de borrar
    const lenBefore = this.profesores.length;

    // filtramos todos menos el que tenga ese id
    this.profesores = this.profesores.filter((p) => p.id !== id);

    // si la longitud cambió, se eliminó algo
    const deleted = this.profesores.length < lenBefore;

    return of(deleted);
  }
}
