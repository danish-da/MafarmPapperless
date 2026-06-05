import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'note-home',
    loadChildren: () => import('./note-home/note-home.module').then( m => m.NoteHomePageModule)
  },
  {
    path: 'note-detail',
    loadChildren: () => import('./note-detail/note-detail.module').then( m => m.NoteDetailPageModule)
  },
  {
    path: 'note-view',
    loadChildren: () => import('./note-view/note-view.module').then( m => m.NoteViewPageModule)
  },
  {
    path: 'note-workflow',
    loadChildren: () => import('./note-workflow/note-workflow.module').then( m => m.NoteWorkflowPageModule)
  },
  {
    path: 'docviewer',
    loadChildren: () => import('./docviewer/docviewer.module').then( m => m.DocviewerPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
