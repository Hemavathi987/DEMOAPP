import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder,  FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { DialogModule } from 'primeng/dialog';
@Component({
  selector: 'app-password',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule,MenubarModule,DialogModule],
  templateUrl: './password.component.html',
  styleUrls: ['./password.component.scss']
})
export class PasswordComponent implements OnInit {
  
  myForm! : FormGroup;
  items: MenuItem[] | undefined;
  backgroundUrl : string = 'assets/images/hema.jpg';


constructor(private a: FormBuilder,private router:Router){}
  ngOnInit(): void {
   this.myForm = this.a.group({
    UserName : ['',Validators.required],
    Password : ['',Validators.required]
   });
      this.items = [
      {
        label: 'Product',
        icon: 'pi pi-search',
        items: [
          { label: 'Sparrow' },
          { label: 'IOT' },
          { label: 'ML' }
        ]
      },
      { label: 'About us', icon: 'pi pi-star', },
      { label: 'Contact Us', icon: 'pi pi-envelope' }
    ];
  }


 onSubmit()
 {
   const UserName = this.myForm.get('UserName')?.value;
   const Password = this.myForm.get('Password')?.value;
   if (!UserName || !Password) {
    this.myForm.markAllAsTouched();
    return;
  }
  if( UserName != 'Hema' && Password != '020402001')
  {
    alert('Invalid Password and UserName');
    this.myForm.reset();
  }
   else {
    alert('Login succesful');
    this.router.navigate(['/dashboard']);
  }
}


 
}
