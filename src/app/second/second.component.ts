import { Component } from '@angular/core';
import { FormsModule} from '@angular/forms';
import { NgIf } from '@angular/common';
import { NgFor } from '@angular/common';
@Component({
  selector: 'app-second',
  standalone: true,
  imports: [FormsModule,NgIf,NgFor],
  templateUrl: './second.component.html',
  styleUrl: './second.component.scss'
})
export class SecondComponent {
     Name : string = "SECOND COMPONENT";
     NAME : string = "Hema";
     Initial : string = "T M";
     Age : string =" ";
     isVisible : boolean = true;
     getFullName()
    {
     return this.NAME+"  "+this.Initial;
    }
    showmessage()
    {
     alert("Button was clicked");
    }
    user =
    {
      
      name1 :   '',
      age1  :   ''
    };
    onSubmit(form: any)
    {
     console.log("Entered value  :" , form.value);
     alert(`Name  :  ${this.user.name1}  , Age  ${this.user.age1}`)
    }
    //  toggle()
    //  {
    //   this.isVisible=this.isVisible;
    //  }

    Employee =
   [
    {Name : "Hema" , Work : "Developer"},
    {Name : "Chandu" , Work : "Tester"},
    {Name : "Audi" , Work : "Account"},
    {Name : "Okkk" , Work : "Finance"},
   ]
}

