import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../products.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  data: any;
  product = {
    name: '',
    purchase_price: 0,
    retail_price: 0,
  };
  message: { type: 'success' | 'danger', text: string } | null = null;

  constructor(private apidervixe: ProductsService) {}

  ngOnInit(): void {
    this.apidervixe.getProducts().subscribe({
      next: (response) => (this.data = response),
      error: (error) => console.error('API error:', error),
    });
  }

  onSave(product: any): void {
    this.apidervixe.saveProducts(product).subscribe({
      next: (res) => {
        // console.log('Product saved:', res);
        // Close the modal
         this.message = { type: 'success', text: 'Product saved successfully!' };

        const modalElement = document.getElementById('addProductModal');
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        modalInstance.hide();
        this.ngOnInit(); // Refresh data
      },
      error: (err) =>{
console.error('Save error:', err),
  this.message = { type: 'danger', text: 'Failed to save product.' };

      } 
    });
  }

  selectedProduct: any = null;

prepareDelete(product: any): void {
  this.selectedProduct = product;
}

confirmDelete(): void {
  console.log('working')
  if (!this.selectedProduct) return;

  this.apidervixe.deleteProducts(this.selectedProduct.id).subscribe({
    next: () => {
      this.message = { type: 'success', text: 'Product deleted successfully!' };
      this.selectedProduct = null;

      // Close modal
      const modalElement = document.getElementById('deleteProductModal');
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      modalInstance.hide();

      this.ngOnInit(); // Refresh list
    },
    error: (err) => {
      console.error('Delete error:', err);
      this.message = { type: 'danger', text: 'Failed to delete product.' };
    }
  });
}

}
