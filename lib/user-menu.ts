export const USER_MENU_ITEMS = [
    {
        label: 'Services',
        items: [
            { label: 'View Services', href: '/user/services' },
        ],
    },

    {
        label: 'Booking',
        items: [
            { label: 'Active Bookings', href: '/user/bookings/active' },
            { label: 'Booking History', href: '/user/bookings/history' },
        ],
    },
    { label: 'Payments', href: '/user/payments' },
    {
        label: 'Profile',
        items: [
            { label: 'Change Password', href: '/user/profile/change-password' },
            { label: 'Edit Profile', href: '/user/profile/edit' },
            { label: 'Contact Support', href: '/user/profile/contact' },
            { label: 'Raise Query', href: '/user/profile/raise-query' },
        ],
    },
]
