import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';

// Standalone components
import { SecondComponent } from './second/second.component';
import { EmployeeComponent } from './employee/employee.component';
import { ComponentOneComponent } from './component-one/component-one.component';
import { PasswordComponent } from './password/password.component';

// PrimeNG modules
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TableModule } from 'primeng/table';
import { MessagesModule } from 'primeng/messages';

// PrimeNG services
import { ConfirmationService, MessageService } from 'primeng/api';

@NgModule({
  declarations: [
    AppComponent // Only non-standalone components
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    
    // Standalone components
    SecondComponent,
    EmployeeComponent,
    PasswordComponent,
    ComponentOneComponent,
    
    // PrimeNG modules
    MenubarModule,
    ButtonModule,
    ToastModule,
    ConfirmPopupModule,
    BrowserAnimationsModule,
    TableModule,
    MessagesModule
  ],
  providers: [ConfirmationService, MessageService],
  bootstrap: [AppComponent]
})
export class AppModule {}
