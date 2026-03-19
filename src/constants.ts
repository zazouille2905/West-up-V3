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
    image: 'https://images.unsplash.com/photo-1522336572018-3bcd757fd450?auto=format&fit=crop&q=80&w=800',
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

export const MOCK_INVENTORY: Record<string, MarketItem[]> = {
  'nike': [
    {
      id: 'n1',
      name: 'Nike Tech Fleece Hoodie',
      size: 'Size M',
      price: 85,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400',
      verified: true
    },
    {
      id: 'n2',
      name: 'Nike Air Jordan 1 Low',
      size: 'Size 43',
      price: 110,
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=400',
      verified: true
    },
    {
      id: 'n3',
      name: 'Nike Sportswear Jacket',
      size: 'Size L',
      price: 120,
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=400',
      verified: true
    }
  ],
  'zara': [
    {
      id: 'z1',
      name: 'Zara Oversized Coat',
      size: 'Size L',
      price: 75,
      image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=400',
      verified: false
    },
    {
      id: 'z2',
      name: 'Zara Slim Fit Suit',
      size: 'Size 50',
      price: 140,
      image: 'https://images.unsplash.com/photo-1594932224828-b4b059b6f6ee?auto=format&fit=crop&q=80&w=400',
      verified: false
    },
    {
      id: 'z3',
      name: 'Zara Leather Boots',
      size: 'Size 42',
      price: 95,
      image: 'https://images.unsplash.com/photo-1520639889313-7272a74b1c73?auto=format&fit=crop&q=80&w=400',
      verified: false
    }
  ]
};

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

export const MOCK_LEADERBOARD = [
  { id: '1', name: 'Vortex_Elite', rank: '01', tier: 'WEST MASTER', points: 88290, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyJalACfeYNBec6N0uxVyasn3OnMAopCC6VrPYx3PJB9eN0f2x5wvFIMwSrqkwuGtAB8IxXUxNvS3m3sBq7FJsn2UbwoQEpOzVnz7NaSBO-tvGSb4FVGvXWEysMe7UhqPIJIA2C7gdcCs7qiQEPV96oTZDwQryn0SUSkalLojeuxAyPzfi357AG6OiAfRWQnWV_HFSZw5zXa3ySe5XisX2CS6WOtz7gVnp536e86XcnhWAc_hmWnxvH1JJKyEPo65NF4C_v_giKKY', isGold: true },
  { id: '2', name: 'Luna_Cyber', rank: '02', tier: 'ELITE PRO', points: 76400, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlVyFbbiffe7n3XUdM8FX1Wk5iDXmStjROrOehvKR4OBzpuK9u5vzBVnOpcDgzOn8zG7np3rdUJo5KMHE64MJJF0A6C2f3Nenw9XK9kPNAnWaD2tMrkcqwEPRPH5BztXxrVGvQq1ZuesSigoK74F9O6hOTiWMZ3vLq9LDw1SRRsluVBTDbBpepXOqVj2gutbZH954rHr4b9zk329YL1XwaL9RMl3iMH8lKxjAJ322RVgc1XrBDjNIOUST3IIYyamvW3oHe040s72c' },
  { id: '3', name: 'K0smos_99', rank: '03', tier: 'ELITE PRO', points: 72120, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmVClIW8wGXcnvx6Cg5aMQEd-w9ZQWVHhuTJ8XVMQtCijq_sZLu-ST9X0CQ7FU8nfFZu9b7VCNg0wIftVhrKLz5xaBjhoFN2xxkjpAE5p4VITWt_u6iOEpb3ZuU-AEndz_1F8BwYDZzq9B9sNpmldllgcMtuKSU-pwhFakIX_4V3U2RTPS9aVxv-GKZa6M33LQsM3ljvzazKq_XAxKjZDVizQzxkzuJ9YIWzyQXZRpCkLCsD47hx2vASoZnVNygYTRoVbkN-7MWtU' },
];

export const MOCK_FRIENDS = [
  { id: '1', name: 'Marcus_Zero', rank: '01', tier: 'ELITE PRO', points: 18920, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3Na9oF-z8e5HAAOQ8W_zXdO5r9snqRVzKHTaq9wBBW-i9_UR0ixi45dqBUMJm21T_tHxMFxTW_oiQb1Oz8CjVMdjmMAQtKU1NuMvbUQJC4x5wTs3mlHiF0VBsMRu8zkRIqMLh96V9qUAb7RRfTnJ6NdwQZzR9tqyNEEgLuNUvMUE-y0N88evwa0cHQM24Ep264M0upjxFi6WnBeTz-jwXeVCCsV-Ziy4ysrRhdICDxskWBTzspqguMUBtdYnAkDIMv-ugNFb_wfs', isGold: true },
  { id: '2', name: 'Sarah_K', rank: '03', tier: 'SILVER MASTER', points: 9800, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBi9yAT-Lrsa2dRfMh4kytpuieTjfkgF050P7JSDfwvd2xun4FNWcFVrPMNJQ8hhosKCDlLZRhxVJgcmP-K2Gj07YvZbZEETq3h3OCynDpZhJ_XaDMHYhCodIiAumwPfrUns9VIgyd5YBalftSuhK1xTQ9lvcZ30QeEADzYOuveVaPwh7vpuXKrC6FfMiz3peSe7ldP-DT6WDO1uorDKh3j9YDXTv4CC8EYE4NQzQ0CisP2yCCjzfhIPbHwIq3YdHWbyJMjFtgBFOI' },
];
