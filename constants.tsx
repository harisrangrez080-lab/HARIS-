
import { Service } from './types';

export const SERVICES: Service[] = [
  { 
    id: '1', 
    title: 'Aadhaar', 
    waitTime: 'Calculating...', 
    statusColor: 'orange', 
    icon: 'credit_card', 
    currentQueue: 0, 
    activeCounters: 3,
    processingTimeMinutes: 17 
  },
  { 
    id: '2', 
    title: 'License', 
    waitTime: 'Calculating...', 
    statusColor: 'red', 
    icon: 'directions_car', 
    currentQueue: 0, 
    activeCounters: 2,
    processingTimeMinutes: 35 
  },
  { 
    id: '7', 
    title: 'Income/Caste', 
    waitTime: 'Calculating...', 
    statusColor: 'green', 
    icon: 'file_text', 
    currentQueue: 0, 
    activeCounters: 3,
    processingTimeMinutes: 15 
  },
  { 
    id: '3', 
    title: 'Property Tax', 
    waitTime: 'Calculating...', 
    statusColor: 'green', 
    icon: 'home', 
    currentQueue: 0, 
    activeCounters: 2,
    processingTimeMinutes: 10 
  },
  { 
    id: '4', 
    title: 'Passport', 
    waitTime: 'Calculating...', 
    statusColor: 'red', 
    icon: 'book', 
    currentQueue: 0, 
    activeCounters: 4,
    processingTimeMinutes: 45 
  },
  { 
    id: '6', 
    title: 'Vaccine', 
    waitTime: 'Calculating...', 
    statusColor: 'orange', 
    icon: 'local_hospital', 
    currentQueue: 0, 
    activeCounters: 2,
    processingTimeMinutes: 12 
  },
  { 
    id: '8', 
    title: 'Ration Card', 
    waitTime: 'Calculating...', 
    statusColor: 'green', 
    icon: 'shopping_basket', 
    currentQueue: 0, 
    activeCounters: 2,
    processingTimeMinutes: 20 
  },
  { 
    id: '9', 
    title: 'Birth Certificate', 
    waitTime: 'Calculating...', 
    statusColor: 'green', 
    icon: 'baby', 
    currentQueue: 0, 
    activeCounters: 1,
    processingTimeMinutes: 15 
  },
  { 
    id: '10', 
    title: 'Water Bill', 
    waitTime: 'Calculating...', 
    statusColor: 'green', 
    icon: 'droplets', 
    currentQueue: 0, 
    activeCounters: 1,
    processingTimeMinutes: 8 
  },
  { 
    id: '11', 
    title: 'Electricity Bill', 
    waitTime: 'Calculating...', 
    statusColor: 'green', 
    icon: 'zap', 
    currentQueue: 0, 
    activeCounters: 2,
    processingTimeMinutes: 10 
  },
  { 
    id: '12', 
    title: 'PAN Card', 
    waitTime: 'Calculating...', 
    statusColor: 'orange', 
    icon: 'id_card', 
    currentQueue: 0, 
    activeCounters: 3,
    processingTimeMinutes: 20 
  },
  { 
    id: '13', 
    title: 'Voter ID', 
    waitTime: 'Calculating...', 
    statusColor: 'red', 
    icon: 'vote', 
    currentQueue: 0, 
    activeCounters: 2,
    processingTimeMinutes: 25 
  },
  { 
    id: '14', 
    title: 'Marriage Reg.', 
    waitTime: 'Calculating...', 
    statusColor: 'green', 
    icon: 'heart', 
    currentQueue: 0, 
    activeCounters: 1,
    processingTimeMinutes: 30 
  },
  { 
    id: '15', 
    title: 'Trade License', 
    waitTime: 'Calculating...', 
    statusColor: 'orange', 
    icon: 'briefcase', 
    currentQueue: 0, 
    activeCounters: 2,
    processingTimeMinutes: 40 
  },
  { 
    id: '16', 
    title: 'Senior Citizen Card', 
    waitTime: 'Calculating...', 
    statusColor: 'green', 
    icon: 'users', 
    currentQueue: 0, 
    activeCounters: 1,
    processingTimeMinutes: 15 
  }
];

export const COLORS = {
  navy: '#000080',
  saffron: '#FF9933',
  green: '#138808',
  white: '#FFFFFF',
  background: '#FFFFFF',
  status: {
    green: { bg: 'bg-green-100', text: 'text-green-700' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-700' },
    red: { bg: 'bg-red-100', text: 'text-red-700' },
  }
};
