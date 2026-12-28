import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, } from '@angular/router';
import { CommonserviceService } from '../commonservice.service';
// import { log } from 'node:console';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItem : any
  priceArray: any
  total:any;
  constructor(private router : ActivatedRoute, private http : HttpClient, public cs : CommonserviceService) {
    // 
     this.router.data.subscribe((res:any)=>{
       console.log(res);
      //  this.cs.cartItems();
       this.cartItem = res[0].data;
       console.log("art itm",this.cartItem);
       
       this.total = this.cartItem.reduce((acc:any , e:any) => e.price *e.quantity + acc , 0)


     }, (error: any)=>{console.log(error);
     })
   }             

  ngOnInit(): void {
  }

  

  removeCake(i:any){
    console.log(this.cartItem);
    let apiUrl = 'https://apifromashu.herokuapp.com/api/removecakefromcart';
    this.http.post(apiUrl, {cakeid: i}).subscribe((response : any) => {
      console.log('cart items', response);
      const api = "https://apibyashu.herokuapp.com/api/cakecart";
      this.http.post("https://apibyashu.herokuapp.com/api/cakecart", {}).subscribe((res : any) => {
        console.log(res);
        this.cartItem = res.data;
        this.total = this.cartItem.reduce((acc:any , e:any) => e.price *e.quantity + acc , 0)
        
        
      }, (error :any) => {
        console.log(error);
        
      })
      
      
    },
    (error) => {
      console.log('this is response ' , error);;
    
      
    })

  }
}
