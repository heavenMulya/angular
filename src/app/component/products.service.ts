import { Injectable } from '@angular/core'; //marks class as a service to be used in other parts
//step one
import { HttpClient} from '@angular/common/http' //provide built-in tool for http request
//step two
import { Observable } from 'rxjs'    // handle asynchronous data—like waiting for a response from an API.

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  //step two
private apiUrl='http://127.0.0.1:8000/api/products'

//step three
  constructor(private http:HttpClient) { }

  //step four

  getProducts():Observable<any>{
    return this.http.get<any>(this.apiUrl)
  }

  saveProducts(product:any):Observable<any>{
    return this.http.post<any>(this.apiUrl,product)
  }

  deleteProducts(id:number):Observable<any>{
    return this.http.delete<any>(`${this.apiUrl}/${id}`)
  }

 
}
