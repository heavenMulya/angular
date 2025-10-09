
import { Component, OnInit } from '@angular/core';
import { SaleService, Sale } from '../../services/sale-service.service';
import { CustomerService, Customer } from '../../services/customer-service.service';
import { BatchExpenseService, BatchExpense } from '../../services/batch-expense-service.service';
import { BatchCreationServiceService } from '../../services/batch-creation-service.service';
import { ProductsService } from '../products.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
declare var bootstrap: any;
interface BatchSize {
  id: number;
  batch_id: number;
  size: string;
  quantity: number;
  price: number;
}
@Component({
  selector: 'app-sale',
  imports: [CommonModule,FormsModule],
  templateUrl: './sale.component.html',
  styleUrl: './sale.component.css'
})



export class SaleComponent implements OnInit {
  sales: Sale[] = [];
  batches: any[] = [];
  customers: Customer[] = [];
  sizes: string[] = [];

  newSale = {
  batch_id: null as number | null,
  size: '',
  quantity: 1,
  sales_price: 16500,
  customer_id: null as number | null,
  sold_at: ''
};

  message: { type: 'success' | 'danger'; text: string } | null = null;

  constructor(
    private saleService: SaleService,
    private customerService: CustomerService,
    private productService: ProductsService,
     private BatchExpenseService: BatchExpenseService,
      private BatchCreationServiceService: BatchCreationServiceService
  ) {}

  ngOnInit(): void {
    this.loadSales();
    this.loadBatches();
    this.loadCustomers();
  }

  loadSales(): void {
    this.saleService.getSales().subscribe({
      next: (res) => this.sales = res,
      error: () => this.message = { type: 'danger', text: 'Failed to load sales.' }
    });
  }

  loadBatches(): void {
    this.BatchExpenseService.getBatches().subscribe({
      next: (res) => this.batches = res,
      error: () => this.message = { type: 'danger', text: 'Failed to load batches.' }
    });
  }

  loadCustomers(): void {
    this.customerService.getCustomers().subscribe({
      next: (res) => this.customers = res,
      error: () => this.message = { type: 'danger', text: 'Failed to load customers.' }
    });
  }

onBatchSelect(batchId: number | null): void {
  if (batchId === null) {
    this.sizes = [];
    this.newSale.size = '';
    return;
  }

  this.BatchCreationServiceService.getBatchSizes(batchId).subscribe({
    next: (res: BatchSize[]) => {
      this.sizes = res.map((s: BatchSize) => s.size);
      this.newSale.size = this.sizes[0] || '';
    },
    error: () => this.message = { type: 'danger', text: 'Failed to load sizes.' }
  });
}

  saveSale(sale: any): void {
    this.saleService.saveSale(sale).subscribe({
      next: () => {
        this.message = { type: 'success', text: 'Sale saved successfully!' };
         const modalElement = document.getElementById('addSaleModal');
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        modalInstance.hide();
        this.newSale = { batch_id: null, size: '', quantity: 1, sales_price: 20000, customer_id: null, sold_at: '' };
        this.loadSales();
      },
      error: () => this.message = { type: 'danger', text: 'Failed to save sale.'
          const modalElement = document.getElementById('addSaleModal');
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        modalInstance.hide();
       }
    });
  }

  deleteSale(id: number): void {
    this.saleService.deleteSale(id).subscribe({
      next: () => {
        this.message = { type: 'success', text: 'Sale deleted successfully!' };
        this.loadSales();
      },
      error: () => this.message = { type: 'danger', text: 'Failed to delete sale.' }
    });
  }

  markAsPaid(id:number):void{
    this.saleService.markAsPaid(id).subscribe({
   next: () => {
        this.message = { type: 'success', text: 'Sale status  Marked Paid!' };
        const modal = document.getElementById('addSaleModal');
        bootstrap.Modal.getInstance(modal)?.hide();
        this.newSale = { batch_id: null, size: '', quantity: 1, sales_price: 20000, customer_id: null, sold_at: '' };
        this.loadSales();
      },
      error: () => this.message = { type: 'danger', text: 'Failed to update status.' }
    });
  }

}