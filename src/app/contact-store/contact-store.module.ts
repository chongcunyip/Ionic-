import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ContactStorePageRoutingModule } from './contact-store-routing.module';

import { ContactStorePage } from './contact-store.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ContactStorePageRoutingModule
  ],
  declarations: [ContactStorePage]
})
export class ContactStorePageModule {}
