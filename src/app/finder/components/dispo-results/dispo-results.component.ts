import { Component, Input } from '@angular/core';
import { DispoItem } from '../../../models/dispo';
import { NgForOf } from "../../../../../node_modules/@angular/common/index";

@Component({
  selector: 'app-dispo-results',
  standalone: true,
  imports: [NgForOf],
  templateUrl: './dispo-results.component.html',
  styleUrl: './dispo-results.component.css',
})
export class DispoResultsComponent {
  @Input() resultados: DispoItem[] = [];

  trackById = (_: number, it: DispoItem) => it.id;
}
