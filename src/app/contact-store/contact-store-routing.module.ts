import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ContactStorePage } from './contact-store.page';

const routes: Routes = [
  {
    path: '',
    component: ContactStorePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ContactStorePageRoutingModule {}
