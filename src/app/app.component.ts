import { HttpClient } from '@angular/common/http';
import { Component, Input } from '@angular/core';
// import { trainees, cakeList } from './data';
import { CommonserviceService } from './commonservice.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'walkingTreeProject';
  // trainees = trainees;
  cakeList = this.cs.cakes;

  constructor(public cs: CommonserviceService, private http :HttpClient) {
  this.http.get("https://apifromashu.herokuapp.com/api/getuserdetails").subscribe((res:any) =>{
    console.log("response from userdetail",res);
    
    

  }, (error:any) =>{
    if(error.ok === false)
    localStorage.clear();
    
    console.log(error);
    
  })
    
  }




}
