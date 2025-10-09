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
  'General',
  'Batch Wise',
  'Assets'
];

// noteTemplates: string[] = [
//   'Paid for transport from Dar to owner',
//   'Delivered from owner to customer',
//   'Purchased packaging: polymailers',
//   'Purchased packaging: thank you cards',
//   'Bought bundle stock',
//   'Personal expense taken from business',
//   'Profit withdrawn for personal use',
//   'Savings allocated from monthly profit',
//   'reinvestment'
// ];

noteTemplatesByType: { [key: string]: string[] } = {
  General: [
    'Personal expense taken from business',
    'Profit withdrawn for personal use',
    'Savings allocated from monthly profit',
    'reinvestment'
  ],
  'Batch Wise': [
    'Delivered from owner to customer',
    'Bought bundle stock',
    'Paid for transport from Dar to owner',
    'Purchased packaging: polymailers',
    'Purchased packaging: thank you cards',
  ],
  Assets: [
    'Purchased new asset for business'
  ]
};

  constructor(private expenseService: BatchExpenseService) {}

  ngOnInit(): void {
    this.loadExpenses();
    this.loadBatches();

  }

onNoteTemplateSelected(value: string) {
  this.newExpense.note = value;
}

getNoteTemplatesForSelectedType(): string[] {
  return this.noteTemplatesByType[this.newExpense.expense_type] || [];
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