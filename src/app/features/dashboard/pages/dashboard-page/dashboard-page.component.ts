import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';

import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { RecentActivityComponent } from '../../components/recent-activity/recent-activity.component';
import { SummaryCardComponent } from '../../components/summary-card/summary-card.component';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard-page',
  imports: [MatDividerModule, PageHeaderComponent, RecentActivityComponent, SummaryCardComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent {
  private readonly dashboardService = inject(DashboardService);

  readonly summaryMetrics = this.dashboardService.summaryMetrics;
  readonly recentActivities = this.dashboardService.recentActivities;
}
