import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Phone, Building, Calendar, Clock, Shield } from "lucide-react";

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    organization: user?.organization || "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        phone: user.phone || "",
        organization: user.organization || "",
      });
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/api/users/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update profile");
      }

      const data = await response.json();
      updateUser(data.user);
      setSuccess("Profile updated successfully!");
    } catch (err: any) {
      setError(err.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role?.toLowerCase()) {
      case "super_admin":
        return "bg-purple-500/15 text-purple-600";
      case "plant_manager":
      case "admin":
        return "bg-emerald-500/15 text-emerald-600";
      case "operator":
        return "bg-blue-500/15 text-blue-600";
      case "viewer":
        return "bg-slate-500/15 text-slate-600";
      default:
        return "bg-slate-500/15 text-slate-600";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "bg-emerald-500/15 text-emerald-600";
      case "inactive":
        return "bg-slate-500/15 text-slate-600";
      case "suspended":
        return "bg-rose-500/15 text-rose-600";
      default:
        return "bg-slate-500/15 text-slate-600";
    }
  };

  return (
    <DashboardLayout title="Profile" subtitle="Manage your account settings">
      <div className="space-y-6">
        {/* Profile Overview Card */}
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Profile Information
            </CardTitle>
            <CardDescription>Your account details and preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Name</label>
                <p className="font-semibold text-foreground">{user?.name || "Not set"}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Email</label>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <p className="font-semibold text-foreground">{user?.email || "Not set"}</p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Role</label>
                <Badge className={getRoleBadgeColor(user?.role || "viewer")}>
                  {user?.role?.replace("_", " ").toUpperCase() || "VIEWER"}
                </Badge>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Status</label>
                <Badge className={getStatusBadgeColor(user?.status || "active")}>
                  {user?.status?.toUpperCase() || "ACTIVE"}
                </Badge>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Phone</label>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <p className="font-semibold text-foreground">{user?.phone || "Not set"}</p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Organization</label>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <p className="font-semibold text-foreground">{user?.organization || "Not set"}</p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Last Login</label>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <p className="font-semibold text-foreground">
                    {user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : "Never"}
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Account Created</label>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <p className="font-semibold text-foreground">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleString() : "Unknown"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Edit Profile Form */}
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Edit Profile
            </CardTitle>
            <CardDescription>Update your profile information</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="bg-background"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Phone</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter your phone number"
                  className="bg-background"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Organization</label>
                <Input
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="Enter your organization"
                  className="bg-background"
                />
              </div>

              {error && (
                <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-600">
                  {error}
                </div>
              )}

              {success && (
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600">
                  {success}
                </div>
              )}

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
