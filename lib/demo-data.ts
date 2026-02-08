import type { User, Service, Booking, Payment, Review } from './types'

export const DEMO_USERS: User[] = [
  {
    id: 'admin-1',
    username: 'admin',
    password: 'admin123',
    fullName: 'Admin User',
    mobileNumber: '9876543210',
    email: 'admin@servicex.com',
    address: 'Admin Office',
    role: 'admin',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'user-1',
    username: 'john',
    password: 'pass123',
    fullName: 'John Doe',
    mobileNumber: '9876543211',
    email: 'john@example.com',
    address: '123 Main Street, City',
    role: 'user',
    isActive: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'user-2',
    username: 'sarah',
    password: 'pass123',
    fullName: 'Sarah Wilson',
    mobileNumber: '9876543212',
    email: 'sarah@example.com',
    address: '456 Oak Avenue, Town',
    role: 'user',
    isActive: true,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01'),
  },
  {
    id: 'caterer-1',
    username: 'caterer',
    password: 'cater123',
    fullName: 'Premium Catering Co.',
    mobileNumber: '9876543213',
    email: 'premium@catering.com',
    address: '789 Chef Lane, Culinary District',
    role: 'caterer',
    isActive: true,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    id: 'caterer-2',
    username: 'flavors',
    password: 'pass123',
    fullName: 'Flavors Kitchen',
    mobileNumber: '9876543214',
    email: 'info@flavors.com',
    address: '321 Gourmet Street, Food Court',
    role: 'caterer',
    isActive: true,
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-02-05'),
  },
]

export const DEMO_SERVICES: Service[] = [
  {
    id: 'service-1',
    catererId: 'caterer-1',
    name: 'Buffet Lunch Package',
    type: 'caterer',
    amountPerHead: 500,
    waterBottles: true,
    suppliers: true,
    isActive: true,
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-01-25'),
  },
  {
    id: 'service-2',
    catererId: 'caterer-1',
    name: 'Premium Dinner',
    type: 'caterer',
    amountPerHead: 750,
    waterBottles: true,
    suppliers: true,
    isActive: true,
    createdAt: new Date('2024-01-26'),
    updatedAt: new Date('2024-01-26'),
  },
  {
    id: 'service-3',
    catererId: 'caterer-2',
    name: 'Breakfast Spread',
    type: 'caterer',
    amountPerHead: 300,
    waterBottles: false,
    suppliers: false,
    isActive: true,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
  },
  {
    id: 'service-4',
    catererId: 'caterer-1',
    name: 'Master Menu - Italian',
    type: 'master',
    foodMembers: ['Pasta', 'Risotto', 'Pizza'],
    amount: 5000,
    isActive: true,
    createdAt: new Date('2024-01-27'),
    updatedAt: new Date('2024-01-27'),
  },
]

export const DEMO_BOOKINGS: Booking[] = [
  {
    id: 'booking-1',
    serviceId: 'service-1',
    userId: 'user-1',
    catererId: 'caterer-1',
    status: 'approved',
    numberOfHeads: 50,
    totalAmount: 25000,
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-16'),
  },
  {
    id: 'booking-2',
    serviceId: 'service-2',
    userId: 'user-2',
    catererId: 'caterer-1',
    status: 'pending',
    numberOfHeads: 30,
    totalAmount: 22500,
    createdAt: new Date('2024-02-17'),
    updatedAt: new Date('2024-02-17'),
  },
  {
    id: 'booking-3',
    serviceId: 'service-3',
    userId: 'user-1',
    catererId: 'caterer-2',
    status: 'pending',
    numberOfHeads: 25,
    totalAmount: 7500,
    createdAt: new Date('2024-02-18'),
    updatedAt: new Date('2024-02-18'),
  },
]

export const DEMO_PAYMENTS: Payment[] = [
  {
    id: 'payment-1',
    bookingId: 'booking-1',
    userId: 'user-1',
    catererId: 'caterer-1',
    amount: 25000,
    status: 'completed',
    transactionDate: new Date('2024-02-16'),
    createdAt: new Date('2024-02-16'),
    updatedAt: new Date('2024-02-16'),
  },
]

export const DEMO_REVIEWS: Review[] = [
  {
    id: 'review-1',
    serviceId: 'service-1',
    bookingId: 'booking-1',
    userId: 'user-1',
    rating: 5,
    comment: 'Excellent service and delicious food! Highly recommended.',
    isHidden: false,
    createdAt: new Date('2024-02-17'),
    updatedAt: new Date('2024-02-17'),
  },
]

export function initializeDemoData() {
  if (typeof window !== 'undefined') {
    const existingUsers = localStorage.getItem('servicex-users')
    if (!existingUsers) {
      localStorage.setItem('servicex-users', JSON.stringify(DEMO_USERS))
      localStorage.setItem('servicex-services', JSON.stringify(DEMO_SERVICES))
      localStorage.setItem('servicex-bookings', JSON.stringify(DEMO_BOOKINGS))
      localStorage.setItem('servicex-payments', JSON.stringify(DEMO_PAYMENTS))
      localStorage.setItem('servicex-reviews', JSON.stringify(DEMO_REVIEWS))
    }
  }
}
