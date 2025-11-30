import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CompetitionService {
  private apiUrl = 'api/competitions';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addCompetition(competition: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, competition);
  }

  updateCompetition(competition: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${competition.id}`, competition);
  }

  deleteCompetition(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
