import { Routes } from '@angular/router';
import { SecondComponent } from './second/second.component';
import { EmployeeComponent } from './employee/employee.component';
import { ComponentOneComponent } from './component-one/component-one.component';
import { PasswordComponent } from './password/password.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
 
  {path:'',component:PasswordComponent}, // optional default route
  {path:'dashboard',
    component:DashboardComponent,
    children : [
   { path: '', redirectTo: 'employee', pathMatch: 'full' },
   { path: 'second', component: SecondComponent },
  { path: 'employee', component: EmployeeComponent },
  { path: 'one', component: ComponentOneComponent },
  
]
  },
  
];