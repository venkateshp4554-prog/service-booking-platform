# ServiceX - Modern Design Guide

## Color Palette

### Light Theme
- **Background**: `#f8f9fa` - Clean light gray
- **Foreground**: `#1a1a1a` - Deep dark text
- **Primary**: `#0066cc` - Professional blue
- **Accent**: `#ff4d6d` - Vibrant coral-pink
- **Secondary**: `#f0f0f0` - Subtle light gray
- **Muted**: `#666666` - Secondary text color
- **Border**: `#e8e8e8` - Subtle borders

### Dark Theme
- **Background**: `#0d0d0d` - Nearly black
- **Foreground**: `#f5f5f5` - Bright white
- **Primary**: `#3399ff` - Bright blue
- **Accent**: `#ff6b8a` - Bright coral
- **Secondary**: `#2a2a2a` - Dark gray
- **Muted**: `#999999` - Muted gray

## Typography
- **Font Family**: Poppins (San-serif)
- **Weights**: 300, 400, 500, 600, 700
- **Line Height**: 1.4-1.6 (Body text)

## Design Elements

### Login Page
- **Split Layout**: 50/50 split on desktop
- **Left Side**: Gradient background (Primary → Accent) with benefits showcase
- **Right Side**: White card with role-based tabs (Admin/User/Caterer)
- **Features**:
  - Animated background blobs
  - Role selector tabs
  - Quick demo login buttons
  - Responsive mobile layout (single column)

### Register Page
- **Similar split design** to login
- **Left Side**: Benefits and features with emojis
- **Right Side**: Role-based registration form
- **Features**:
  - User vs Caterer role selection
  - Role-specific form fields
  - Smooth transitions

### Header Navigation
- **Horizontal top menu** with company logo
- **Navigation Items**: Dashboard, Management, Platform sections
- **Hover Effects**: Smooth underline animation
- **Profile Dropdown**:
  - Role-based badge with color (Red=Admin, Emerald=Caterer, Blue=User)
  - User name and email
  - View Profile link
  - Dashboard link
  - Sign Out button

### Dashboards
- **Max Width**: 7xl container (centered)
- **Background**: Gradient to primary color (5% opacity) → background
- **Header Section**:
  - Large bold title (4xl)
  - Subtitle with welcome message
  - Timestamp on right
  - Colored underline accent
- **Cards**: White background with subtle shadows
- **Stats Cards**: Display key metrics in grid layout

## Theme Colors by Role

### Admin
- Primary: Red tones
- Badge: Red background
- Accent: Complementary colors

### Caterer
- Primary: Emerald green tones
- Badge: Emerald background
- Accent: Green gradients

### User/Customer
- Primary: Blue tones
- Badge: Blue background
- Accent: Blue gradients

## Interactive Elements

### Buttons
- **Primary**: Solid blue background with white text
- **Outline**: Border with transparent background
- **Hover**: Scale transform + color change
- **Disabled**: Reduced opacity

### Form Inputs
- **Border**: `#e8e8e8` (light theme) / `#2a2a2a` (dark theme)
- **Background**: `#f5f5f5` (light) / `#242424` (dark)
- **Focus**: Ring with primary color
- **Placeholder**: Muted gray text

### Dropdown Menus
- **Position**: Absolute from parent
- **Animation**: Opacity + visibility transition
- **Shadow**: box-shadow-lg for depth
- **Background**: Card color with border

## Responsive Breakpoints
- **Mobile**: < 768px (single column, hidden logo text)
- **Tablet**: 768px - 1024px (adjusted spacing)
- **Desktop**: > 1024px (full featured layout)

## Animation & Transitions
- **Duration**: 200-300ms standard
- **Easing**: ease-in-out
- **Hover Effects**: Scale, color change, underline animation
- **Loading**: Pulse animation on dots

## Accessibility
- **ARIA Labels**: Used on profile dropdown and menus
- **Semantic HTML**: Proper heading hierarchy
- **Color Contrast**: WCAG AA compliant
- **Focus States**: Visible ring focus indicators
- **Screen Readers**: Alt text and descriptive labels

## Component Sizes

### Avatar
- **Size**: 44-48px for header
- **Size**: 10-12px for mini profile
- **Border Radius**: Full circle
- **Font Weight**: Bold

### Cards
- **Padding**: 24px
- **Border Radius**: 0.75rem
- **Border**: 1px solid border color
- **Shadow**: 0 1px 3px rgba(0,0,0,0.1)

### Input Fields
- **Height**: 40px
- **Padding**: 8px 12px
- **Border Radius**: 0.75rem
- **Font Size**: 14px

## Best Practices

1. **Consistent Spacing**: Use 8px grid system
2. **Color Usage**: Max 3-5 colors per page
3. **Typography Hierarchy**: h1 > h2 > body > caption
4. **Mobile First**: Design mobile, enhance for desktop
5. **Performance**: Lazy load images, minimize animations
6. **User Feedback**: Loading states, error messages, success confirmations
