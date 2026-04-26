// // import { Component } from '@angular/core';

// // @Component({
// //   selector: 'app-data-binding',
// //   imports: [],
// //   templateUrl: './data-binding.html',
// //   styleUrl: './data-binding.css',
// // })
// // export class DataBinding {}

// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';

// type Demo={
//   userDemo:string,
//   userCity:string;
// }
// interface carData {
//   Brand: string,
//   Model: string,
//   Price?:number
// }


// @Component({
//   selector: 'app-data-binding',
//   imports: [],
//   templateUrl: './data-binding.html',
//   styleUrl: './data-binding.css',
// })
// export class DataBinding {
//   username:string ='Iram';
//   userContact:number = 9146612648;

//   user:Demo={
//     userDemo: 'abc',
//     userCity: 'xyz',
//     };

//     imagePath: string = 'https://i.pinimg.com/1200x/c7/59/81/c75981af7587829c2bad55dd7d882776.jpg'

//     h1hiding:boolean = true;

//     car:carData = { Brand:'Hyundai', Model:'Creta', Price:2000000}

//     LoggedIn:boolean = true;

//     className: string = 'demoClass';

//     userNameData:string=""

//     clickHandle(){
//       this.userNameData="Jomaina";
//     }

//     inputDataValue:string=""
//     handleInput(val:Event){
//       let inputData=val.target as HTMLInputElement;  //  type assertion
//       this.inputDataValue=inputData.value;
//     }

//     inputDataValue2:string=""
//     handleInput2(val:Event){
//       let inputData2=val.target as HTMLInputElement;
//       this.inputDataValue=inputData2.value;
//     }

//     inputvalue:string = 'Jomaina HA'

//     handleInput3(val:Event){
//       let inputVAL=val.target as HTMLInputElement
//       this.inputDataValue=inputVAL.value;
//     }

//     // inputDataValue4: string="";
//     // textAreaVal: string="";
//     inputValue: string = '';
//     textAreaVal: string = '';


// }
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Demo = {
  userDemo: string;
  userCity: string;
};

interface carData {
  Brand: string;
  Model: string;
  Price?: number;
}

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrls: ['./data-binding.css'],
})
export class DataBinding {

  username: string = 'Jomaina';
  userContact: number = 8583063984;

  user: Demo = {
    userDemo: 'abc',
    userCity: 'xyz',
  };

  imagePath: string =
    'https://i.pinimg.com/1200x/c7/59/81/c75981af7587829c2bad55dd7d882776.jpg';

  h1hiding: boolean = true;

  car: carData = {
    Brand: 'Hyundai',
    Model: 'Creta',
    Price: 2000000,
  };

  LoggedIn: boolean = true;

  className: string = 'demoClass';

  userNameData: string = '';

  clickHandle() {
    this.userNameData = 'Jomaina';
  }

  inputDataValue: string = '';

  handleInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.inputDataValue = input.value;
  }

  inputDataValue2: string = '';

  handleInput2(event: Event) {
    const input = event.target as HTMLInputElement;
    this.inputDataValue2 = input.value;
  }

  inputValue: string = '';
  textAreaVal: string = '';


  //counter
  count: number = 0;

  increment(){
    this.count++;
  }

  decrement(){
    this.count--;
  }

}
