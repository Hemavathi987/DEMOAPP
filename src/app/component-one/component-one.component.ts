import { Component, NgModule, OnInit } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { TableModule } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { MessagesModule } from 'primeng/messages';
import { ButtonModule } from 'primeng/button';

interface City {
 name : string;
 code : string;
}

@Component({
  selector: 'app-component-one',
  standalone: true,
  imports: [MenubarModule,ButtonModule,TableModule,MessagesModule,CommonModule,DropdownModule,FormsModule,CalendarModule],

  templateUrl: './component-one.component.html',
 styleUrls: ['./component-one.component.scss']
})
export class ComponentOneComponent  implements OnInit {
  cities : City[] = [] ;
  Selectedcity?: City;
  date1 : Date | undefined;

  constructor(private messageService : MessageService){}

  ngOnInit() {
   this.cities =
   [{name : 'India',code : 'Ia'},
     {name : 'Australia',code :"au"},
     {name:'China',code :'ci'},
     {name:'Isreal',code:'is'}
   ];
  }
  
  addsingle()
  {
    this.messageService.add({severity:'success', summary:'Data Shown', detail:'Data sent Successfully'});
  }
  clear()
  {
    this.messageService.clear();
  }
}
