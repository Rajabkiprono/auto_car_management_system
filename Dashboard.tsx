import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User, Session } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Wrench, LogOut, Calendar, Car, Clock, CreditCard,
  User as UserIcon, Settings, Bell, BarChart3,
  Clipboard, Users, Package, DollarSign, Plus
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

type UserRole = "customer" | "receptionist" | "mechanic" | "finance";

interface DashboardStats {
  label: string;
  value: string | number;
  icon: typeof Calendar;
  trend?: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Error signing out");
    } else {
      toast.success("Signed out successfully");
      navigate("/");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    navigate("/auth");
    return null;
  }

  const userRole = (user.user_metadata?.role as UserRole) || "customer";
  const userName = user.user_metadata?.full_name || user.email?.split("@")[0] || "User";

  // Role-specific stats and quick actions
  const roleConfig: Record<UserRole, { stats: DashboardStats[]; quickActions: { label: string; icon: typeof Calendar; href: string }[] }> = {
    customer: {
      stats: [
        { label: "Upcoming Appointments", value: 2, icon: Calendar },
        { label: "Vehicles Registered", value: 1, icon: Car },
        { label: "Services This Year", value: 5, icon: Wrench },
        { label: "Loyalty Points", value: 450, icon: DollarSign },
      ],
      quickActions: [
        { label: "Book Service", icon: Plus, href: "/book" },
        { label: "My Vehicles", icon: Car, href: "/vehicles" },
        { label: "Service History", icon: Clock, href: "/history" },
        { label: "Parts Shop", icon: Package, href: "/parts" },
      ],
    },
    receptionist: {
      stats: [
        { label: "Today's Appointments", value: 12, icon: Calendar },
        { label: "Pending Check-ins", value: 3, icon: Clock },
        { label: "Jobs in Progress", value: 8, icon: Wrench },
        { label: "Awaiting Pickup", value: 4, icon: Car },
      ],
      quickActions: [
        { label: "New Appointment", icon: Plus, href: "/appointments/new" },
        { label: "Check-in Customer", icon: Users, href: "/checkin" },
        { label: "Assign Job", icon: Clipboard, href: "/jobs" },
        { label: "View Calendar", icon: Calendar, href: "/calendar" },
      ],
    },
    mechanic: {
      stats: [
        { label: "Assigned Jobs", value: 5, icon: Clipboard },
        { label: "In Progress", value: 2, icon: Wrench },
        { label: "Completed Today", value: 3, icon: Clock },
        { label: "Parts Requested", value: 1, icon: Package },
      ],
      quickActions: [
        { label: "My Jobs", icon: Clipboard, href: "/jobs" },
        { label: "Request Parts", icon: Package, href: "/parts/request" },
        { label: "Work History", icon: Clock, href: "/history" },
        { label: "Schedule", icon: Calendar, href: "/schedule" },
      ],
    },
    finance: {
      stats: [
        { label: "Today's Revenue", value: "$4,250", icon: DollarSign },
        { label: "Pending Invoices", value: 7, icon: CreditCard },
        { label: "Payments Received", value: 12, icon: BarChart3 },
        { label: "Outstanding", value: "$2,100", icon: Clock },
      ],
      quickActions: [
        { label: "Generate Invoice", icon: Plus, href: "/invoices/new" },
        { label: "View Payments", icon: CreditCard, href: "/payments" },
        { label: "Reports", icon: BarChart3, href: "/reports" },
        { label: "Insurance Claims", icon: Clipboard, href: "/claims" },
      ],
    },
  };

  const { stats, quickActions } = roleConfig[userRole];

  const roleBadgeColors: Record<UserRole, string> = {
    customer: "bg-info/10 text-info border-info/20",
    receptionist: "bg-success/10 text-success border-success/20",
    mechanic: "bg-warning/10 text-warning border-warning/20",
    finance: "bg-accent/10 text-accent border-accent/20",
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg gradient-accent">
                <Wrench className="h-4 w-4 text-accent-foreground" />
              </div>
              <span className="font-display font-bold text-lg">
                AutoServe<span className="text-accent">Pro</span>
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              <Button variant="ghost" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-full bg-primary/10">
              <UserIcon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">
                Welcome back, {userName}!
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge className={`capitalize ${roleBadgeColors[userRole]}`}>
                  {userRole}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
                    {stat.trend && (
                      <p className="text-xs text-success mt-1">{stat.trend}</p>
                    )}
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <stat.icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-display">Quick Actions</CardTitle>
            <CardDescription>Common tasks for your role</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto py-6 flex-col gap-2 hover:bg-accent hover:text-accent-foreground hover:border-accent"
                  onClick={() => {
                    if (action.href === "/book") {
                      navigate("/book");
                    } else {
                      toast.info(`${action.label} - Coming soon!`);
                    }
                  }}
                >
                  <action.icon className="h-6 w-6" />
                  <span className="text-sm font-medium">{action.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity & Upcoming */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-display">Recent Activity</CardTitle>
              <CardDescription>Your latest actions and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "Oil change completed", time: "2 hours ago", status: "completed" },
                  { action: "Brake inspection scheduled", time: "Yesterday", status: "scheduled" },
                  { action: "Invoice #1234 paid", time: "2 days ago", status: "paid" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div>
                      <p className="font-medium text-foreground">{item.action}</p>
                      <p className="text-sm text-muted-foreground">{item.time}</p>
                    </div>
                    <Badge variant="secondary" className="capitalize">
                      {item.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-display">Upcoming</CardTitle>
              <CardDescription>Scheduled appointments and tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { title: "Full Inspection - Toyota Camry", date: "Tomorrow, 9:00 AM", type: "Appointment" },
                  { title: "Brake Pad Replacement", date: "Feb 5, 2:00 PM", type: "Service" },
                  { title: "Annual Maintenance Due", date: "Feb 10", type: "Reminder" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 py-3 border-b last:border-0">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Calendar className="h-4 w-4 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                    </div>
                    <Badge variant="outline">{item.type}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
