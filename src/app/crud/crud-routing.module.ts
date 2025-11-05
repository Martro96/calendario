// src/app/crud/crud-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfListComponent } from './pages/prof-list/prof-list.component';
import { ProfFormComponent } from './pages/prof-form/prof-form.component';

const routes: Routes = [
  { path: '', component: ProfListComponent },        // /crud
  { path: 'nuevo', component: ProfFormComponent },   // /crud/nuevo
  { path: ':id/editar', component: ProfFormComponent }, // /crud/:id/editar
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CrudRoutingModule {}
