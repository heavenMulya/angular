import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BatchCreationServiceService } from '../../services/batch-creation-service.service';
declare var bootstrap: any;
interface Batch {
  id: number;
  batch_code: string;
  product_id: number;
  created_at: string;
}
interface BatchSize {
  id: number;
  size: string;
  quantity: number;
  price: number;
  batch_id?: number;
}
@Component({
  selector: 'app-batch-creation',
  imports: [CommonModule,FormsModule],
  templateUrl: './batch-creation.component.html',
  styleUrl: './batch-creation.component.css'
})
export class BatchCreationComponent implements OnInit {
  Object = Object;
message: { type: 'success' | 'danger' | 'info', text: string } | null = null;
data:any;
batch = {
  product_id: null,
  batch_code: ''
};

products: any[] = [];
sizeGroups: { [key: string]: number[] } = {
  '36-44': Array.from({ length: 9 }, (_, i) => 36 + i),
  '36-43': Array.from({ length: 8 }, (_, i) => 36 + i),
  '36-42': Array.from({ length: 7 }, (_, i) => 36 + i),
};
selectedGroup: string = '';
sizes: { size: number; quantity: number; price: number }[] = [];
selectedBatchId: number | null = null;
selectedBatch: Batch | null = null;
selectedBatchSizes: any[] = [];
selectedBatchCode: string = '';
existingSizes: string[] = [];
constructor(private ApiServieces:BatchCreationServiceService){}

ngOnInit(): void {
  this.loadProducts();
  this.loadBatches();
}

loadProducts(): void {
  this.ApiServieces.getProducts().subscribe({
    next: (response) => (this.products = response),
    error: (error) => console.warn('Product API Error:', error),
  });
}

loadBatches(): void {
  this.ApiServieces.getBatches().subscribe({
    next: (response) => (this.data = response),
    error: (error) => console.warn('Batch API Error:', error),
  });
}

generateBatch(): void {
  if (!this.batch.product_id) {
    this.message = { type: 'danger', text: 'Please select a product.' };
    return;
  }

  this.ApiServieces.generateBatch(this.batch).subscribe({
    next: (res) => {
      this.message = { type: 'success', text: 'Batch generated successfully!' };
      const modalElement = document.getElementById('generateBatchModal');
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      modalInstance.hide();
      this.batch = { product_id: null, batch_code: '' };
      this.ngOnInit()
    },
    error: (err) => {
      console.error('Batch generation error:', err);
      this.message = { type: 'danger', text: 'Failed to generate batch.' };
       this.ngOnInit()
    }
  });
}

onSelectSizeGroup(group: string): void {
  this.selectedGroup = group;
  const allSizes = this.sizeGroups[group];

  const filteredSizes = allSizes.filter(size => !this.existingSizes.includes(size.toString()));

  this.sizes = filteredSizes.map(size => ({
    size,
    quantity: 0,
    price: 0
  }));

  if (this.sizes.length === 0) {
    this.message = { type: 'info', text: 'All sizes in this group already exist for this batch.' };
  }
}

saveSizes(): void {
  if (!this.selectedBatchId) {
    this.message = { type: 'danger', text: 'No batch selected.' };
    return;
  }

  const requests = this.sizes.map(entry =>
    this.ApiServieces.saveBatchSize({
      batch_id: this.selectedBatchId,
      size: entry.size.toString(),
      quantity: entry.quantity,
      price: entry.price
    })
  );

  Promise.all(requests.map(req => req.toPromise())).then(() => {
    this.message = { type: 'success', text: 'Sizes saved successfully!' };
    this.sizes = [];
    this.selectedGroup = '';
    this.selectedBatchId = null;

      const modalElement = document.getElementById('addSizesModal');
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      modalInstance.hide();

      this.ngOnInit()
  }).catch(err => {
    console.error('Save error:', err);
        const modalElement = document.getElementById('addSizesModal');
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      modalInstance.hide();
    this.message = { type: 'danger', text: 'Failed to save sizes.' };
  });
}

loadBatchSizes(batchId: number): void {
  this.selectedBatchSizes = [];
 this.selectedBatchCode = this.data.find((b: Batch) => b.id === batchId)?.batch_code || '';
  this.selectedBatchId = batchId;

  this.ApiServieces.getBatchSizes(batchId).subscribe({
    next: (response) => {
      this.selectedBatchSizes = response;
      this.existingSizes = response.map((entry: BatchSize) => entry.size.toString());

      
    },
    error: (error) => {
      console.error('Failed to load batch sizes:', error);
      this.message = { type: 'danger', text: 'Could not load sizes.' };
    }
  });
}

updateBatchSize(sizeEntry: any): void {
  this.ApiServieces.updateBatchSize(sizeEntry.id, {
    quantity: sizeEntry.quantity,
    price: sizeEntry.price
  }).subscribe({
    next: () => {
      this.message = { type: 'success', text: 'Size updated successfully!' };
    },
    error: (err) => {
      console.error('Update error:', err);
      this.message = { type: 'danger', text: 'Failed to update size.' };
    }
  });
}
deleteBatchSize(id: number): void {
  this.ApiServieces.deleteBatchSize(id).subscribe({
    next: () => {
      this.message = { type: 'success', text: 'Size deleted successfully!' };
      this.selectedBatchSizes = this.selectedBatchSizes.filter(entry => entry.id !== id);
    },
    error: (err) => {
      console.error('Delete error:', err);
      this.message = { type: 'danger', text: 'Failed to delete size.' };
    }
  });
}
prepareDeleteBatch(batch: Batch): void {
  this.selectedBatch = batch;
}

confirmDeleteBatch(): void {
  if (!this.selectedBatch) return;

  this.ApiServieces.deleteBatch(this.selectedBatch.id).subscribe({
    next: () => {
      this.message = { type: 'success', text: 'Batch deleted successfully!' };
      this.selectedBatch = null;

      const modalElement = document.getElementById('deleteBatchModal');
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      modalInstance?.hide();

      this.loadBatches(); // Refresh list
    },
    error: (err) => {
      console.error('Delete error:', err);
      this.message = { type: 'danger', text: 'Failed to delete batch.' };
    }
  });
}
}
