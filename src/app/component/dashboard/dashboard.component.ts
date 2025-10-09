import { Component, OnInit } from '@angular/core';
import { ReportServiceService } from '../../services/report-service.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ReportSummary {
  total_shoes: number;
  sold_quantity: number;
  notPaid:number;
  remaining_quantity: number;
  total_sales: number;
  cogs: number;
  batchwise_expense: number;
  asset_expense: number;
  total_expenses: number;
  profit: number;
  reinvestment: number;
  personal_use: number;
  savings: number;
  total_capital: number;
  filter: string;
  from: string;
  to: string;
}


@Component({
  selector: 'app-dashboard',
  imports: [CommonModule,FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})



export class DashboardComponent implements OnInit {
  selectedFilter = 'monthly';
 report: ReportSummary = {} as ReportSummary;
  batchwise: any[] = [];
  sizewise: any[] = [];

  searchTerm = '';
  filteredBatchwise: any[] = [];
  filteredSizewise: any[] = [];

  paginatedBatchwise: any[] = [];
  paginatedSizewise: any[] = [];

  currentPage = 1;
  itemsPerPage = 5;
  totalPages = 1;
  totalPagesArray: number[] = [];

  
  constructor(private reportService: ReportServiceService) {}

  ngOnInit(): void {
    this.loadReport();
    this.loadBatchwise();
    this.loadSizewise();
  }

  loadReport(): void {
    this.reportService.getGeneralReport(this.selectedFilter).subscribe({
      next: (res) => this.report = res
    });
  }

  loadBatchwise(): void {
    this.reportService.getBatchwiseReport().subscribe({
      next: (res) => {
        this.batchwise = res.batchwise_report;
        this.filterReports();
      }
    });
  }

  loadSizewise(): void {
    this.reportService.getSizewiseReport().subscribe({
      next: (res) => {
        this.sizewise = res.sizewise_report;
        this.filterReports();
      }
    });
  }

  filterReports(): void {
    const term = this.searchTerm.toLowerCase();

    this.filteredBatchwise = this.batchwise.filter(item =>
      item.batch_name.toLowerCase().includes(term)
    );

    this.filteredSizewise = this.sizewise.filter(item =>
      item.batch_name.toLowerCase().includes(term) || item.size.toLowerCase().includes(term)
    );

    this.setupPagination();
  }

  setupPagination(): void {
    this.totalPages = Math.ceil(Math.max(this.filteredBatchwise.length, this.filteredSizewise.length) / this.itemsPerPage);
    this.totalPagesArray = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    this.changePage(1);
  }

  changePage(page: number): void {
    this.currentPage = page;
    const start = (page - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;

    this.paginatedBatchwise = this.filteredBatchwise.slice(start, end);
    this.paginatedSizewise = this.filteredSizewise.slice(start, end);
  }
}