import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DocviewerPageRoutingModule } from './docviewer-routing.module';

import { DocviewerPage } from './docviewer.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DocviewerPageRoutingModule
  ],
  declarations: [DocviewerPage]
})
export class DocviewerPageModule {}
