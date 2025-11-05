import { Component, EventEmitter, Output } from '@angular/core';
import { Profesor } from '../../../models/profesor';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-prof-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './prof-form.component.html',
  styleUrl: './prof-form.component.css'
})
export class ProfFormComponent {

  @Output() submitProfesor = new EventEmitter<Profesor>();

  constructor(private fb: FormBuilder) {}

  form = this.fb.group({
    nombre: ['', Validators.required],
    inicio: ['', Validators.required],
    fin: ['', Validators.required],
    estado: ['', Validators.required],
    asignatura: ['', Validators.required],
  })

  subirProfesor() {
    this.submitProfesor.emit(this.form.value as Profesor);
  }
}
