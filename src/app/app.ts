import { Component } from '@angular/core';
import { CompanyForm } from './components/company-form/company-form';

@Component({
  selector: 'app-root',
  imports: [CompanyForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
