import React from "react";
import { ArrowLeft, Plus, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IncomeChart } from "./IncomeChart";
import { InvoiceList } from "./InvoiceList";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="p-1">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold text-foreground">Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
          </div>
        </div>
      </header>

      <div className="px-4 py-6 space-y-6">
        {/* Create New Invoice Card */}
        <Card className="bg-gradient-to-br from-primary-light/20 to-primary/5 border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary flex items-center justify-center">
              <Plus className="h-8 w-8 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-primary mb-2">
              Create New Invoice
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Start by creating and sending new invoice
            </p>
            <p className="text-xs text-primary">
              Or Upload an existing invoice and set payment reminder
            </p>
          </CardContent>
        </Card>

        {/* Time Period Selector */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Time Period</span>
            <span className="text-xs text-muted-foreground">
              dd mm yyyy - dd mm yyyy
            </span>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="px-3 py-2">
              1 Month
            </Badge>
            <Badge className="px-3 py-2 bg-primary text-primary-foreground">
              3 Months
            </Badge>
            <Badge variant="outline" className="px-3 py-2">
              1 Year
            </Badge>
            <Button variant="outline" size="sm" className="ml-auto">
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-border"></div>
            <span className="text-sm text-muted-foreground">Custom</span>
          </div>
        </div>

        {/* Total Earnings */}
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">
                Total Earnings
              </p>
              <h3 className="text-2xl font-bold text-foreground">$1,25,000</h3>
            </div>
          </CardContent>
        </Card>

        {/* Payment Status Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-xs text-muted-foreground mb-2">
                Payment Awaited
              </p>
              <p className="text-lg font-semibold text-foreground">$25,000</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-xs text-muted-foreground mb-2">
                Payment Overdue
              </p>
              <p className="text-lg font-semibold text-foreground">$25,000</p>
            </CardContent>
          </Card>
        </div>

        {/* Income Trend Chart */}
        <Card>
          <CardContent className="p-4">
            <div className="mb-4">
              <h4 className="font-medium text-foreground mb-1">Income Trend</h4>
              <p className="text-xs text-muted-foreground">
                Your monthly income and growth for the last 6 months.
              </p>
            </div>
            <IncomeChart />
          </CardContent>
        </Card>

        {/* Your Invoices Section */}
        <InvoiceList />
      </div>
    </div>
  );
};

export default Dashboard;
