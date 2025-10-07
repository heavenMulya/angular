import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BatchExpenseService,BatchExpense } from '../../services/batch-expense-service.service';


@Component({
  selector: 'app-batch-expense',
  imports: [CommonModule,FormsModule],
  templateUrl: './batch-expense.component.html',
  styleUrl: './batch-expense.component.css'
})

export class BatchExpenseComponent implements OnInit {
  newExpense = {
  batch_id: null,
  expense_type: '',
  amount: 0,
  note: ''
};
  expenses: BatchExpense[] = [];
  selectedExpense: BatchExpense | null = null;
  message: { type: 'success' | 'danger'; text: string } | null = null;
expenseTypes: string[] = [
  'transport from dar to owner',
  'from owner to customer',
  'packaging poilmailers',
  'packaging thank you cards',
  'bundle',
  'personal',
  'profits taken',
  'savings',
  'supporting business'
];
  constructor(private expenseService: BatchExpenseService) {}

  ngOnInit(): void {
    this.loadExpenses();
    this.loadBatches();

  }

  loadExpenses(): void {
    this.expenseService.getExpenses().subscribe({
      next: (res) => this.expenses = res,
      error: (err) => this.message = { type: 'danger', text: 'Failed to load expenses.' }
    });
  }

  saveExpense(expense: Partial<BatchExpense>): void {
    this.expenseService.saveExpense(expense).subscribe({
      next: () => {
        this.message = { type: 'success', text: 'Expense saved successfully!' };
        this.loadExpenses();
      },
      error: () => this.message = { type: 'danger', text: 'Failed to save expense.' }
    });
  }

  deleteExpense(id: number): void {
    this.expenseService.deleteExpense(id).subscribe({
      next: () => {
        this.message = { type: 'success', text: 'Expense deleted successfully!' };
        this.loadExpenses();
      },
      error: () => this.message = { type: 'danger', text: 'Failed to delete expense.' }
    });
  }

  batches: { id: number; batch_code: string }[] = [];

loadBatches(): void {
  this.expenseService.getBatches().subscribe({
    next: (res) => this.batches = res,
    error: () => this.message = { type: 'danger', text: 'Failed to load batches.' }
  });
}
}