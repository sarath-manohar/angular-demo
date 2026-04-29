import { DatePipe, NgClass, NgFor, NgIf, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms'
import { AppendPipe } from './pipe/append.pipe';
import { ApiService } from './service/api.service';
import { Post } from './data-interface/post';
import { HeaderComponent } from "./components/header/header.component";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgClass, NgIf, NgFor, FormsModule, DatePipe, UpperCasePipe, AppendPipe, ReactiveFormsModule, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  // properties
  title:string = 'demo-project';
  source:string="https://tse4.mm.bing.net/th/id/OIP.ULOvskSDqybPD-6RHV4wJQHaCU?rs=1&pid=ImgDetMain"
  hStyle:string="center"
  count:number=0
  username:string=""
  styledClassess:string='pStyle textClr'
  nameArray:string[]=['Ann','Viz','jhon','Luke','lisa']
  userStatus:boolean=false
  designation:string=""
  loginDate:number= Date.now()
  allPost:Post[]=[]
  empName:string=""
  empAge:string=""
  loginForm:FormGroup

  // constructor
constructor(private api:ApiService ,private fb:FormBuilder){
  this.loginForm=fb.group({
    email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required,Validators.pattern('[a-zA-Z0-9]*')]]
  })
}

ngOnInit(){
  this.api.getPost().subscribe({
    next:(result:any)=>{
      console.log(result);
      this.allPost=result.posts
      console.log(this.allPost);
    
    },
    error:(err:any)=>{
      console.log(err);
      
    }
  })
}





  // methods

login(){
  if(this.loginForm.valid){
    alert(`email:${this.loginForm.value.email}: password:${this.loginForm.value.password}`)
  }else{
    alert('invalid form')
  }

}




  incrementByValue(){
    this.count++
  }

getName(event:any){
  console.log(event);
  console.log(event.target.value);
  this.username=event.target.value
  

}

handleSubmit(){
  if(this.empName && this.empAge){
    alert(`employee name ${this.empName} & employee age ${this.empAge}`)
  }else{
    alert("please fill the form")
  }
}

}
