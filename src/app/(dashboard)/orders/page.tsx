'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { orders as initialOrders, type Order } from '@/lib/placeholder-data';
import { format } from 'date-fns';
import { Input } from '@/components/ui/input';

export default function OrdersPage() {
  const [orders, setOrders] = React.useState<Order[]>(initialOrders);

  const handleQuantityChange = (orderId: string, newQuantity: string) => {
    const quantityValue = Number(newQuantity);
    if (!isNaN(quantityValue) && quantityValue >= 0) {
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? { ...order, quantity: quantityValue } : order
        )
      );
    }
  };
  
  const handleIssueOrder = (orderId: string) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: 'Issued', issuedDate: new Date().toISOString() }
          : order
      )
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">
        Order Management
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
          <CardDescription>
            View and manage all customer orders.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mobile</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Token Number</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead>Issued Date</TableHead>
                <TableHead className='w-[120px]'>Quantity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.mobile}</TableCell>
                  <TableCell>{order.name}</TableCell>
                  <TableCell>{order.tokenNumber}</TableCell>
                  <TableCell>
                    {format(new Date(order.createdDate), 'PPP')}
                  </TableCell>
                  <TableCell>
                    {order.issuedDate
                      ? format(new Date(order.issuedDate), 'PPP')
                      : '-'}
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      value={order.quantity}
                      onChange={(e) =>
                        handleQuantityChange(order.id, e.target.value)
                      }
                      disabled={order.status === 'Issued'}
                      className="w-24"
                    />
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.status === 'Issued' ? 'default' : 'secondary'
                      }
                      className={
                        order.status === 'Issued'
                          ? 'bg-green-500/20 text-green-700 border-green-500/30'
                          : order.status === 'Pending'
                          ? 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30'
                          : ''
                      }
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {order.status === 'Pending' && (
                      <Button
                        size="sm"
                        onClick={() => handleIssueOrder(order.id)}
                        disabled={!order.quantity || order.quantity <= 0}
                      >
                        Issue Order
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
