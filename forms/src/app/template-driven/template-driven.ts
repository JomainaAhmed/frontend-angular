import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

type User = {
  countryName: string;
  countryCode: number;
};

@Component({
  selector: 'app-template-driven',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './template-driven.html',
  styleUrls: ['./template-driven.css']
})
export class TemplateDriven {

  skill: string[] = [];

  handleCheck(value: HTMLInputElement) {
    if (value.checked) {
      this.skill.push(value.value);
    } else {
      this.skill = this.skill.filter((ele) => ele !== value.value);
    }
  }

  handleForm(formRef: NgForm) {
    console.log(formRef);
    console.log(formRef.value);
    console.log(this.skill);
  }

  country: User[] = [
    { countryName: 'India', countryCode: 91 },
    { countryName: 'Pak', countryCode: 92 },
    { countryName: 'Bang', countryCode: 93 },
    { countryName: 'US', countryCode: 94 },
    { countryName: 'AUS', countryCode: 95 },
    { countryName: 'NZL', countryCode: 96 },
    { countryName: 'Greece', countryCode: 97 },
  ];
}