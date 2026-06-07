import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'forms_2';

  @ViewChild('forms')forms!:NgForm

  genderArr=['Female','Male','Others'];

  courseArr=["javascript","typescript","angular","rxjs"];

  OnformAdd(){
     if(this.forms.valid){
      console.log(this.forms.value);
      console.log(this.forms.status);

     }
  }
}
