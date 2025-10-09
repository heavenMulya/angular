import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Sale {
  id: number;
  batch_id: number;
  size: string;
  quantity: number;
  sales_price: number;
  customer_id: number;
  sold_at?: string;
}
export interface Sale {
  id: number;
  batch_id: number;
  size: string;
  quantity: number;
  sales_price: number;
  customer_id: number;
  sold_at?: string;

  // Add these to match Laravel's eager-loaded relationships
  batch?: {
    id: number;
    batch_code: string;
  };

  customer?: {
    id: number;
    name: string;
    phone_number: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private apiUrl = 'http://127.0.0.1:8000/api/sales';
  private url ='/sales/{id}/mark-as-paid'

  constructor(private http: HttpClient) {}

  getSales(): Observable<Sale[]> {
    return this.http.get<Sale[]>(this.apiUrl);
  }

  saveSale(sale: Partial<Sale>): Observable<Sale> {
    return this.http.post<Sale>(this.apiUrl, sale);
  }

  deleteSale(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
   getBatches(): Observable<any[]> {
  return this.http.get<any[]>('http://127.0.0.1:8000/api/batches');
}

markAsPaid(id:number) : Observable<any>
{
  return this.http.patch<Sale>(`${this.apiUrl}/${id}/mark-as-paid`,{});
}

}