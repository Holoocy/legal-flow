import { Sidebar } from "./Sidebar";
import { StatsCard } from "./StatsCard";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Gavel,
  FileText,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Brain,
  Bell,
} from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";

const activities = [
  {
    id: 1,
    type: "email",
    title: "New email from external counsel",
    time: "10 minutes ago",
    priority: "high",
  },
  {
    id: 2,
    type: "deadline",
    title: "Contract review deadline approaching",
    time: "1 hour ago",
    priority: "medium",
  },
  {
    id: 3,
    type: "filing",
    title: "Court filing submitted successfully",
    time: "2 hours ago",
    priority: "low",
  },
  {
    id: 4,
    type: "case",
    title: "New litigation case assigned",
    time: "3 hours ago",
    priority: "high",
  },
  {
    id: 5,
    type: "garnishee",
    title: "Garnishee order executed",
    time: "5 hours ago",
    priority: "medium",
  },
  {
    id: 6,
    type: "approval",
    title: "Contract approved by Legal Head",
    time: "6 hours ago",
    priority: "low",
  },
];

const alerts = [
  {
    id: 1,
    title: "Hearing scheduled for Case #2024-1847",
    date: "Tomorrow, 10:00 AM",
    court: "High Court",
    type: "hearing",
  },
  {
    id: 2,
    title: "Contract renewal deadline",
    date: "Dec 2, 2025",
    party: "Vendor Agreement",
    type: "deadline",
  },
  {
    id: 3,
    title: "Overdue: Response to garnishee order",
    date: "Overdue by 2 days",
    amount: "$45,000",
    type: "overdue",
  },
];

const aiInsights = [
  {
    id: 1,
    type: "warning",
    text:
      "Potential delay detected in Case #2024-1847 due to document submission gap",
    confidence: 87,
  },
  {
    id: 2,
    type: "risk",
    text:
      "Upcoming regulatory risk: New banking compliance regulation effective Jan 2026",
    confidence: 92,
  },
  {
    id: 3,
    type: "opportunity",
    text: "3 similar cases can be consolidated to reduce legal costs by 40%",
    confidence: 78,
  },
  {
    id: 4,
    type: "alert",
    text:
      "SLA breach predicted for garnishee order #GO-2024-982 if not actioned within 24h",
    confidence: 95,
  },
];

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-screen">
          {/* Header */}
          <header className="bg-white border-b border-slate-200 px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-slate-900 text-2xl mb-1">Dashboard</h1>
                <p className="text-slate-600">
                  Welcome back, here's your legal operations overview
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Clock className="w-4 h-4 mr-2" />
                  Last 30 days
                </Button>
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                  Generate Report
                </Button>
              </div>
            </div>
          </header>

          <div className="p-8 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Active Cases"
                value="24"
                change="+3 this week"
                changeType="neutral"
                icon={Gavel}
                iconColor="bg-blue-100 text-blue-600"
              />
              <StatsCard
                title="Contracts in Review"
                value="17"
                change="-2 from last week"
                changeType="positive"
                icon={FileText}
                iconColor="bg-green-100 text-green-600"
              />
              <StatsCard
                title="Pending Garnishee Orders"
                value="8"
                change="+1 new today"
                changeType="neutral"
                icon={DollarSign}
                iconColor="bg-amber-100 text-amber-600"
              />
              <StatsCard
                title="Escalations"
                value="5"
                change="2 critical"
                changeType="negative"
                icon={AlertTriangle}
                iconColor="bg-red-100 text-red-600"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Activity Timeline */}
              <Card className="lg:col-span-2 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-slate-900 text-lg mb-1">
                      Recent Activity
                    </h2>
                    <p className="text-slate-600 text-sm">
                      Timeline of recent events and updates
                    </p>
                  </div>
                  <Button variant="ghost" size="sm">
                    View all
                  </Button>
                </div>

                <div className="space-y-4">
                  {activities.map((activity, index) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0"
                    >
                      <div className="relative">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            activity.priority === "high"
                              ? "bg-red-100 text-red-600"
                              : activity.priority === "medium"
                              ? "bg-amber-100 text-amber-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {activity.type === "email" && (
                            <Bell className="w-5 h-5" />
                          )}
                          {activity.type === "deadline" && (
                            <Clock className="w-5 h-5" />
                          )}
                          {activity.type === "filing" && (
                            <CheckCircle2 className="w-5 h-5" />
                          )}
                          {activity.type === "case" && (
                            <Gavel className="w-5 h-5" />
                          )}
                          {activity.type === "garnishee" && (
                            <DollarSign className="w-5 h-5" />
                          )}
                          {activity.type === "approval" && (
                            <CheckCircle2 className="w-5 h-5" />
                          )}
                        </div>
                        {index < activities.length - 1 && (
                          <div className="absolute top-10 left-1/2 w-px h-6 bg-slate-200 -translate-x-1/2"></div>
                        )}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className="text-slate-900 text-sm mb-1">
                          {activity.title}
                        </p>
                        <p className="text-slate-500 text-xs">
                          {activity.time}
                        </p>
                      </div>
                      <Badge
                        variant={
                          activity.priority === "high"
                            ? "destructive"
                            : "secondary"
                        }
                        className="mt-1"
                      >
                        {activity.priority}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Alerts Panel */}
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  <h2 className="text-slate-900 text-lg">Alerts & Deadlines</h2>
                </div>

                <div className="space-y-4">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-lg border ${
                        alert.type === "overdue"
                          ? "bg-red-50 border-red-200"
                          : alert.type === "hearing"
                          ? "bg-blue-50 border-blue-200"
                          : "bg-amber-50 border-amber-200"
                      }`}
                    >
                      <h3 className="text-slate-900 text-sm mb-2">
                        {alert.title}
                      </h3>
                      <div className="space-y-1">
                        <p className="text-slate-600 text-xs flex items-center gap-2">
                          <Clock className="w-3 h-3" />
                          {alert.date}
                        </p>
                        {alert.court && (
                          <p className="text-slate-600 text-xs">
                            {alert.court}
                          </p>
                        )}
                        {alert.party && (
                          <p className="text-slate-600 text-xs">
                            {alert.party}
                          </p>
                        )}
                        {alert.amount && (
                          <p className="text-slate-900 text-xs">
                            {alert.amount}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" size="sm" className="w-full mt-4">
                  View all alerts
                </Button>
              </Card>
            </div>

            {/* AI Insights Panel */}
            <Card className="p-6 bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-slate-900 text-lg">
                    AI-Powered Insights
                  </h2>
                  <p className="text-slate-600 text-sm">
                    Intelligent recommendations and risk analysis
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {aiInsights.map((insight) => (
                  <div
                    key={insight.id}
                    className="bg-white rounded-lg p-4 border border-slate-200"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          insight.type === "warning"
                            ? "bg-amber-100 text-amber-600"
                            : insight.type === "risk"
                            ? "bg-red-100 text-red-600"
                            : insight.type === "opportunity"
                            ? "bg-green-100 text-green-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {insight.type === "warning" && (
                          <AlertTriangle className="w-4 h-4" />
                        )}
                        {insight.type === "risk" && (
                          <AlertCircle className="w-4 h-4" />
                        )}
                        {insight.type === "opportunity" && (
                          <TrendingUp className="w-4 h-4" />
                        )}
                        {insight.type === "alert" && (
                          <Bell className="w-4 h-4" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-slate-900 text-sm mb-2">
                          {insight.text}
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-indigo-600 rounded-full"
                              style={{ width: `${insight.confidence}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-slate-600">
                            {insight.confidence}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
export const Component = Dashboard;
