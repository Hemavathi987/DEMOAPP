import { Component, NgModule, OnInit } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
interface City {
 name : string;
 code : string;
}

@Component({
  selector: 'app-component-one',
  standalone: true,
  imports: [MenubarModule,CommonModule,DropdownModule,FormsModule,CalendarModule],

  templateUrl: './component-one.component.html',
 styleUrls: ['./component-one.component.scss']
})
export class ComponentOneComponent  implements OnInit {
  cities : City[] = [] ;
  Selectedcity?: City;
  date1 : Date | undefined;

  ngOnInit() {
   this.cities =
   [{name : 'India',code : 'Ia'},
     {name : 'Australia',code :"au"},
     {name:'China',code :'ci'},
     {name:'Isreal',code:'is'}
   ];
  }
  
}
