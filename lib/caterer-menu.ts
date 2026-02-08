export const CATERER_MENU_ITEMS = [
    {
        label: 'Menu Management',
        items: [
            { label: 'Add Item', href: '/caterer/items/add' },
            { label: 'Add Combo', href: '/caterer/items/combos' },
            { label: 'Manage Items', href: '/caterer/items' },
            { label: 'Manage Combos', href: '/caterer/items/manage-combos' },
        ],
    },
    {
        label: 'Booking',
        items: [
            { label: 'Manage Bookings', href: '/caterer/bookings/manage' },
            { label: 'Booking History', href: '/caterer/bookings/history' },
        ],
    },
    {
        label: 'Payments',
        items: [
            { label: 'Revenue & History', href: '/caterer/payments' },
            { label: 'Payment Settings', href: '/caterer/payments/setup' },
        ],
    },

    {
        label: 'Profile',
        items: [
            { label: 'Change Password', href: '/caterer/profile/change-password' },
            { label: 'Edit Profile', href: '/caterer/profile/edit' },
            { label: 'Contact Support', href: '/caterer/profile/contact' },
            { label: 'Raise Query', href: '/caterer/profile/raise-query' },
        ],
    },
]
