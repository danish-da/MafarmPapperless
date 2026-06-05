import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NoteWorkflowPageRoutingModule } from './note-workflow-routing.module';

import { NoteWorkflowPage } from './note-workflow.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NoteWorkflowPageRoutingModule
  ],
  declarations: [NoteWorkflowPage]
})
export class NoteWorkflowPageModule {}
