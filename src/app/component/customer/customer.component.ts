import { Component, OnInit } from '@angular/core';
import { CustomerService, Customer } from '../../services/customer-service.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
declare var bootstrap: any;
@Component({
  selector: 'app-customer',
  imports: [CommonModule,FormsModule],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})

export class CustomerComponent implements OnInit {
  customers: Customer[] = [];
  newCustomer = {
    name: '',
    phone_number: '',
    location: '',
    shoe_size: ''
  };
  message: { type: 'success' | 'danger'; text: string } | null = null;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.customerService.getCustomers().subscribe({
      next: (res) => this.customers = res,
      error: () => this.message = { type: 'danger', text: 'Failed to load customers.' }
    });
  }

  saveCustomer(customer: any): void {
    this.customerService.saveCustomer(customer).subscribe({
      next: () => {
        this.message = { type: 'success', text: 'Customer saved successfully!' };
        const modal = document.getElementById('addCustomerModal');
        bootstrap.Modal.getInstance(modal)?.hide();
        this.newCustomer = { name: '', phone_number: '', location: '', shoe_size: '' };
        this.loadCustomers();
      },
      error: () => this.message = { type: 'danger', text: 'Failed to save customer.' }
    });
  }

  deleteCustomer(id: number): void {
    this.customerService.deleteCustomer(id).subscribe({
      next: () => {
        this.message = { type: 'success', text: 'Customer deleted successfully!' };
        this.loadCustomers();
      },
      error: () => this.message = { type: 'danger', text: 'Failed to delete customer.' }
    });
  }
}
