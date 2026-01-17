import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../Models/user.model';
import { map } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  //private baseUrl:string = "http://localhost:3000/enquiry";
  private baseUrl:string = "data/db.json";

  constructor( private httpClient:HttpClient){}

  addUser(userData:User){
    return this.httpClient.post<User>(`${this.baseUrl}`,userData)
  };

  getUsers(){
      return this.httpClient.get<User[]>(`${this.baseUrl}`)
  };

  updateUser(userData:User , id:number){
    return this.httpClient.put<User>(`${this.baseUrl}/${id}`,userData)
  };
  
  deleteUser(id:number){
    return this.httpClient.delete<User>(`${this.baseUrl}/${id}`)
  };

  getSpecUser(id:string){
    return this.httpClient.get<User>(`${this.baseUrl}`).pipe(
      map((data:any) => {
        return data.enquiry.find((user: any) => user.id === id);
      })
    )
  };
}
