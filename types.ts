
export interface WorkRecord {
  id: string;
  date: string;
  room: string;
  orderNumber: string;
  itemCode: string;
  itemName: string;
}

export interface MetricData {
  time: string;
  [key: string]: number | string;
}

export interface EquipmentCategory {
  title: string;
  metrics: {
    label: string;
    unit: string;
    key: string;
  }[];
}

export type ViewMode = 'OVERLAY' | 'SIDE_BY_SIDE';
