import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { UsernameValidator } from '../customValidator';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.css',
})

export class ReactiveForms {
  form = new FormGroup({
    name: new FormControl("", [Validators.required, UsernameValidator]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(10), Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).+$")]), 
    gender: new FormControl('', Validators.required),
    country: new FormControl('', Validators.required),
    skills: new FormArray([])
  });

  country = [
    { countryName: 'India', countryCode: 'IN' },
    { countryName: 'USA', countryCode: 'US' },
    { countryName: 'Australia', countryCode: 'AU' },
    { countryName: 'Nepal', countryCode: 'NP' },
    { countryName: 'Bangladesh', countryCode: 'BD' }
  ];

  handleForm(form:FormGroup) {
    console.log(form);
    console.log(form.value);

  }

  handleChange(event: Event) {
    let input=event.target as HTMLInputElement;
    const skills=this.form.get('skills') as FormArray;
    console.log(input);

    if (input.checked){
      skills.push(new FormControl(input.value));
    }else{
        let index=skills.controls.findIndex(a=>a.value===input.value)
        skills.removeAt(index);
    }

    console.log(this.form.value);
}
}