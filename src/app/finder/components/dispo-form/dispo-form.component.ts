import { Component, EventEmitter, Output } from '@angular/core';
import { DispoFilter } from '../../../models/dispo';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-dispo-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dispo-form.component.html',
  styleUrl: './dispo-form.component.css',
})
export class DispoFormComponent {
  @Output() submitFilter = new EventEmitter<DispoFilter>(); //Para obtener el evento del filtro dispo-form

  constructor(private fb: FormBuilder) {}

  form = this.fb.group({
    dia: ['Lunes', Validators.required],
    inicio: ['08:00', Validators.required],
    fin: ['09:00', Validators.required],
    tipo: ['profesor', Validators.required],
  });

  buscarDispo() {
    this.submitFilter.emit(this.form.value as DispoFilter);
  }
}
