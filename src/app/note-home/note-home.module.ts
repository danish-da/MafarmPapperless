import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NoteHomePageRoutingModule } from './note-home-routing.module';

import { NoteHomePage } from './note-home.page';
import { PipesModule } from "../pipes/pipes.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NoteHomePageRoutingModule,
    PipesModule
],
  declarations: [NoteHomePage]
})
export class NoteHomePageModule {}
