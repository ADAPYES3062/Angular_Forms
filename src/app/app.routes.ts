import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { ProductDetails } from './product-details/product-details';
import { NotFound } from './not-found/not-found';
export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'product/:productCode', component: ProductDetails },
  { path: '**', component: NotFound },
];
