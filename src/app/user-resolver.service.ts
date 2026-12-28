import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
// import { CommonserviceService } from './commonservice.service';

@Injectable({
  providedIn: 'root'
})
export class UserResolverService implements Resolve<any> {

  constructor(private http : HttpClient) { }
  resolve(route : ActivatedRouteSnapshot, state : RouterStateSnapshot):any{
    return this.http.post("https://apibyashu.herokuapp.com/api/cakecart", {});
  }
}
