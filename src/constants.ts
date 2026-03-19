import { User, Transaction, Challenge, Project, MarketItem, Event, Association } from './types';

export const MOCK_USER: User = {
  name: 'Zazouille',
  level: 18,
  tier: 'ELITE',
  westies: 12500,
  id: '#WP-00812-ZZ-24'
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    location: 'Westfield London',
    date: 'Today, 2:45 PM',
    amount: 450,
    type: 'Gained',
    icon: 'shopping_bag'
  },
  {
    id: '2',
    location: 'Artisan Coffee Co.',
    date: 'Yesterday, 11:20 AM',
    amount: 85,
    type: 'Gained',
    icon: 'local_cafe'
  },
  {
    id: '3',
    location: 'Vue Cinema Elite Access',
    date: 'Oct 24, 8:15 PM',
    amount: 1200,
    type: 'Gained',
    icon: 'confirmation_number'
  }
];

export const MOCK_CHALLENGES: Challenge[] = [
  {
    id: '1',
    title: 'Find the Golden Egg',
    difficulty: 'EASY',
    reward: 100,
    icon: 'egg'
  },
  {
    id: '2',
    title: 'Scan 5 QR Codes',
    difficulty: 'MEDIUM',
    reward: 300,
    icon: 'qr_code_scanner'
  },
  {
    id: '3',
    title: 'Complete the Maze',
    difficulty: 'HARD',
    reward: 1000,
    icon: 'map'
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'The Future of',
    subtitle: 'Sustainable Fabrics',
    lab: 'Innovation Lab #042',
    received: 450000,
    target: 1000000,
    daysLeft: 5,
    hoursLeft: 14,
    minsLeft: 22,
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4628c9757?auto=format&fit=crop&q=80&w=800',
    reward: {
      tier: 'Elite Tier',
      title: 'Exclusive Nike Air Tech Hoodie',
      description: 'Engineered with next-gen zero-waste fiber technology.',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400'
    }
  }
];

export const MOCK_MARKET_ITEMS: MarketItem[] = [
  {
    id: '1',
    name: 'Nike Air Max Red',
    size: 'Size 44',
    price: 240,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: '2',
    name: 'Supreme Box Logo',
    size: 'Size L',
    price: 550,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: '3',
    name: 'Yeezy Boost 350',
    size: 'Size 42',
    price: 310,
    image: 'https://images.unsplash.com/photo-1586525198428-225f6f12cff5?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: '4',
    name: 'Off-White Bomber',
    size: 'Size M',
    price: 890,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=400',
    verified: true
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Westie Hunt - La Défense',
    type: 'FEATURED HUNT',
    date: 'Monday, April 6, 2026',
    image: 'https://images.unsplash.com/photo-1539418561314-565804e349c0?auto=format&fit=crop&q=80&w=800',
    icon: 'egg'
  },
  {
    id: '2',
    title: 'Destockage - La Défense',
    type: 'BIG SALE',
    date: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    icon: 'shopping_bag'
  }
];

export const MOCK_ASSOCIATIONS: Association[] = [
  {
    id: '1',
    name: 'Secours Populaire',
    description: 'Aide aux personnes en situation de précarité.',
    logo: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '2',
    name: 'Restos du Cœur',
    description: 'Distribution de repas aux plus démunis.',
    logo: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '3',
    name: 'Croix-Rouge',
    description: 'Action humanitaire et secourisme.',
    logo: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb8?auto=format&fit=crop&q=80&w=200'
  }
];
