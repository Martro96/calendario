import { Component, Input } from '@angular/core';
import { DispoItem } from '../../../models/dispo';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-dispo-results',
  standalone: true,
  imports: [CommonModule ],
  templateUrl: './dispo-results.component.html',
  styleUrl: './dispo-results.component.css',
})
export class DispoResultsComponent {
  @Input() resultados: DispoItem[] = [];

  trackById = (_: number, it: DispoItem) => it.id;
}
