import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BatchExpense {
  id: number;
  batch_id: number;
  expense_type: string;
  amount: number;
  note?: string;
  created_at?: string;
}


@Injectable({
  providedIn: 'root'
})
export class BatchExpenseService {
  
  private apiUrl = 'http://127.0.0.1:8000/api/batch-expenses';

  constructor(private http: HttpClient) {}

  getExpenses(): Observable<BatchExpense[]> {
    return this.http.get<BatchExpense[]>(this.apiUrl);
  }

  getExpense(id: number): Observable<BatchExpense> {
    return this.http.get<BatchExpense>(`${this.apiUrl}/${id}`);
  }

  saveExpense(expense: Partial<BatchExpense>): Observable<BatchExpense> {
    return this.http.post<BatchExpense>(this.apiUrl, expense);
  }

  updateExpense(id: number, expense: Partial<BatchExpense>): Observable<BatchExpense> {
    return this.http.patch<BatchExpense>(`${this.apiUrl}/${id}`, expense);
  }

  deleteExpense(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getBatches(): Observable<any[]> {
  return this.http.get<any[]>('http://127.0.0.1:8000/api/batches');
}
}