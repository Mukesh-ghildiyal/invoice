import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MoreHorizontal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const invoices = [
  { id: 1, client: 'Client Name', amount: '$1,25,000', date: '2024 06 15', status: 'update' },
  { id: 2, client: 'Client Name', amount: '$1,25,000', date: '2024 06 15', status: 'unpaid' },
  { id: 3, client: 'Income Trend', amount: '$1,25,000', date: '2024 06 15', status: 'disputed' },
  { id: 4, client: 'Income Trend', amount: '$1,25,000', date: '2024 06 15', status: 'paid' },
  { id: 5, client: 'Income Trend', amount: '$1,25,000', date: '2024 06 15', status: 'paid' },
  { id: 6, client: 'Income Trend', amount: '$1,25,000', date: '2024 06 15', status: 'pending' },
  { id: 7, client: 'Income Trend', amount: '$1,25,000', date: '2024 06 15', status: 'paid' },
  { id: 8, client: 'Income Trend', amount: '$1,25,000', date: '2024 06 15', status: 'overdue' },
  { id: 9, client: 'Income Trend', amount: '$1,25,000', date: '2024 06 15', status: 'awaited' },
  { id: 10, client: 'Income Trend', amount: '$1,25,000', date: '2024 06 15', status: 'draft' },
  { id: 11, client: 'Income Trend', amount: '$1,25,000', date: '2024 06 15', status: 'paid' },
];

const getStatusBadge = (status: string) => {
  const baseClasses = "text-xs font-medium px-2 py-1 rounded-full";
  
  switch (status) {
    case 'paid':
      return <Badge className="bg-success text-success-foreground">Paid</Badge>;
    case 'overdue':
      return <Badge className="bg-danger text-danger-foreground">Overdue</Badge>;
    case 'pending':
      return <Badge className="bg-warning text-warning-foreground">Partially Paid</Badge>;
    case 'awaited':
      return <Badge className="bg-warning text-warning-foreground">Awaited</Badge>;
    case 'draft':
      return <Badge variant="secondary">Draft</Badge>;
    case 'disputed':
      return <Badge className="bg-danger text-danger-foreground">Disputed</Badge>;
    case 'unpaid':
      return <Badge variant="secondary">Unpaid</Badge>;
    case 'update':
      return <Badge className="bg-primary text-primary-foreground">Update Status</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

export const InvoiceList = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const displayedInvoices = isExpanded ? invoices : invoices.slice(0, 3);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">Your Invoices</CardTitle>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {displayedInvoices.map((invoice, index) => (
          <div key={invoice.id} className="flex items-center justify-between py-2">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{invoice.client}</p>
              <p className="text-xs text-muted-foreground">
                {invoice.amount}, Due {invoice.date}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {getStatusBadge(invoice.status)}
              <Button variant="ghost" size="sm" className="p-1 h-auto">
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </div>
        ))}
        
        {!isExpanded && invoices.length > 3 && (
          <div className="text-center pt-3">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsExpanded(true)}
              className="text-primary"
            >
              Show more invoices
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};