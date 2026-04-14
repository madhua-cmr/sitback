export const ROUTES = {
  HOME: '/categories/couches',
  LOGIN: '/login',
  CATEGORIES: '/categories/:categoryId',
  CONFIRM_ORDER: '/confirmOrder',
  PREMIUM: '/premium',
};

export const API_BASE_URL = 'https://jsonmockserver.vercel.app/api/shopping/furniture';

export const CATEGORIES = [
  { id: 'couches', label: 'COUCHES' },
  { id: 'chairs', label: 'CHAIRS' },
];
