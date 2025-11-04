import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DispoItem } from '../models/dispo';

@Injectable({
  providedIn: 'root',
})
export class DispoService {
  private apiUrl = 'assets/dispo.json';

  constructor(private http: HttpClient) {}

  getDispo(filter: any): Observable<DispoItem[]> {
    return this.http.get<DispoItem[]>(this.apiUrl);
  }
}
