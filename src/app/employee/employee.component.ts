import { Component, NgModule, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmPopup, ConfirmPopupModule } from 'primeng/confirmpopup';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ButtonModule, ConfirmPopupModule, ToastModule],
  providers: [ConfirmationService, MessageService],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class EmployeeComponent implements OnInit {
  @ViewChild('cp') confirmPopup!: ConfirmPopup;

  myform!: FormGroup;
  SubmittedList: any[] = [];
  serchName: string = '';

  constructor(private f: FormBuilder, private confirmationService: ConfirmationService, private messageService: MessageService) { }

  ngOnInit(): void {
    this.myform = this.f.group({
      Name: ['', [Validators.required]],
      Email: ['', [Validators.required]],
      Age: ['', [Validators.required]],
      PhoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]]
    })
  }



  get filteredList(): any[] {
    return this.SubmittedList.filter(
      data => data.Name.toLowerCase().includes(this.serchName.toLowerCase())
    );
  }


  confirm(event: Event) {
    this.myform.markAllAsTouched();

    if (!this.myform.valid) { return }
    
    this.confirmationService.confirm({
      target: event.target!,
      message: 'Are you sure you want to save this data?',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Yes',
      rejectLabel: 'No',
      accept: () => {
        // Only save if confirmed
        this.SubmittedList.push({ ...this.myform.value });
        this.myform.reset();
        this.messageService.add({
          severity: 'success',
          summary: 'Saved',
          detail: 'Form data has been saved successfully!',
          life: 3000
        });
      },
      reject: () => {
        this.messageService.add({
          severity: 'warn',
          summary: 'Cancelled',
          detail: 'You cancelled the save action.',
          life: 3000
        });
      }
    });

  }
}



