import { Injectable, signal } from '@angular/core';

import { RecentActivity, SummaryMetric } from '../interfaces/dashboard.interface';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly summaryMetricsState = signal<SummaryMetric[]>([
    {
      title: 'Usuarios activos',
      value: '1.248',
      description: 'Cuentas habilitadas en la plataforma',
      icon: 'groups',
      tone: 'primary',
    },
    {
      title: 'Solicitudes pendientes',
      value: '36',
      description: 'Requieren revision administrativa',
      icon: 'pending_actions',
      tone: 'warning',
    },
    {
      title: 'Registros procesados',
      value: '8.742',
      description: 'Operaciones completadas este mes',
      icon: 'fact_check',
      tone: 'success',
    },
    {
      title: 'Alertas del sistema',
      value: '5',
      description: 'Eventos que necesitan seguimiento',
      icon: 'notifications_active',
      tone: 'danger',
    },
  ]);

  private readonly recentActivitiesState = signal<RecentActivity[]>([
    {
      id: 1,
      title: 'Actualizacion de usuarios',
      description: 'Se sincronizaron perfiles administrativos.',
      date: new Date(2026, 5, 29, 9, 30),
      status: 'Completado',
    },
    {
      id: 2,
      title: 'Revision de solicitudes',
      description: 'Hay tramites pendientes por validar.',
      date: new Date(2026, 5, 29, 8, 15),
      status: 'Pendiente',
    },
    {
      id: 3,
      title: 'Control de integridad',
      description: 'Se preparo un lote para verificacion.',
      date: new Date(2026, 5, 28, 16, 45),
      status: 'Revision',
    },
  ]);

  readonly summaryMetrics = this.summaryMetricsState.asReadonly();
  readonly recentActivities = this.recentActivitiesState.asReadonly();
}
