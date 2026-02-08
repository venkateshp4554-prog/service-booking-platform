export type UserRole = 'admin' | 'user' | 'caterer'

export interface User {
  id: string
  username: string
  password: string
  fullName: string
  mobileNumber: string
  email: string
  address: string
  role: UserRole
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Caterer extends User {
  role: 'caterer'
  isApproved: boolean
  totalServices: number
}

export interface Admin extends User {
  role: 'admin'
}

export interface Service {
  id: string
  catererId: string
  name: string
  type: 'caterer' | 'master'
  mealSlot?: 'tiffin' | 'lunch' | 'dinner'
  dietaryType?: 'veg' | 'non-veg'
  serviceCategory?: 'item' | 'combo'
  amountPerHead?: number
  waterBottles?: boolean
  suppliers?: boolean
  items?: string[]
  foodMembers?: string
  amount?: number
  upiId?: string
  bankName?: string
  accountNumber?: string
  ifscCode?: string
}

export interface Booking {
  id: string
  serviceId: string
  serviceName: string
  userId: string
  userName: string
  catererId: string
  amount: number
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  paymentMethod?: 'upi' | 'bank' | 'cod' | 'unknown'
  paymentStatus?: 'pending' | 'received' | 'verified'
  plates?: number
  orderTime?: string
  createdAt: string
  date: string
}

export interface Payment {
  id: string
  bookingId: string
  userId: string
  catererId: string
  amount: number
  status: 'pending' | 'completed' | 'failed'
  transactionDate: Date
  createdAt: Date
  updatedAt: Date
}

export interface Review {
  id: string
  serviceId: string
  bookingId: string
  userId: string
  rating: number
  comment: string
  isHidden: boolean
  createdAt: Date
  updatedAt: Date
}

export interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => void
  register: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
}
