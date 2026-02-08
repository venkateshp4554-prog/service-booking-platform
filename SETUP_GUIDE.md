# ServiceX Platform - Setup & Navigation Guide

## Project Overview
ServiceX is a professional service booking platform with three user roles: Admin, Caterer, and User. The platform features a modern split-design login, role-based dashboards, and comprehensive management systems.

## Authentication & Login

### Demo Credentials
```
Admin:    admin / admin123
User:     john / pass123
Caterer:  caterer / cater123
```

### Login Flow
1. Navigate to `/login`
2. Select your role (Admin, User, or Caterer) using the tabs
3. Enter credentials
4. Click "Sign In" or use the demo button for quick access
5. You'll be redirected to your role-specific dashboard

## Role-Based Routes

### Admin Dashboard (`/admin/dashboard`)
Full platform management with navigation to:
- **Management**
  - `/admin/users` - User management
  - `/admin/caterers` - Caterer approval & management
  - `/admin/services` - Service management
  
- **Platform**
  - `/admin/bookings` - All bookings
  - `/admin/payments` - Transaction tracking
  - `/admin/reviews` - Review moderation
  - `/admin/settings` - Platform configuration

### Caterer Dashboard (`/caterer/dashboard`)
Business management with access to:
- **Business**
  - `/caterer/services` - Manage services
  - `/caterer/bookings` - Booking requests
  
- **Account**
  - `/caterer/payments` - Revenue tracking
  - `/caterer/reviews` - Customer feedback
  - `/caterer/profile` - Business profile

### User Dashboard (`/user/dashboard`)
Service booking with navigation to:
- **Services**
  - `/user/services` - Browse services
  - `/user/bookings` - My bookings
  
- **Account**
  - `/user/payments` - Payment history
  - `/user/reviews` - My reviews
  - `/user/profile` - Account profile

## Route Protection
All role-specific routes are protected by layout middleware:
- Admin routes require `role: 'admin'`
- Caterer routes require `role: 'caterer'`
- User routes require `role: 'user'`

Unauthorized access redirects to `/login`

## Key Features

### Modern Design
- **Split-screen login** with branding and benefits
- **Gradient backgrounds** for visual appeal
- **Responsive design** for mobile and desktop
- **Role-based color coding**:
  - Admin: Red accents
  - Caterer: Emerald accents
  - User: Blue accents

### Navigation
- **Horizontal top menu** with hover submenus
- **Profile dropdown** with user info and logout
- **Active page indicators** with underline animations
- **Consistent menu structure** across all roles

### Dashboard Components
- Dashboard overview with statistics
- Component-based layout for each section
- User management interfaces
- Service and booking management
- Payment tracking and reviews

## Session Management
- User data stored in localStorage as `servicex-user`
- Auto-login on page refresh
- Logout clears session and redirects to login
- Profile avatar generated via dicebear API

## Color Scheme
- **Light Mode**: Clean whites and blues
  - Primary: `#0066cc`
  - Accent: `#ff4d6d`
  - Background: `#f8f9fa`

- **Dark Mode**: Deep background with bright accents
  - Primary: `#3399ff`
  - Accent: `#ff6b8a`
  - Background: `#0d0d0d`

## File Structure
```
/app
  /admin
    /dashboard - Main admin dashboard
    /users - User management page
    /caterers - Caterer management
    /services - Service management
    /bookings - Bookings overview
    /payments - Payment tracking
    /reviews - Review moderation
    /settings - Platform settings
    layout.tsx - Admin route protection
  /caterer
    /dashboard - Main caterer dashboard
    /services - Service management
    /bookings - Booking requests
    /payments - Revenue tracking
    /reviews - Customer reviews
    /profile - Business profile
    layout.tsx - Caterer route protection
  /user
    /dashboard - Main user dashboard
    /services - Service browsing
    /bookings - My bookings
    /payments - Payment history
    /reviews - My reviews
    /profile - Account profile
    layout.tsx - User route protection
  /login - Authentication page
  /register - Registration page
  layout.tsx - Root layout with providers
  page.tsx - Home page (redirects based on auth)
  not-found.tsx - 404 error page

/components
  header.tsx - Horizontal navigation with profile
  sidebar.tsx - Legacy sidebar (optional)
  theme-provider.tsx - Dark mode support

/contexts
  auth-context.tsx - Authentication state management

/lib
  types.ts - TypeScript interfaces
  utils.ts - Utility functions
  demo-data.ts - Demo data initialization
```

## Testing the Application

### Step 1: Login as Admin
1. Go to `/login`
2. Select "Admin" tab
3. Use: admin / admin123
4. Explore `/admin/dashboard` and all sub-pages

### Step 2: Login as User
1. Go to `/login`
2. Select "User" tab
3. Use: john / pass123
4. Browse user dashboard and services

### Step 3: Login as Caterer
1. Go to `/login`
2. Select "Caterer" tab
3. Use: caterer / cater123
4. Manage services and bookings

### Step 4: Test Navigation
- Click menu items to verify page loading
- Test hover effects on submenus
- Check profile dropdown functionality
- Test logout from profile menu

### Step 5: Test Error Handling
- Try accessing `/admin/dashboard` as user (redirects to login)
- Go to non-existent page (shows 404)
- Refresh page (maintains session)

## Troubleshooting

### 404 Errors on Navigation
- Ensure you're logged in with correct role
- Check that you're accessing role-appropriate routes
- Routes are structure as `/[role]/[section]/page.tsx`

### Lost Session
- Session persists in localStorage
- Refresh page to restore session
- Use logout button to clear session

### CSS/Styling Issues
- Theme colors defined in `/app/globals.css`
- Use Tailwind classes for consistency
- Check `--primary`, `--accent`, `--background` variables

## Next Steps
- Customize demo data in `/lib/demo-data.ts`
- Add real backend integration
- Implement payment processing
- Add email notifications
- Set up database persistence
