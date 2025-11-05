import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Profesor } from '../../../models/profesor';
import { ProfesorService } from '../../services/profesor.service';

@Component({
  selector: 'app-prof-list',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './prof-list.component.html',
  styleUrl: './prof-list.component.css',
})
export class ProfListComponent implements OnInit {
  items: Profesor[] = [];
  loading = false;
  error: string | null = null;

  constructor(private profs: ProfesorService) {}

  ngOnInit() {
    this.load();
  }

  private load() {
    this.loading = true;
    this.error = null;
    this.profs.getAll().subscribe({
      next: (data) => {
        this.items = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo cargar la lista';
        this.loading = false;
      },
    });
  }

  trackById = (_: number, it: Profesor) => it.id;
}
