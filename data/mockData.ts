
import { Product, Employee, Sale } from '../types';

const today = new Date();
const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const mockProducts: Product[] = [
  { id: 'p1', name: 'Apple', nameAr: 'تفاح', department: 'Fruits', price: 5.50, stock: 150, minStock: 20, expiryDate: addDays(today, 14).toISOString(), barcode: '628100000001' },
  { id: 'p2', name: 'Milk', nameAr: 'حليب', department: 'Refrigerated', price: 6.00, stock: 80, minStock: 15, expiryDate: addDays(today, 7).toISOString(), barcode: '628100000002' },
  { id: 'p3', name: 'Bread', nameAr: 'خبز', department: 'Bakery', price: 2.50, stock: 120, minStock: 30, expiryDate: addDays(today, 3).toISOString(), barcode: '628100000003' },
  { id: 'p4', name: 'Chicken Breast', nameAr: 'صدر دجاج', department: 'Meats', price: 25.00, stock: 40, minStock: 10, expiryDate: addDays(today, 5).toISOString(), barcode: '628100000004' },
  { id: 'p5', name: 'Tomato', nameAr: 'طماطم', department: 'Vegetables', price: 4.00, stock: 90, minStock: 20, expiryDate: addDays(today, 8).toISOString(), barcode: '628100000005' },
  { id: 'p6', name: 'Yogurt', nameAr: 'زبادي', department: 'Refrigerated', price: 3.00, stock: 15, minStock: 20, expiryDate: addDays(today, 10).toISOString(), barcode: '628100000006' },
  { id: 'p7', name: 'Ground Beef', nameAr: 'لحم مفروم', department: 'Meats', price: 35.00, stock: 30, minStock: 8, expiryDate: addDays(today, 4).toISOString(), barcode: '628100000007' },
  { id: 'p8', name: 'Baguette', nameAr: 'خبز باجيت', department: 'Bakery', price: 4.50, stock: 50, minStock: 15, expiryDate: addDays(today, 2).toISOString(), barcode: '628100000008' },
  { id: 'p9', name: 'Cucumber', nameAr: 'خيار', department: 'Vegetables', price: 3.50, stock: 110, minStock: 25, expiryDate: addDays(today, 9).toISOString(), barcode: '628100000009' },
  { id: 'p10', name: 'Orange', nameAr: 'برتقال', department: 'Fruits', price: 6.00, stock: 1, minStock: 2, expiryDate: addDays(today, 12).toISOString(), barcode: '628100000010' },
  { id: 'p11', name: 'Cheese', nameAr: 'جبن', department: 'Refrigerated', price: 15.00, stock: 60, minStock: 10, expiryDate: addDays(today, 25).toISOString(), barcode: '628100000011' },
  { id: 'p12', name: 'Lettuce', nameAr: 'خس', department: 'Vegetables', price: 2.00, stock: 75, minStock: 15, expiryDate: addDays(today, 6).toISOString(), barcode: '628100000012' },
  { id: 'p13', name: 'Old Bread', nameAr: 'خبز قديم', department: 'Bakery', price: 1.00, stock: 20, minStock: 5, expiryDate: addDays(today, -2).toISOString(), barcode: '628100000013' },
];

export const mockEmployees: Employee[] = [
  { id: 1, name: 'Ahmed Khan', role: 'Manager', department: 'General', shift: 'Morning', attendance: [] },
  { id: 2, name: 'Fatima Ali', role: 'Cashier', department: 'General', shift: 'Morning', attendance: [] },
  { id: 3, name: 'Yusuf Ibrahim', role: 'Stocker', department: 'Refrigerated', shift: 'Evening', attendance: [] },
  { id: 4, name: 'Layla Hassan', role: 'Department Head', department: 'Fruits', shift: 'Morning', attendance: [] },
  { id: 5, name: 'Omar Abdullah', role: 'Cashier', department: 'General', shift: 'Evening', attendance: [] },
];

export const mockSales: Sale[] = [
  { id: 's1', date: addDays(today, -2).toISOString(), items: [{ productId: 'p1', quantity: 2, price: 5.50 }, { productId: 'p2', quantity: 1, price: 6.00 }], total: 17.00, paymentMethod: 'Visa', cashierId: 2 },
  { id: 's2', date: addDays(today, -2).toISOString(), items: [{ productId: 'p3', quantity: 3, price: 2.50 }, { productId: 'p5', quantity: 1.5, price: 4.00 }], total: 13.50, paymentMethod: 'Cash', cashierId: 5 },
  { id: 's3', date: addDays(today, -1).toISOString(), items: [{ productId: 'p4', quantity: 1, price: 25.00 }, { productId: 'p7', quantity: 0.5, price: 35.00 }], total: 42.50, paymentMethod: 'Mada', cashierId: 2 },
  { id: 's4', date: today.toISOString(), items: [{ productId: 'p8', quantity: 2, price: 4.50 }, { productId: 'p11', quantity: 1, price: 15.00 }], total: 24.00, paymentMethod: 'Apple Pay', cashierId: 5 },
  { id: 's5', date: today.toISOString(), items: [{ productId: 'p1', quantity: 5, price: 5.50 }], total: 27.50, paymentMethod: 'Visa', cashierId: 2 },
];
