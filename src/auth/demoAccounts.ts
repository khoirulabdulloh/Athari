import type { Role } from '../types'

// PUBLIC DEMO CREDENTIALS. These accounts exist only in each visitor's own browser (localStorage).
// They are shown on the login page on purpose. Never reuse a real password anywhere in this demo.
export const demoAccounts: { id: string; role: Role; name: string; nameAr: string; email: string; password: string }[] = [
  { id: 'demo-admin', role: 'admin', name: 'Demo Admin', nameAr: 'المشرف التجريبي', email: 'admin@athari.demo', password: 'AdminDemo#2024' },
  { id: 'demo-buyer', role: 'customer', name: 'Demo Buyer', nameAr: 'المشتري التجريبي', email: 'buyer@athari.demo', password: 'BuyerDemo#2024' },
  { id: 'demo-maker', role: 'maker', name: 'Salem (demo maker)', nameAr: 'سالم (صانع تجريبي)', email: 'maker@athari.demo', password: 'MakerDemo#2024' },
]
