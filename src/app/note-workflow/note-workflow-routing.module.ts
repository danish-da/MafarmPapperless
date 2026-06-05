import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NoteWorkflowPage } from './note-workflow.page';

const routes: Routes = [
  {
    path: '',
    component: NoteWorkflowPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NoteWorkflowPageRoutingModule {}
