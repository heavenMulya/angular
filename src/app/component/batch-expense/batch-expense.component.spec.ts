import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BatchExpenseComponent } from './batch-expense.component';

describe('BatchExpenseComponent', () => {
  let component: BatchExpenseComponent;
  let fixture: ComponentFixture<BatchExpenseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BatchExpenseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BatchExpenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
