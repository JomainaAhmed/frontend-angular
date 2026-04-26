import { Component } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';

interface User{
  name:string;
  age:string;
  city:string;
  isMarried:string;

}

@Component({
  selector: 'app-directives-component',
  imports: [CommonModule],
  templateUrl: './directives-component.html',
  styleUrl: './directives-component.css',
})
export class DirectivesComponent {

  // className:string="paraClass2"
  className:string='';
  toggleFunction(){
    this.className='SecondClass'
  }

  // LoggedIn:boolean = true;

  isLogged:boolean=true;
  isActive:boolean=true;
  isDisabled:boolean=false;

  handlePara(){
    this.isLogged=!this.isLogged;

  }

  loggedOut:boolean=false;

  apiStatus: string = "success";

  array:string[]=[];

userData:User[]=[
  {name:"abc", age:"city", city:"xyz", isMarried:"true"},
  {name:"abc", age:"city", city:"xyz", isMarried:"true"},
  {name:"abc", age:"city", city:"xyz", isMarried:"true"},
  {name:"abc", age:"city", city:"xyz", isMarried:"true"}
]};
