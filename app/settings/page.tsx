"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AlertCircle } from "lucide-react"

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "John Smith",
    email: "john.smith@acme.com",
    phone: "+1 (555) 123-4567",
    department: "Finance",
  })

  const [organization, setOrganization] = useState({
    name: "Acme Corporation",
    registeredAddress: "123 Business St, New York, NY 10001",
    gstin: "27AABCU9603R1Z0",
    pan: "AAABR5000K",
    businessType: "Manufacturing",
  })

  const [subscription, setSubscription] = useState({
    plan: "Pro",
    status: "Active",
    billingCycle: "Monthly",
    nextBillingDate: "February 15, 2025",
    amount: "$299/month",
  })

  const handleProfileChange = (field: string, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  const handleOrgChange = (field: string, value: string) => {
    setOrganization((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <DashboardShell currentPage="settings">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your profile, organization details, and subscription</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="organization">Organization</TabsTrigger>
            <TabsTrigger value="subscription">Subscription</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Your Profile</CardTitle>
                <CardDescription>Update your personal information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Full Name</label>
                    <Input
                      value={profile.name}
                      onChange={(e) => handleProfileChange("name", e.target.value)}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email Address</label>
                    <Input
                      type="email"
                      value={profile.email}
                      onChange={(e) => handleProfileChange("email", e.target.value)}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Phone Number</label>
                    <Input
                      value={profile.phone}
                      onChange={(e) => handleProfileChange("phone", e.target.value)}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Department</label>
                    <Input
                      value={profile.department}
                      onChange={(e) => handleProfileChange("department", e.target.value)}
                      className="h-10"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button>Save Changes</Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Organization Tab */}
          <TabsContent value="organization" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Organization Details</CardTitle>
                <CardDescription>Manage your organization's information and tax details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Organization Name</label>
                    <Input
                      value={organization.name}
                      onChange={(e) => handleOrgChange("name", e.target.value)}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Business Type</label>
                    <Input
                      value={organization.businessType}
                      onChange={(e) => handleOrgChange("businessType", e.target.value)}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Registered Address</label>
                    <Input
                      value={organization.registeredAddress}
                      onChange={(e) => handleOrgChange("registeredAddress", e.target.value)}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">GSTIN</label>
                    <Input
                      value={organization.gstin}
                      onChange={(e) => handleOrgChange("gstin", e.target.value)}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">PAN</label>
                    <Input
                      value={organization.pan}
                      onChange={(e) => handleOrgChange("pan", e.target.value)}
                      className="h-10"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button>Save Changes</Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subscription Tab */}
          <TabsContent value="subscription" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Subscription Plan</CardTitle>
                <CardDescription>Manage your subscription and billing information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Current Plan</label>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-foreground">{subscription.plan}</span>
                      <Badge className="bg-green-100 text-green-800">{subscription.status}</Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Billing Cycle</label>
                    <p className="text-lg font-bold text-foreground">{subscription.billingCycle}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Amount</label>
                    <p className="text-lg font-bold text-foreground">{subscription.amount}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Next Billing Date</label>
                    <p className="text-lg font-bold text-foreground">{subscription.nextBillingDate}</p>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">Want to upgrade your plan?</p>
                    <p>Upgrade to Enterprise to get dedicated support and advanced features.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button>Upgrade Plan</Button>
                  <Button variant="outline">Manage Billing</Button>
                  <Button variant="destructive" className="ml-auto">
                    Cancel Subscription
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
