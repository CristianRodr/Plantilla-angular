import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';

import { RecentActivity } from '../../interfaces/dashboard.interface';

@Component({
  selector: 'app-recent-activity',
  imports: [DatePipe, MatCardModule, MatChipsModule, MatDividerModule, MatIconModule],
  templateUrl: './recent-activity.component.html',
  styleUrl: './recent-activity.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecentActivityComponent {
  readonly activities = input.required<readonly RecentActivity[]>();
}
