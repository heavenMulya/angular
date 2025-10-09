import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CapitalService {
  private apiUrl = 'http://localhost:8000/api/capital';

  constructor(private http: HttpClient) {}

  getCapital() {
    return this.http.get(this.apiUrl);
  }

  addCapital(amount: number) {
    return this.http.post(this.apiUrl, { amount });
  }

  updateCapital(id: number, amount: number) {
    return this.http.put(`${this.apiUrl}/${id}`, { amount });
  }

  deleteCapital(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
