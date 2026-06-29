import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

import { EstadoPipe, EstadoRegistro } from '../../pipes/estado.pipe';

@Component({
  selector: 'app-status-badge',
  imports: [EstadoPipe, MatIconModule],
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusBadgeComponent {
  readonly estado = input.required<EstadoRegistro>();

  readonly icon = computed(() => {
    const icons: Record<EstadoRegistro, string> = {
      ACTIVO: 'check_circle',
      INACTIVO: 'block',
      PENDIENTE: 'schedule',
    };

    return icons[this.estado()];
  });
}
