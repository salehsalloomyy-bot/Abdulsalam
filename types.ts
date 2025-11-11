
export type View = 'dashboard' | 'pos' | 'inventory' | 'hr' | 'analytics';
export type Language = 'en' | 'ar';

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  department: Department;
  price: number;
  stock: number;
  minStock: number;
  expiryDate: string; // ISO 8601 format
  barcode: string;
}

export type Department = 'Fruits' | 'Vegetables' | 'Refrigerated' | 'Meats' | 'Bakery';

export interface Employee {
  id: number;
  name: string;
  role: 'Manager' | 'Cashier' | 'Stocker' | 'Department Head';
  department: Department | 'General';
  shift: 'Morning' | 'Evening';
  attendance: { date: string; status: 'Present' | 'Absent' | 'Late' }[];
}

export interface Sale {
  id: string;
  date: string; // ISO 8601 format
  items: { productId: string; quantity: number; price: number }[];
  total: number;
  paymentMethod: 'Cash' | 'Mada' | 'Visa' | 'Apple Pay';
  cashierId: number;
}

export interface Translation {
  [key: string]: string;
}

export interface Translations {
  en: Translation;
  ar: Translation;
}

export type TFunction = (key: keyof Translations['en']) => string;
