
import { WorkRecord, MetricData, EquipmentCategory } from './types';

export const MOCK_RECORDS: WorkRecord[] = [
  { id: '1', date: '2026-02-10', room: '립스틱4호기', orderNumber: '503628425', itemCode: '1HT0000151010', itemName: '에이치티오션니' },
  { id: '2', date: '2026-01-31', room: '립스틱4호기', orderNumber: '503608555', itemCode: '1PRR001251020', itemName: '프로랑스큐빅립' },
  { id: '3', date: '2026-01-19', room: '립스틱4호기', orderNumber: '503583084', itemCode: '1PRR001991010', itemName: '프로랑스틴트립' },
  { id: '4', date: '2026-02-07', room: '립스틱4호기', orderNumber: '503624024', itemCode: '1YTY000321010', itemName: '영실업시크릿비' },
  { id: '5', date: '2026-01-31', room: '립스틱4호기', orderNumber: '503608577', itemCode: '1PRR001381020', itemName: '프로랑스큐빅립' },
  { id: '6', date: '2026-01-31', room: '립스틱4호기', orderNumber: '503619423', itemCode: '1PRR001631020', itemName: '프로랑스큐빅립' },
];

export const CATEGORIES: EquipmentCategory[] = [
  {
    title: 'CHILLER CONTROL',
    metrics: [
      { label: 'WATER 탱크온도', unit: '°C', key: 'waterTankTemp' },
      { label: 'WATER PLATE 온도', unit: '°C', key: 'waterPlateTemp' },
    ],
  },
  {
    title: 'COOLING AIR CONTROL',
    metrics: [
      { label: 'COOLING AIR 온도', unit: '°C', key: 'coolingAirTemp' },
    ],
  },
  {
    title: 'SPEED CONTROL',
    metrics: [
      { label: 'PRE-HEATING PLATE 온도', unit: '°C', key: 'preHeatingPlate' },
      { label: 'DOSER HEATING 온도', unit: '°C', key: 'doserHeating' },
      { label: 'NOZZEL HEATING 온도', unit: '°C', key: 'nozzleHeating' },
      { label: 'PRE-HOT AIR 온도', unit: '°C', key: 'preHotAir' },
      { label: 'POST-HOT AIR 온도', unit: '°C', key: 'postHotAir' },
    ],
  },
];

export const generateMetricData = (recordId: string): MetricData[] => {
  const seed = parseInt(recordId);
  const data: MetricData[] = [];
  const hours = ['14:00:21', '14:30:45', '15:15:10', '16:02:33', '16:45:55', '17:30:12', '18:15:00', '19:00:44', '19:45:32', '20:30:15'];
  
  hours.forEach((time, i) => {
    data.push({
      time,
      waterTankTemp_set: (12.0 + seed).toFixed(1),
      waterTankTemp_meas: (Math.sin(i / 2 + seed) * 2 + 12 + seed).toFixed(1),
      
      waterPlateTemp_set: (15.0 + seed).toFixed(1),
      waterPlateTemp_meas: (Math.cos(i / 2 + seed) * 1.5 + 15 + seed).toFixed(1),
      
      coolingAirTemp_set: (20.0).toFixed(1),
      coolingAirTemp_meas: (Math.sin(i / 3 + seed) * 3 + 20).toFixed(1),
      
      preHeatingPlate_set: (72.0).toFixed(1),
      preHeatingPlate_meas: (72 + Math.random() * 2 - 1).toFixed(1),
      
      doserHeating_set: (105.0).toFixed(1),
      doserHeating_meas: (105 + Math.random() * 4 - 2).toFixed(1),
      
      nozzleHeating_set: (135.0).toFixed(1),
      nozzleHeating_meas: (135 + Math.random() * 4 - 2).toFixed(1),
      
      preHotAir_set: (260.0).toFixed(1),
      preHotAir_meas: (260 + Math.random() * 10 - 5).toFixed(1),
      
      postHotAir_set: (250.0).toFixed(1),
      postHotAir_meas: (250 + Math.random() * 10 - 5).toFixed(1),
    });
  });
  return data;
};
