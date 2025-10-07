import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root'
})

export class BatchCreationServiceService {
private ApiUrl='http://127.0.0.1:8000/api/batches'
private apiUrl='http://127.0.0.1:8000/api/products'

  constructor(private http:HttpClient) { }

   getProducts():Observable<any>{
    return this.http.get<any>(this.apiUrl)
  }

  getBatches():Observable<any>
  {
    return this.http.get<any>(this.ApiUrl)
  }

  generateBatch(batch: any): Observable<any> {
  return this.http.post<any>(this.ApiUrl, batch);
}

saveBatchSize(data: any): Observable<any> {
  return this.http.post<any>('http://127.0.0.1:8000/api/batch-sizes', data);
}
getBatchSizes(batchId: number): Observable<any> {
  
    return this.http.get<any>(`http://127.0.0.1:8000/api/batch-sizes/by-batch/${batchId}`);
}

updateBatchSize(id: number, data: any): Observable<any> {
  return this.http.patch<any>(`http://127.0.0.1:8000/api/batch-sizes/${id}`, data);
}
deleteBatchSize(id: number): Observable<any> {
  return this.http.delete<any>(`http://127.0.0.1:8000/api/batch-sizes/${id}`);
}
 deleteBatch(batchId: number): Observable<any> {
    return this.http.delete(`${this.ApiUrl}/${batchId}`);
  }

}
