"use client"

import { DashboardShell } from "@/components/dashboard-shell"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const filings = [
    { id: 1, name: "GSTR-1", status: "Due", deadline: "15 Jan 2025", action: "File Now" },
    { id: 2, name: "GSTR-3B", status: "Pending", deadline: "22 Jan 2025", action: "Review" },
    { id: 3, name: "TDS Return", status: "Completed", deadline: "31 Dec 2024", action: "View" },
    { id: 4, name: "Annual Return", status: "Due", deadline: "30 Nov 2025", action: "Start" },
  ]

  return (
    <DashboardShell currentPage="dashboard">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back to ClearLedgers compliance management</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="GSTR-1" value="2" icon="📋" trend={{ value: 50, isPositive: true }} />
          <StatCard title="GSTR-3B" value="1" icon="📊" trend={{ value: 25, isPositive: false }} />
          <StatCard title="TDS Filings" value="3" icon="💰" trend={{ value: 10, isPositive: true }} />
          <StatCard title="Deadlines" value="4" icon="⏰" trend={{ value: 0, isPositive: true }} />
        </div>

        {/* Filings Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Filings</CardTitle>
            <CardDescription>Manage your compliance filings and deadlines</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Filing Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filings.map((filing) => (
                  <TableRow key={filing.id}>
                    <TableCell className="font-medium">{filing.name}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          filing.status === "Completed"
                            ? "bg-green-100 text-green-800"
                            : filing.status === "Due"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {filing.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{filing.deadline}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        {filing.action}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
