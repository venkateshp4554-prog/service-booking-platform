'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { Payment, Booking } from '@/lib/types'
import { toast } from 'sonner'

export default function UserPayments() {
  const { user } = useAuth()
  const [payments, setPayments] = useState<Payment[]>([])
  const [bookings, setBookings] = useState<Map<string, Booking>>(new Map())

  useEffect(() => {
    if (!user) return

    const allPayments = JSON.parse(localStorage.getItem('servicex-payments') || '[]')
    const userPayments = allPayments.filter((p: Payment) => p.userId === user.id)
    setPayments(userPayments)

    const allBookings = JSON.parse(localStorage.getItem('servicex-bookings') || '[]')
    const bookingsMap = new Map(allBookings.map((b: Booking) => [b.id, b]))
    setBookings(bookingsMap)
  }, [user])

  const totalSpent = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  const completedPayments = payments.filter((p) => p.status === 'completed').length
  const pendingPayments = payments.filter((p) => p.status === 'pending').length

  const handlePayment = (paymentId: string) => {
    const allPayments = JSON.parse(localStorage.getItem('servicex-payments') || '[]')
    const updated = allPayments.map((p: Payment) =>
      p.id === paymentId ? { ...p, status: 'completed', transactionDate: new Date() } : p
    )
    localStorage.setItem('servicex-payments', JSON.stringify(updated))
    setPayments(updated.filter((p: Payment) => p.userId === user?.id))
    toast.success('Payment completed successfully!')
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">₹{totalSpent}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{completedPayments}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-yellow-600">{pendingPayments}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
          <CardDescription>View all your transactions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {payments.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No payments yet</p>
          ) : (
            payments.map((payment) => (
              <div key={payment.id} className="border rounded p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">Booking #{payment.bookingId}</h3>
                    <p className="text-sm text-muted-foreground">Payment ID: {payment.id}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${payment.status === 'completed' ? 'bg-green-100 text-green-800' :
                    payment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                    {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Amount</p>
                    <p className="font-semibold">₹{payment.amount}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Date</p>
                    <p className="font-semibold">{new Date(payment.transactionDate).toLocaleDateString()}</p>
                  </div>
                </div>

                {payment.status === 'pending' && (
                  <Button
                    className="w-full"
                    onClick={() => handlePayment(payment.id)}
                  >
                    Pay Now
                  </Button>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
