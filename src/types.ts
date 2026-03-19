import React from 'react';

export interface User {
  name: string;
  level: number;
  tier: 'PREMIUM' | 'RARE' | 'ELITE';
  westies: number;
  id: string;
}

export interface Transaction {
  id: string;
  location: string;
  date: string;
  amount: number;
  type: 'Gained' | 'Spent';
  icon: string;
}

export interface Challenge {
  id: string;
  title: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  reward: number;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  lab: string;
  received: number;
  target: number;
  daysLeft: number;
  hoursLeft: number;
  minsLeft: number;
  image: string;
  reward: {
    tier: string;
    title: string;
    description: string;
    image: string;
  };
}

export interface MarketItem {
  id: string;
  name: string;
  size: string;
  price: number;
  image: string;
  verified: boolean;
}

export interface Event {
  id: string;
  title: string;
  type: 'FEATURED HUNT' | 'BIG SALE' | 'LIVE';
  date: string;
  location?: string;
  image: string;
  icon: string;
}

export interface Association {
  id: string;
  name: string;
  description: string;
  logo: string;
}
