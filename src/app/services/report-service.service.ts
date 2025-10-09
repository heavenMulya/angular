import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})


@Injectable({
  providedIn: 'root'
})
export class ReportServiceService {
  private apiUrl = 'http://127.0.0.1:8000/api/reports';

  constructor(private http: HttpClient) {}

  getGeneralReport(filter: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/general?filter=${filter}`);
  }
    getBatchwiseReport(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/batchwise`);
  }

  getSizewiseReport(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/sizewise`);
  }

}
