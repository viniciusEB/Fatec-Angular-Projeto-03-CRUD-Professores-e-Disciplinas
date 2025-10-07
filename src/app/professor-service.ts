import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { professor } from './professor';

@Injectable({
  providedIn: 'root'
})
export class ProfessorService {
 
  apiUrl = 'http://localhost:3000/professors';

  constructor(private http: HttpClient) {}

  getAllProfessors(): Observable<professor[]>{
    return this.http.get<professor[]>(this.apiUrl);
  }
  
  save(professor:professor): Observable<professor>{
    return this.http.post<professor>(this.apiUrl, professor);
  }

  delete(professor: professor): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${professor.id}`);
  }

  update(professor: professor): Observable<professor>{
    return this.http.put<professor>(`${this.apiUrl}/${professor.id}`, professor);
  }
}
