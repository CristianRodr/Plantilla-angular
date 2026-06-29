import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { SummaryTone } from '../../interfaces/dashboard.interface';

@Component({
  selector: 'app-summary-card',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './summary-card.component.html',
  styleUrl: './summary-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SummaryCardComponent {
  readonly title = input.required<string>();
  readonly value = input.required<string>();
  readonly description = input.required<string>();
  readonly icon = input.required<string>();
  readonly tone = input<SummaryTone>('primary');
}
