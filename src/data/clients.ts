export interface Client {
  image: string;
  name: string;
  description: string;
}

export const clients: Client[] = [
  { image: 'client-1.jpg', name: 'EWE', description: 'Leading provider of gas and energy in Germany' },
  { image: 'client-2.jpg', name: 'PGNiG', description: 'Leading provider of gas and energy in Poland' },
  { image: 'client-3.jpg', name: 'PKO Bank Polski', description: 'Biggest Polish bank' },
  { image: 'client-4.jpg', name: 'Vervis', description: 'Polish provider of energy for big and medium companies' },
  { image: 'client-5.jpg', name: 'Elektrix', description: 'European provider of gas and energy' },
  { image: 'client-6.jpg', name: 'Ministerstwo Finansów', description: 'Polish Ministry of Finance' },
  { image: 'client-7.jpg', name: 'PSG', description: 'Leading distributor of gas in Poland' },
  { image: 'client-8.jpg', name: 'Nestle', description: "The world's largest, most diversified food and beverages company" },
  { image: 'client-9.jpg', name: 'Green', description: 'Polish provider of gas and energy' },
];
