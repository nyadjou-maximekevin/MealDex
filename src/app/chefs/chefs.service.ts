import { Injectable } from '@angular/core';
import { Chef } from '../core/models/chef.model';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ChefsService {
  private base = 'https://6a2a6fabb687a7d5cbc3b8bd.mockapi.io';

  constructor(private http: HttpClient) { }

  getChefs(): Observable<Chef[]> {
    return this.http.get<Chef[]>(`${this.base}/chefs`);
  }

  getChefById(id: string): Observable<Chef> {
    return this.http.get<Chef>(`${this.base}/chefs/${id}`);
  }

  getSpecialities(): Observable<string[]> {
    return of([
      'Cuisine française',
      'Pâtisserie',
      'Cuisine italienne',
      'Cuisine japonaise',
      'Cuisine végétarienne',
      'Boulangerie',
      'Cuisine du monde',
      'Autre'
    ]);
  }

  editChef(updatedChef: Chef): Observable<Chef> {
    return this.http.put<Chef>(`${this.base}/chefs/${updatedChef.id}`, updatedChef);
  }

  addChef(chef: Chef): Observable<Chef> {
    return this.http.post<Chef>(`${this.base}/chefs`, chef);
  }

  deleteChef(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/chefs/${id}`);
  }
}
