import { Component } from '@angular/core';
import { DispoFilter, DispoItem } from '../../../models/dispo';
import { DispoService } from '../../../services/dispo.service';
import { DispoFormComponent } from '../../components/dispo-form/dispo-form.component';
import { DispoResultsComponent } from "../../components/dispo-results/dispo-results.component";

interface DispoState {
  filters: DispoFilter | null;
  results: DispoItem[];
  loading: boolean;
  error: string | null;
}

@Component({
  selector: 'app-finder',
  standalone: true,
  imports: [DispoFormComponent, DispoResultsComponent],
  templateUrl: './finder.component.html',
  styleUrl: './finder.component.css',
})

export class FinderComponent {

  state: DispoState = {
    filters: null,
    results: [],
    loading: false,
    error: null,
  };
  constructor(private dispoService: DispoService) {}

  setLoading(v: boolean) {
    this.state = {
      ...this.state,
      loading: v,
    };
  }
  setResults(data: any) {
    this.state = {
      ...this.state,
      results: data,
      loading: false,
    };
  }
  setError(msg: string | null) {
    this.state = {
      ...this.state,
      error: msg,
      loading: false,
    };
  }

  onSubmitFilter(filter: DispoFilter) {
    this.setLoading(true);
    this.dispoService.getDispo(filter).subscribe({
      next: (data) => this.setResults(data),
      error: () => this.setError('error al cargar disponibilidades'),
    });
    this.state = { ...this.state, filters: filter };

  }
}
