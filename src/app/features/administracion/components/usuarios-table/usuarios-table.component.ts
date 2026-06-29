import { DatePipe } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ViewChild,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';

import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { Usuario } from '../../interfaces/usuario.interface';

@Component({
  selector: 'app-usuarios-table',
  imports: [
    DatePipe,
    EmptyStateComponent,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatTooltipModule,
    StatusBadgeComponent,
  ],
  templateUrl: './usuarios-table.component.html',
  styleUrl: './usuarios-table.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsuariosTableComponent implements AfterViewInit {
  readonly usuarios = input.required<readonly Usuario[]>();
  readonly viewUser = output<Usuario>();
  readonly editUser = output<Usuario>();
  readonly deleteUser = output<Usuario>();
  readonly filterValue = signal('');

  readonly displayedColumns = [
    'identificacion',
    'nombres',
    'correo',
    'rol',
    'estado',
    'fechaRegistro',
    'acciones',
  ];

  readonly dataSource = new MatTableDataSource<Usuario>([]);

  @ViewChild(MatPaginator) private paginator?: MatPaginator;
  @ViewChild(MatSort) private sort?: MatSort;

  constructor() {
    this.configureTable();

    effect(() => {
      this.dataSource.data = [...this.usuarios()];
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator ?? null;
    this.dataSource.sort = this.sort ?? null;
  }

  /** Aplica un filtro visual sobre los campos principales de la tabla. */
  applyFilter(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const filterValue = inputElement.value.trim().toLowerCase();

    this.filterValue.set(filterValue);
    this.dataSource.filter = filterValue;
    this.paginator?.firstPage();
  }

  /** Limpia la busqueda y reinicia la paginacion. */
  clearFilter(): void {
    this.filterValue.set('');
    this.dataSource.filter = '';
    this.paginator?.firstPage();
  }

  /** Configura filtrado y ordenamiento especifico para el modelo Usuario. */
  private configureTable(): void {
    this.dataSource.filterPredicate = (usuario, filter) => {
      const searchable = [
        usuario.identificacion,
        usuario.nombres,
        usuario.apellidos,
        usuario.correo,
        usuario.rol,
        usuario.estado,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(filter);
    };

    this.dataSource.sortingDataAccessor = (usuario, column): string | number => {
      switch (column) {
        case 'identificacion':
          return usuario.identificacion;
        case 'nombres':
          return `${usuario.nombres} ${usuario.apellidos}`;
        case 'correo':
          return usuario.correo;
        case 'rol':
          return usuario.rol;
        case 'estado':
          return usuario.estado;
        case 'fechaRegistro':
          return usuario.fechaRegistro.getTime();
        default:
          return '';
      }
    };
  }
}
