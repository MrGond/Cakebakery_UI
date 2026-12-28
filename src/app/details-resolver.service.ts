import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
// import { resolve } from 'node:path';
// import { threadId } from 'node:worker_threads';

@Injectable({
  providedIn: 'root'
})
export class DetailsResolverService implements Resolve<any> {


  constructor(private http : HttpClient, private routes : ActivatedRoute ) { 
    
  }
  resolve(route : ActivatedRouteSnapshot, state : RouterStateSnapshot) : any{
    


    console.log(route.params['id']);
    
    var apiurl = 'https://apifromashu.herokuapp.com/api/cake/' + route.params['id'];
   return this.http.get(apiurl).pipe();
  }
}
