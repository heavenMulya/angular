import { Routes } from '@angular/router';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { ProductsComponent } from './component/products/products.component';
import { BatchCreationComponent } from './component/batch-creation/batch-creation.component';
import { BatchExpenseComponent } from './component/batch-expense/batch-expense.component';
import { CustomerComponent } from './component/customer/customer.component';
import { SaleComponent } from './component/sale/sale.component';
import { CapitalComponent } from './component/capital/capital.component';

export const routes: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'index', component: DashboardComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'batchcreation', component: BatchCreationComponent },
    { path: 'expense', component: BatchExpenseComponent }, 
    { path: 'customer', component: CustomerComponent },
    { path: 'sale', component: SaleComponent },
     { path: 'capital', component: CapitalComponent },

];
