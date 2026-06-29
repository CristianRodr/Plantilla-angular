export type SummaryTone = 'primary' | 'success' | 'warning' | 'danger';

export interface SummaryMetric {
  title: string;
  value: string;
  description: string;
  icon: string;
  tone: SummaryTone;
}

export interface RecentActivity {
  id: number;
  title: string;
  description: string;
  date: Date;
  status: 'Completado' | 'Pendiente' | 'Revision';
}
