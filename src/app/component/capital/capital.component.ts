
import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CapitalService } from '../../services/capital.service';

@Component({
  selector: 'app-capital',
  imports: [CommonModule,FormsModule],
  templateUrl: './capital.component.html',
  styleUrl: './capital.component.css'
})

export class CapitalComponent implements OnInit {
  capitalHistory: any[] = [];
  newCapital = { amount: 0 };
  message: { type: string; text: string } | null = null;

  constructor(private capitalService: CapitalService) {}

  ngOnInit(): void {
    this.loadCapital();
  }

  loadCapital(): void {
    this.capitalService.getCapital().subscribe((data: any) => {
      this.capitalHistory = Array.isArray(data) ? data : [data];
    });
  }

  saveCapital(capital: { amount: number }): void {
    this.capitalService.addCapital(capital.amount).subscribe({
      next: () => {
        this.message = { type: 'success', text: 'Capital added successfully!' };
        this.loadCapital();
      },
      error: () => this.message = { type: 'danger', text: 'Failed to add capital.' }
    });
  }

  deleteCapital(id: number): void {
    this.capitalService.deleteCapital(id).subscribe({
      next: () => {
        this.message = { type: 'success', text: 'Capital record deleted.' };
        this.loadCapital();
      },
      error: () => this.message = { type: 'danger', text: 'Failed to delete capital.' }
    });
  }
}
