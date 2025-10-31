"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"

export default function SuperAdminPage() {
  const [organizations, setOrganizations] = useState([
    {
      id: 1,
      name: "Acme Corporation",
      admin: "John Smith",
      email: "john@acme.com",
      plan: "Pro",
      users: 12,
      status: "Active",
      joinedDate: "2024-01-15",
    },
    {
      id: 2,
      name: "TechStart Inc",
      admin: "Sarah Johnson",
      email: "sarah@techstart.com",
      plan: "Starter",
      users: 5,
      status: "Active",
      joinedDate: "2024-02-20",
    },
    {
      id: 3,
      name: "Global Enterprises",
      admin: "Michael Chen",
      email: "michael@globalent.com",
      plan: "Enterprise",
      users: 45,
      status: "Active",
      joinedDate: "2023-11-10",
    },
    {
      id: 4,
      name: "Startup Labs",
      admin: "Emma Wilson",
      email: "emma@startuplabs.com",
      plan: "Starter",
      users: 3,
      status: "Inactive",
      joinedDate: "2024-03-05",
    },
  ])

  const totalRevenue = organizations
    .filter((org) => org.status === "Active")
    .reduce((sum, org) => {
      const planPrices = { Starter: 99, Pro: 299, Enterprise: 999 }
      return sum + planPrices[org.plan as keyof typeof planPrices]
    }, 0)

  const handleOrgAction = (orgId: number, action: string) => {
    console.log(`Action: ${action} on organization ${orgId}`)
  }

  return (
    <DashboardShell currentPage="super admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Super Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage organizations and monitor platform activity</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Organizations" value={organizations.length} icon="🏢" />
          <StatCard
            title="Active Plans"
            value={organizations.filter((org) => org.status === "Active").length}
            icon="✅"
          />
          <StatCard
            title="Monthly Revenue"
            value={`$${totalRevenue}`}
            icon="💵"
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard title="Total Users" value={organizations.reduce((sum, org) => sum + org.users, 0)} icon="👥" />
        </div>

        {/* Organizations Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Organizations</CardTitle>
              <CardDescription>Manage all registered organizations and their subscriptions</CardDescription>
            </div>
            <Button>Add Organization</Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Organization</TableHead>
                    <TableHead>Admin</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Users</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {organizations.map((org) => (
                    <TableRow key={org.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{org.name}</div>
                          <div className="text-xs text-muted-foreground">{org.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>{org.admin}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            org.plan === "Enterprise"
                              ? "bg-purple-100 text-purple-800"
                              : org.plan === "Pro"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {org.plan}
                        </span>
                      </TableCell>
                      <TableCell>{org.users}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            org.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {org.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{org.joinedDate}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleOrgAction(org.id, "view")}>
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleOrgAction(org.id, "edit")}>
                              Edit Organization
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleOrgAction(org.id, "upgrade")}>
                              Manage Plan
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => handleOrgAction(org.id, "suspend")}
                            >
                              Suspend Organization
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
