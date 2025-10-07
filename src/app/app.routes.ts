import { Routes } from '@angular/router';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { ProductsComponent } from './component/products/products.component';
import { BatchCreationComponent } from './component/batch-creation/batch-creation.component';
import { BatchExpenseComponent } from './component/batch-expense/batch-expense.component';
import { CustomerComponent } from './component/customer/customer.component';
import { SaleComponent } from './component/sale/sale.component';

export const routes: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'overview', component: DashboardComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'rentals', component: BatchCreationComponent },
    { path: 'Leasing', component: BatchExpenseComponent }, 
    { path: 'People', component: CustomerComponent },
    { path: 'Tasks', component: SaleComponent },

];
