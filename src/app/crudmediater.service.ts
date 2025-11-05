import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CrudmediaterService {

  constructor(public http:HttpClient) { }
  id:any
  addEmployee(params:any)
  {
      return this.http.post("http://localhost:8080/emp/save",params)
  }
  viewAll()
  {
    return this.http.post("http://localhost:8080/emp/view")
  }
  getByid(params:any)
  {
    console.log(params)
    return this.http.post("http://localhost:8080/")
  }
}
