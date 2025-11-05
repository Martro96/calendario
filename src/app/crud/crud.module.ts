import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { CrudRoutingModule } from './crud-routing.module';
import { ProfListComponent } from './pages/prof-list/prof-list.component';
import { ProfFormComponent } from './pages/prof-form/prof-form.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CrudRoutingModule,
    ProfListComponent,
    ProfFormComponent,
  ],
})
export class CrudModule {}
