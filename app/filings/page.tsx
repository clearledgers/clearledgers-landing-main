"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, Clock } from "lucide-react"

export default function FilingsPage() {
  const [filings] = useState([
    {
      id: 1,
      type: "GSTR-1",
      month: "Jan 2025",
      dueDate: "15 Jan 2025",
      status: "Due",
      lastFiled: "Dec 2024",
      amount: "₹45,230",
    },
    {
      id: 2,
      type: "GSTR-3B",
      month: "Jan 2025",
      dueDate: "22 Jan 2025",
      status: "Pending",
      lastFiled: "Dec 2024",
      amount: "₹12,450",
    },
    {
      id: 3,
      type: "TDS Return",
      month: "Q4 2024",
      dueDate: "31 Dec 2024",
      status: "Completed",
      lastFiled: "31 Dec 2024",
      amount: "₹28,900",
    },
    {
      id: 4,
      type: "GST Annual Return",
      month: "FY 2024-25",
      dueDate: "30 Nov 2025",
      status: "Pending",
      lastFiled: "N/A",
      amount: "₹156,780",
    },
    {
      id: 5,
      type: "Income Tax Return",
      month: "FY 2024-25",
      dueDate: "31 Jul 2025",
      status: "Pending",
      lastFiled: "31 Jul 2024",
      amount: "₹0",
    },
  ])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "Due":
        return <AlertCircle className="w-4 h-4 text-red-600" />
      case "Pending":
        return <Clock className="w-4 h-4 text-yellow-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Due":
        return "bg-red-100 text-red-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardShell currentPage="filings">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Filings & Compliance</h1>
          <p className="text-muted-foreground">Track all your GST, TDS, and accounting filings in one place</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-red-50 border-red-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600 mb-1">Due Soon</p>
                  <p className="text-2xl font-bold text-red-700">2</p>
                </div>
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-yellow-50 border-yellow-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600 mb-1">Pending</p>
                  <p className="text-2xl font-bold text-yellow-700">3</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-green-50 border-green-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600 mb-1">Completed</p>
                  <p className="text-2xl font-bold text-green-700">1</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filings Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Filings</CardTitle>
            <CardDescription>Manage and track all your compliance filings and deadlines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Filing Type</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Filed</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filings.map((filing) => (
                    <TableRow key={filing.id}>
                      <TableCell className="font-medium">{filing.type}</TableCell>
                      <TableCell>{filing.month}</TableCell>
                      <TableCell className="text-muted-foreground">{filing.dueDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(filing.status)}
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(filing.status)}`}
                          >
                            {filing.status}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{filing.lastFiled}</TableCell>
                      <TableCell className="font-medium">{filing.amount}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          {filing.status === "Completed" ? "View" : filing.status === "Due" ? "File Now" : "Review"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
