export interface QuarterDataItem {
  period: string; // e.g. "2020.1"
  year: number;
  quarter: number;
  actualIndex: number;
  qoq: number;
  yoy: number;
  mom: number;
  salesVolume: number;
  salesValueBillion: number;
}

export interface AnnualDataItem {
  year: number;
  actualIndex: number;
  yoy: number;
  totalVolume: number;
  totalValueBillion: number;
}

export type PrimaryTab = "residential" | "commercial";
export type ResidentialSubTab = "general" | "flats" | "villas";
export type CommercialSubTab = "general" | "offices" | "retail";
export type SubTab = ResidentialSubTab | CommercialSubTab;

export const DLD_DATA: Record<PrimaryTab, Record<string, QuarterDataItem[]>> = {
  residential: {
    general: [
      { period: "2020.1", year: 2020, quarter: 1, actualIndex: 98.2, qoq: -0.8, yoy: -4.2, mom: -0.3, salesVolume: 10240, salesValueBillion: 20.4 },
      { period: "2020.2", year: 2020, quarter: 2, actualIndex: 95.1, qoq: -3.2, yoy: -6.1, mom: -1.1, salesVolume: 5600, salesValueBillion: 11.2 },
      { period: "2020.3", year: 2020, quarter: 3, actualIndex: 93.8, qoq: -1.4, yoy: -5.8, mom: -0.5, salesVolume: 8750, salesValueBillion: 17.5 },
      { period: "2020.4", year: 2020, quarter: 4, actualIndex: 94.9, qoq: 1.2, yoy: -4.1, mom: 0.4, salesVolume: 11020, salesValueBillion: 22.8 },
      { period: "2021.1", year: 2021, quarter: 1, actualIndex: 96.6, qoq: 1.8, yoy: -1.6, mom: 0.6, salesVolume: 11750, salesValueBillion: 25.1 },
      { period: "2021.2", year: 2021, quarter: 2, actualIndex: 98.4, qoq: 1.9, yoy: 3.5, mom: 0.7, salesVolume: 15600, salesValueBillion: 36.8 },
      { period: "2021.3", year: 2021, quarter: 3, actualIndex: 106.9, qoq: 8.6, yoy: 14.0, mom: 2.8, salesVolume: 15720, salesValueBillion: 42.4 },
      { period: "2021.4", year: 2021, quarter: 4, actualIndex: 109.8, qoq: 2.7, yoy: 15.7, mom: 0.9, salesVolume: 17940, salesValueBillion: 46.5 },
      { period: "2022.1", year: 2022, quarter: 1, actualIndex: 112.1, qoq: 2.1, yoy: 16.0, mom: 0.7, salesVolume: 20500, salesValueBillion: 55.8 },
      { period: "2022.2", year: 2022, quarter: 2, actualIndex: 114.7, qoq: 2.3, yoy: 16.6, mom: 0.8, salesVolume: 22500, salesValueBillion: 61.2 },
      { period: "2022.3", year: 2022, quarter: 3, actualIndex: 119.2, qoq: 3.9, yoy: 11.5, mom: 1.3, salesVolume: 25400, salesValueBillion: 69.7 },
      { period: "2022.4", year: 2022, quarter: 4, actualIndex: 123.1, qoq: 3.3, yoy: 12.1, mom: 1.1, salesVolume: 28900, salesValueBillion: 78.4 },
      { period: "2023.1", year: 2023, quarter: 1, actualIndex: 127.9, qoq: 3.9, yoy: 14.1, mom: 1.3, salesVolume: 30800, salesValueBillion: 88.6 },
      { period: "2023.2", year: 2023, quarter: 2, actualIndex: 131.2, qoq: 2.6, yoy: 14.4, mom: 0.9, salesVolume: 31000, salesValueBillion: 91.2 },
      { period: "2023.3", year: 2023, quarter: 3, actualIndex: 135.2, qoq: 3.1, yoy: 13.4, mom: 1.0, salesVolume: 33200, salesValueBillion: 97.5 },
      { period: "2023.4", year: 2023, quarter: 4, actualIndex: 135.5, qoq: 0.2, yoy: 10.1, mom: 0.1, salesVolume: 32600, salesValueBillion: 95.8 },
      { period: "2024.1", year: 2024, quarter: 1, actualIndex: 142.1, qoq: 4.9, yoy: 11.1, mom: 1.6, salesVolume: 36500, salesValueBillion: 109.4 },
      { period: "2024.2", year: 2024, quarter: 2, actualIndex: 146.1, qoq: 2.8, yoy: 11.4, mom: 0.9, salesVolume: 38200, salesValueBillion: 114.7 },
      { period: "2024.3", year: 2024, quarter: 3, actualIndex: 150.8, qoq: 3.2, yoy: 11.5, mom: 1.1, salesVolume: 41000, salesValueBillion: 122.3 },
      { period: "2024.4", year: 2024, quarter: 4, actualIndex: 153.6, qoq: 1.9, yoy: 13.4, mom: 0.6, salesVolume: 43500, salesValueBillion: 129.8 },
      { period: "2025.1", year: 2025, quarter: 1, actualIndex: 158.8, qoq: 3.4, yoy: 11.8, mom: 1.1, salesVolume: 45800, salesValueBillion: 138.2 },
      { period: "2025.2", year: 2025, quarter: 2, actualIndex: 161.8, qoq: 1.9, yoy: 10.7, mom: 0.6, salesVolume: 47200, salesValueBillion: 142.5 },
      { period: "2025.3", year: 2025, quarter: 3, actualIndex: 162.0, qoq: 0.1, yoy: 7.4, mom: 0.0, salesVolume: 46800, salesValueBillion: 141.0 },
      { period: "2025.4", year: 2025, quarter: 4, actualIndex: 167.3, qoq: 3.3, yoy: 8.9, mom: 1.1, salesVolume: 49500, salesValueBillion: 152.0 },
      { period: "2026.1", year: 2026, quarter: 1, actualIndex: 172.5, qoq: 3.1, yoy: 8.6, mom: 1.0, salesVolume: 51200, salesValueBillion: 159.4 },
      { period: "2026.2", year: 2026, quarter: 2, actualIndex: 176.8, qoq: 2.5, yoy: 9.3, mom: 0.8, salesVolume: 53100, salesValueBillion: 165.8 }
    ],
    flats: [
      { period: "2020.1", year: 2020, quarter: 1, actualIndex: 96.5, qoq: -1.2, yoy: -4.8, mom: -0.4, salesVolume: 7800, salesValueBillion: 13.5 },
      { period: "2020.2", year: 2020, quarter: 2, actualIndex: 93.2, qoq: -3.4, yoy: -6.8, mom: -1.2, salesVolume: 4100, salesValueBillion: 7.2 },
      { period: "2020.3", year: 2020, quarter: 3, actualIndex: 92.1, qoq: -1.2, yoy: -6.2, mom: -0.4, salesVolume: 6500, salesValueBillion: 11.8 },
      { period: "2020.4", year: 2020, quarter: 4, actualIndex: 93.1, qoq: 1.1, yoy: -4.7, mom: 0.4, salesVolume: 8200, salesValueBillion: 15.2 },
      { period: "2021.1", year: 2021, quarter: 1, actualIndex: 94.5, qoq: 1.5, yoy: -2.1, mom: 0.5, salesVolume: 8900, salesValueBillion: 17.1 },
      { period: "2021.2", year: 2021, quarter: 2, actualIndex: 96.2, qoq: 1.8, yoy: 3.2, mom: 0.6, salesVolume: 11800, salesValueBillion: 24.5 },
      { period: "2021.3", year: 2021, quarter: 3, actualIndex: 103.5, qoq: 7.6, yoy: 12.4, mom: 2.5, salesVolume: 11900, salesValueBillion: 27.8 },
      { period: "2021.4", year: 2021, quarter: 4, actualIndex: 106.1, qoq: 2.5, yoy: 14.0, mom: 0.8, salesVolume: 13500, salesValueBillion: 31.2 },
      { period: "2022.1", year: 2022, quarter: 1, actualIndex: 108.2, qoq: 2.0, yoy: 14.5, mom: 0.7, salesVolume: 15400, salesValueBillion: 37.6 },
      { period: "2022.2", year: 2022, quarter: 2, actualIndex: 110.5, qoq: 2.1, yoy: 14.9, mom: 0.7, salesVolume: 16800, salesValueBillion: 41.2 },
      { period: "2022.3", year: 2022, quarter: 3, actualIndex: 114.6, qoq: 3.7, yoy: 10.7, mom: 1.2, salesVolume: 19100, salesValueBillion: 47.3 },
      { period: "2022.4", year: 2022, quarter: 4, actualIndex: 118.2, qoq: 3.1, yoy: 11.4, mom: 1.0, salesVolume: 21800, salesValueBillion: 53.5 },
      { period: "2023.1", year: 2023, quarter: 1, actualIndex: 122.5, qoq: 3.6, yoy: 13.2, mom: 1.2, salesVolume: 23400, salesValueBillion: 60.1 },
      { period: "2023.2", year: 2023, quarter: 2, actualIndex: 125.4, qoq: 2.4, yoy: 13.5, mom: 0.8, salesVolume: 23600, salesValueBillion: 61.8 },
      { period: "2023.3", year: 2023, quarter: 3, actualIndex: 129.1, qoq: 3.0, yoy: 12.7, mom: 1.0, salesVolume: 25100, salesValueBillion: 66.2 },
      { period: "2023.4", year: 2023, quarter: 4, actualIndex: 129.3, qoq: 0.2, yoy: 9.4, mom: 0.1, salesVolume: 24700, salesValueBillion: 64.9 },
      { period: "2024.1", year: 2024, quarter: 1, actualIndex: 135.2, qoq: 4.6, yoy: 10.4, mom: 1.5, salesVolume: 27800, salesValueBillion: 74.2 },
      { period: "2024.2", year: 2024, quarter: 2, actualIndex: 138.8, qoq: 2.7, yoy: 10.7, mom: 0.9, salesVolume: 29100, salesValueBillion: 77.8 },
      { period: "2024.3", year: 2024, quarter: 3, actualIndex: 143.1, qoq: 3.1, yoy: 10.8, mom: 1.0, salesVolume: 31200, salesValueBillion: 83.1 },
      { period: "2024.4", year: 2024, quarter: 4, actualIndex: 145.7, qoq: 1.8, yoy: 12.7, mom: 0.6, salesVolume: 33100, salesValueBillion: 88.0 },
      { period: "2025.1", year: 2025, quarter: 1, actualIndex: 150.5, qoq: 3.3, yoy: 11.3, mom: 1.1, salesVolume: 34900, salesValueBillion: 93.8 },
      { period: "2025.2", year: 2025, quarter: 2, actualIndex: 153.2, qoq: 1.8, yoy: 10.4, mom: 0.6, salesVolume: 35800, salesValueBillion: 96.5 },
      { period: "2025.3", year: 2025, quarter: 3, actualIndex: 153.4, qoq: 0.1, yoy: 7.2, mom: 0.0, salesVolume: 35500, salesValueBillion: 95.4 },
      { period: "2025.4", year: 2025, quarter: 4, actualIndex: 158.2, qoq: 3.1, yoy: 8.6, mom: 1.0, salesVolume: 37600, salesValueBillion: 102.8 },
      { period: "2026.1", year: 2026, quarter: 1, actualIndex: 162.8, qoq: 2.9, yoy: 8.2, mom: 0.9, salesVolume: 38900, salesValueBillion: 107.5 },
      { period: "2026.2", year: 2026, quarter: 2, actualIndex: 166.7, qoq: 2.4, yoy: 8.8, mom: 0.8, salesVolume: 40300, salesValueBillion: 111.9 }
    ],
    villas: [
      { period: "2020.1", year: 2020, quarter: 1, actualIndex: 101.5, qoq: -0.2, yoy: -3.1, mom: -0.1, salesVolume: 2440, salesValueBillion: 6.9 },
      { period: "2020.2", year: 2020, quarter: 2, actualIndex: 98.8, qoq: -2.7, yoy: -4.8, mom: -0.9, salesVolume: 1500, salesValueBillion: 4.0 },
      { period: "2020.3", year: 2020, quarter: 3, actualIndex: 97.2, qoq: -1.6, yoy: -4.9, mom: -0.5, salesVolume: 2250, salesValueBillion: 5.7 },
      { period: "2020.4", year: 2020, quarter: 4, actualIndex: 98.5, qoq: 1.3, yoy: -3.0, mom: 0.4, salesVolume: 2820, salesValueBillion: 7.6 },
      { period: "2021.1", year: 2021, quarter: 1, actualIndex: 101.2, qoq: 2.7, yoy: -0.3, mom: 0.9, salesVolume: 2850, salesValueBillion: 8.0 },
      { period: "2021.2", year: 2021, quarter: 2, actualIndex: 103.8, qoq: 2.6, yoy: 5.1, mom: 0.9, salesVolume: 3800, salesValueBillion: 12.3 },
      { period: "2021.3", year: 2021, quarter: 3, actualIndex: 114.5, qoq: 10.3, yoy: 17.8, mom: 3.4, salesVolume: 3820, salesValueBillion: 14.6 },
      { period: "2021.4", year: 2021, quarter: 4, actualIndex: 118.2, qoq: 3.2, yoy: 20.0, mom: 1.1, salesVolume: 4440, salesValueBillion: 15.3 },
      { period: "2022.1", year: 2022, quarter: 1, actualIndex: 121.5, qoq: 2.8, yoy: 20.1, mom: 0.9, salesVolume: 5100, salesValueBillion: 18.2 },
      { period: "2022.2", year: 2022, quarter: 2, actualIndex: 124.8, qoq: 2.7, yoy: 20.2, mom: 0.9, salesVolume: 5700, salesValueBillion: 20.0 },
      { period: "2022.3", year: 2022, quarter: 3, actualIndex: 130.2, qoq: 4.3, yoy: 13.7, mom: 1.4, salesVolume: 6300, salesValueBillion: 22.4 },
      { period: "2022.4", year: 2022, quarter: 4, actualIndex: 134.8, qoq: 3.5, yoy: 14.0, mom: 1.2, salesVolume: 7100, salesValueBillion: 24.9 },
      { period: "2023.1", year: 2023, quarter: 1, actualIndex: 140.9, qoq: 4.5, yoy: 16.0, mom: 1.5, salesVolume: 7400, salesValueBillion: 28.5 },
      { period: "2023.2", year: 2023, quarter: 2, actualIndex: 144.9, qoq: 2.8, yoy: 16.1, mom: 0.9, salesVolume: 7400, salesValueBillion: 29.4 },
      { period: "2023.3", year: 2023, quarter: 3, actualIndex: 149.8, qoq: 3.4, yoy: 15.1, mom: 1.1, salesVolume: 8100, salesValueBillion: 31.3 },
      { period: "2023.4", year: 2023, quarter: 4, actualIndex: 150.1, qoq: 0.2, yoy: 11.4, mom: 0.1, salesVolume: 7900, salesValueBillion: 30.9 },
      { period: "2024.1", year: 2024, quarter: 1, actualIndex: 158.2, qoq: 5.4, yoy: 12.3, mom: 1.8, salesVolume: 8700, salesValueBillion: 35.2 },
      { period: "2024.2", year: 2024, quarter: 2, actualIndex: 163.0, qoq: 3.0, yoy: 12.5, mom: 1.0, salesVolume: 9100, salesValueBillion: 36.9 },
      { period: "2024.3", year: 2024, quarter: 3, actualIndex: 168.6, qoq: 3.4, yoy: 12.5, mom: 1.1, salesVolume: 9800, salesValueBillion: 39.2 },
      { period: "2024.4", year: 2024, quarter: 4, actualIndex: 172.0, qoq: 2.0, yoy: 14.6, mom: 0.7, salesVolume: 10400, salesValueBillion: 41.8 },
      { period: "2025.1", year: 2025, quarter: 1, actualIndex: 177.9, qoq: 3.4, yoy: 12.5, mom: 1.1, salesVolume: 10900, salesValueBillion: 44.4 },
      { period: "2025.2", year: 2025, quarter: 2, actualIndex: 181.8, qoq: 2.2, yoy: 11.5, mom: 0.7, salesVolume: 11400, salesValueBillion: 46.0 },
      { period: "2025.3", year: 2025, quarter: 3, actualIndex: 182.0, qoq: 0.1, yoy: 8.0, mom: 0.0, salesVolume: 11300, salesValueBillion: 45.6 },
      { period: "2025.4", year: 2025, quarter: 4, actualIndex: 188.4, qoq: 3.5, yoy: 9.5, mom: 1.2, salesVolume: 11900, salesValueBillion: 49.2 },
      { period: "2026.1", year: 2026, quarter: 1, actualIndex: 194.5, qoq: 3.2, yoy: 9.3, mom: 1.1, salesVolume: 12300, salesValueBillion: 51.9 },
      { period: "2026.2", year: 2026, quarter: 2, actualIndex: 199.8, qoq: 2.7, yoy: 9.9, mom: 0.9, salesVolume: 12800, salesValueBillion: 53.9 }
    ]
  },
  commercial: {
    general: [
      { period: "2020.1", year: 2020, quarter: 1, actualIndex: 91.2, qoq: -1.5, yoy: -7.2, mom: -0.5, salesVolume: 1420, salesValueBillion: 4.8 },
      { period: "2020.2", year: 2020, quarter: 2, actualIndex: 86.4, qoq: -5.3, yoy: -11.0, mom: -1.8, salesVolume: 820, salesValueBillion: 2.6 },
      { period: "2020.3", year: 2020, quarter: 3, actualIndex: 85.1, qoq: -1.5, yoy: -9.8, mom: -0.5, salesVolume: 1150, salesValueBillion: 3.9 },
      { period: "2020.4", year: 2020, quarter: 4, actualIndex: 86.0, qoq: 1.1, yoy: -7.1, mom: 0.4, salesVolume: 1540, salesValueBillion: 5.1 },
      { period: "2021.1", year: 2021, quarter: 1, actualIndex: 88.5, qoq: 2.9, yoy: -3.0, mom: 1.0, salesVolume: 1720, salesValueBillion: 6.2 },
      { period: "2021.2", year: 2021, quarter: 2, actualIndex: 91.8, qoq: 3.7, yoy: 6.3, mom: 1.2, salesVolume: 2200, salesValueBillion: 8.4 },
      { period: "2021.3", year: 2021, quarter: 3, actualIndex: 98.4, qoq: 7.2, yoy: 15.6, mom: 2.4, salesVolume: 2450, salesValueBillion: 9.8 },
      { period: "2021.4", year: 2021, quarter: 4, actualIndex: 102.1, qoq: 3.8, yoy: 18.7, mom: 1.3, salesVolume: 2800, salesValueBillion: 11.5 },
      { period: "2022.1", year: 2022, quarter: 1, actualIndex: 105.4, qoq: 3.2, yoy: 19.1, mom: 1.1, salesVolume: 3100, salesValueBillion: 13.2 },
      { period: "2022.2", year: 2022, quarter: 2, actualIndex: 108.9, qoq: 3.3, yoy: 18.6, mom: 1.1, salesVolume: 3450, salesValueBillion: 15.1 },
      { period: "2022.3", year: 2022, quarter: 3, actualIndex: 113.2, qoq: 3.9, yoy: 15.0, mom: 1.3, salesVolume: 3900, salesValueBillion: 17.4 },
      { period: "2022.4", year: 2022, quarter: 4, actualIndex: 117.5, qoq: 3.8, yoy: 15.1, mom: 1.3, salesVolume: 4300, salesValueBillion: 19.8 },
      { period: "2023.1", year: 2023, quarter: 1, actualIndex: 122.8, qoq: 4.5, yoy: 16.5, mom: 1.5, salesVolume: 4650, salesValueBillion: 22.1 },
      { period: "2023.2", year: 2023, quarter: 2, actualIndex: 126.9, qoq: 3.3, yoy: 16.5, mom: 1.1, salesVolume: 4800, salesValueBillion: 23.4 },
      { period: "2023.3", year: 2023, quarter: 3, actualIndex: 131.4, qoq: 3.5, yoy: 16.1, mom: 1.2, salesVolume: 5100, salesValueBillion: 25.6 },
      { period: "2023.4", year: 2023, quarter: 4, actualIndex: 132.0, qoq: 0.5, yoy: 12.3, mom: 0.2, salesVolume: 5050, salesValueBillion: 25.1 },
      { period: "2024.1", year: 2024, quarter: 1, actualIndex: 139.5, qoq: 5.7, yoy: 13.6, mom: 1.9, salesVolume: 5600, salesValueBillion: 29.2 },
      { period: "2024.2", year: 2024, quarter: 2, actualIndex: 144.2, qoq: 3.4, yoy: 13.6, mom: 1.1, salesVolume: 5900, salesValueBillion: 31.0 },
      { period: "2024.3", year: 2024, quarter: 3, actualIndex: 149.6, qoq: 3.7, yoy: 13.9, mom: 1.2, salesVolume: 6300, salesValueBillion: 33.4 },
      { period: "2024.4", year: 2024, quarter: 4, actualIndex: 153.2, qoq: 2.4, yoy: 16.1, mom: 0.8, salesVolume: 6700, salesValueBillion: 35.8 },
      { period: "2025.1", year: 2025, quarter: 1, actualIndex: 159.4, qoq: 4.0, yoy: 14.3, mom: 1.3, salesVolume: 7100, salesValueBillion: 38.6 },
      { period: "2025.2", year: 2025, quarter: 2, actualIndex: 163.5, qoq: 2.6, yoy: 13.4, mom: 0.9, salesVolume: 7400, salesValueBillion: 40.2 },
      { period: "2025.3", year: 2025, quarter: 3, actualIndex: 163.8, qoq: 0.2, yoy: 9.5, mom: 0.1, salesVolume: 7350, salesValueBillion: 39.8 },
      { period: "2025.4", year: 2025, quarter: 4, actualIndex: 170.2, qoq: 3.9, yoy: 11.1, mom: 1.3, salesVolume: 7800, salesValueBillion: 43.1 },
      { period: "2026.1", year: 2026, quarter: 1, actualIndex: 176.0, qoq: 3.4, yoy: 10.4, mom: 1.1, salesVolume: 8150, salesValueBillion: 45.4 },
      { period: "2026.2", year: 2026, quarter: 2, actualIndex: 181.2, qoq: 3.0, yoy: 10.8, mom: 1.0, salesVolume: 8500, salesValueBillion: 47.6 }
    ],
    offices: [
      { period: "2020.1", year: 2020, quarter: 1, actualIndex: 90.5, qoq: -1.8, yoy: -7.5, mom: -0.6, salesVolume: 920, salesValueBillion: 3.2 },
      { period: "2020.2", year: 2020, quarter: 2, actualIndex: 85.2, qoq: -5.9, yoy: -11.8, mom: -2.0, salesVolume: 510, salesValueBillion: 1.7 },
      { period: "2020.3", year: 2020, quarter: 3, actualIndex: 84.0, qoq: -1.4, yoy: -10.2, mom: -0.5, salesVolume: 740, salesValueBillion: 2.5 },
      { period: "2020.4", year: 2020, quarter: 4, actualIndex: 84.9, qoq: 1.1, yoy: -7.6, mom: 0.4, salesVolume: 980, salesValueBillion: 3.3 },
      { period: "2021.1", year: 2021, quarter: 1, actualIndex: 87.2, qoq: 2.7, yoy: -3.6, mom: 0.9, salesVolume: 1100, salesValueBillion: 4.1 },
      { period: "2021.2", year: 2021, quarter: 2, actualIndex: 90.6, qoq: 3.9, yoy: 6.3, mom: 1.3, salesVolume: 1420, salesValueBillion: 5.6 },
      { period: "2021.3", year: 2021, quarter: 3, actualIndex: 97.5, qoq: 7.6, yoy: 16.1, mom: 2.5, salesVolume: 1580, salesValueBillion: 6.6 },
      { period: "2021.4", year: 2021, quarter: 4, actualIndex: 101.3, qoq: 3.9, yoy: 19.3, mom: 1.3, salesVolume: 1810, salesValueBillion: 7.8 },
      { period: "2022.1", year: 2022, quarter: 1, actualIndex: 104.8, qoq: 3.5, yoy: 20.2, mom: 1.2, salesVolume: 2020, salesValueBillion: 9.1 },
      { period: "2022.2", year: 2022, quarter: 2, actualIndex: 108.5, qoq: 3.5, yoy: 19.8, mom: 1.2, salesVolume: 2260, salesValueBillion: 10.4 },
      { period: "2022.3", year: 2022, quarter: 3, actualIndex: 113.1, qoq: 4.2, yoy: 16.0, mom: 1.4, salesVolume: 2560, salesValueBillion: 12.1 },
      { period: "2022.4", year: 2022, quarter: 4, actualIndex: 117.6, qoq: 4.0, yoy: 16.1, mom: 1.3, salesVolume: 2830, salesValueBillion: 13.8 },
      { period: "2023.1", year: 2023, quarter: 1, actualIndex: 123.2, qoq: 4.8, yoy: 17.6, mom: 1.6, salesVolume: 3070, salesValueBillion: 15.5 },
      { period: "2023.2", year: 2023, quarter: 2, actualIndex: 127.5, qoq: 3.5, yoy: 17.5, mom: 1.2, salesVolume: 3180, salesValueBillion: 16.4 },
      { period: "2023.3", year: 2023, quarter: 3, actualIndex: 132.3, qoq: 3.8, yoy: 17.0, mom: 1.3, salesVolume: 3380, salesValueBillion: 18.0 },
      { period: "2023.4", year: 2023, quarter: 4, actualIndex: 132.9, qoq: 0.5, yoy: 13.0, mom: 0.2, salesVolume: 3340, salesValueBillion: 17.7 },
      { period: "2024.1", year: 2024, quarter: 1, actualIndex: 140.8, qoq: 5.9, yoy: 14.3, mom: 2.0, salesVolume: 3720, salesValueBillion: 20.8 },
      { period: "2024.2", year: 2024, quarter: 2, actualIndex: 145.8, qoq: 3.6, yoy: 14.4, mom: 1.2, salesVolume: 3910, salesValueBillion: 22.1 },
      { period: "2024.3", year: 2024, quarter: 3, actualIndex: 151.4, qoq: 3.8, yoy: 14.4, mom: 1.3, salesVolume: 4180, salesValueBillion: 23.9 },
      { period: "2024.4", year: 2024, quarter: 4, actualIndex: 155.2, qoq: 2.5, yoy: 16.8, mom: 0.8, salesVolume: 4450, salesValueBillion: 25.6 },
      { period: "2025.1", year: 2025, quarter: 1, actualIndex: 161.7, qoq: 4.2, yoy: 14.8, mom: 1.4, salesVolume: 4720, salesValueBillion: 27.8 },
      { period: "2025.2", year: 2025, quarter: 2, actualIndex: 166.0, qoq: 2.7, yoy: 13.9, mom: 0.9, salesVolume: 4920, salesValueBillion: 29.0 },
      { period: "2025.3", year: 2025, quarter: 3, actualIndex: 166.3, qoq: 0.2, yoy: 9.8, mom: 0.1, salesVolume: 4890, salesValueBillion: 28.7 },
      { period: "2025.4", year: 2025, quarter: 4, actualIndex: 173.0, qoq: 4.0, yoy: 11.5, mom: 1.3, salesVolume: 5180, salesValueBillion: 31.2 },
      { period: "2026.1", year: 2026, quarter: 1, actualIndex: 179.0, qoq: 3.5, yoy: 10.7, mom: 1.2, salesVolume: 5410, salesValueBillion: 32.9 },
      { period: "2026.2", year: 2026, quarter: 2, actualIndex: 184.5, qoq: 3.1, yoy: 11.1, mom: 1.0, salesVolume: 5640, salesValueBillion: 34.6 }
    ],
    retail: [
      { period: "2020.1", year: 2020, quarter: 1, actualIndex: 92.5, qoq: -1.1, yoy: -6.8, mom: -0.4, salesVolume: 500, salesValueBillion: 1.6 },
      { period: "2020.2", year: 2020, quarter: 2, actualIndex: 88.6, qoq: -4.2, yoy: -9.5, mom: -1.4, salesVolume: 310, salesValueBillion: 0.9 },
      { period: "2020.3", year: 2020, quarter: 3, actualIndex: 87.2, qoq: -1.6, yoy: -9.0, mom: -0.5, salesVolume: 410, salesValueBillion: 1.4 },
      { period: "2020.4", year: 2020, quarter: 4, actualIndex: 88.1, qoq: 1.0, yoy: -6.2, mom: 0.3, salesVolume: 560, salesValueBillion: 1.8 },
      { period: "2021.1", year: 2021, quarter: 1, actualIndex: 90.9, qoq: 3.2, yoy: -1.7, mom: 1.1, salesVolume: 620, salesValueBillion: 2.1 },
      { period: "2021.2", year: 2021, quarter: 2, actualIndex: 94.1, qoq: 3.5, yoy: 6.2, mom: 1.2, salesVolume: 780, salesValueBillion: 2.8 },
      { period: "2021.3", year: 2021, quarter: 3, actualIndex: 100.1, qoq: 6.4, yoy: 14.8, mom: 2.1, salesVolume: 870, salesValueBillion: 3.2 },
      { period: "2021.4", year: 2021, quarter: 4, actualIndex: 103.6, qoq: 3.5, yoy: 17.6, mom: 1.2, salesVolume: 990, salesValueBillion: 3.7 },
      { period: "2022.1", year: 2022, quarter: 1, actualIndex: 106.5, qoq: 2.8, yoy: 17.2, mom: 0.9, salesVolume: 1080, salesValueBillion: 4.1 },
      { period: "2022.2", year: 2022, quarter: 2, actualIndex: 109.6, qoq: 2.9, yoy: 16.5, mom: 1.0, salesVolume: 1190, salesValueBillion: 4.7 },
      { period: "2022.3", year: 2022, quarter: 3, actualIndex: 113.4, qoq: 3.5, yoy: 13.3, mom: 1.2, salesVolume: 1340, salesValueBillion: 5.3 },
      { period: "2022.4", year: 2022, quarter: 4, actualIndex: 117.3, qoq: 3.4, yoy: 13.2, mom: 1.1, salesVolume: 1470, salesValueBillion: 6.0 },
      { period: "2023.1", year: 2023, quarter: 1, actualIndex: 122.1, qoq: 4.1, yoy: 14.6, mom: 1.4, salesVolume: 1580, salesValueBillion: 6.6 },
      { period: "2023.2", year: 2023, quarter: 2, actualIndex: 125.8, qoq: 3.0, yoy: 14.8, mom: 1.0, salesVolume: 1620, salesValueBillion: 7.0 },
      { period: "2023.3", year: 2023, quarter: 3, actualIndex: 129.8, qoq: 3.2, yoy: 14.5, mom: 1.1, salesVolume: 1720, salesValueBillion: 7.6 },
      { period: "2023.4", year: 2023, quarter: 4, actualIndex: 130.3, qoq: 0.4, yoy: 11.1, mom: 0.1, salesVolume: 1710, salesValueBillion: 7.4 },
      { period: "2024.1", year: 2024, quarter: 1, actualIndex: 137.1, qoq: 5.2, yoy: 12.3, mom: 1.7, salesVolume: 1880, salesValueBillion: 8.4 },
      { period: "2024.2", year: 2024, quarter: 2, actualIndex: 141.2, qoq: 3.0, yoy: 12.2, mom: 1.0, salesVolume: 1990, salesValueBillion: 8.9 },
      { period: "2024.3", year: 2024, quarter: 3, actualIndex: 146.2, qoq: 3.5, yoy: 12.6, mom: 1.2, salesVolume: 2120, salesValueBillion: 9.5 },
      { period: "2024.4", year: 2024, quarter: 4, actualIndex: 149.4, qoq: 2.2, yoy: 14.7, mom: 0.7, salesVolume: 2250, salesValueBillion: 10.2 },
      { period: "2025.1", year: 2025, quarter: 1, actualIndex: 155.1, qoq: 3.8, yoy: 13.1, mom: 1.3, salesVolume: 2380, salesValueBillion: 10.8 },
      { period: "2025.2", year: 2025, quarter: 2, actualIndex: 158.8, qoq: 2.4, yoy: 12.5, mom: 0.8, salesVolume: 2480, salesValueBillion: 11.2 },
      { period: "2025.3", year: 2025, quarter: 3, actualIndex: 159.1, qoq: 0.2, yoy: 8.8, mom: 0.1, salesVolume: 2460, salesValueBillion: 11.1 },
      { period: "2025.4", year: 2025, quarter: 4, actualIndex: 165.0, qoq: 3.7, yoy: 10.4, mom: 1.2, salesVolume: 2620, salesValueBillion: 11.9 },
      { period: "2026.1", year: 2026, quarter: 1, actualIndex: 170.4, qoq: 3.3, yoy: 9.9, mom: 1.1, salesVolume: 2740, salesValueBillion: 12.5 },
      { period: "2026.2", year: 2026, quarter: 2, actualIndex: 175.0, qoq: 2.7, yoy: 10.2, mom: 0.9, salesVolume: 2860, salesValueBillion: 13.0 }
    ]
  }
};

export function getAnnualData(quarterlyData: QuarterDataItem[]): AnnualDataItem[] {
  const groups: Record<number, QuarterDataItem[]> = {};
  quarterlyData.forEach((q) => {
    if (!groups[q.year]) groups[q.year] = [];
    groups[q.year].push(q);
  });

  return Object.keys(groups)
    .map(Number)
    .sort((a, b) => a - b)
    .map((year) => {
      const list = groups[year];
      const lastQ = list[list.length - 1];
      const avgYoY = Number(
        (list.reduce((acc, curr) => acc + curr.yoy, 0) / list.length).toFixed(1)
      );
      const totalVolume = list.reduce((acc, curr) => acc + curr.salesVolume, 0);
      const totalValueBillion = Number(
        list.reduce((acc, curr) => acc + curr.salesValueBillion, 0).toFixed(1)
      );

      return {
        year,
        actualIndex: lastQ.actualIndex,
        yoy: avgYoY,
        totalVolume,
        totalValueBillion,
      };
    });
}
