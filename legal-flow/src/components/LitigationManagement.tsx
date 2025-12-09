import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import {
  Search,
  Filter,
  Plus,
  Calendar,
  FileText,
  TrendingUp,
  Clock,
  User,
  MapPin,
  Download,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const cases = [
  {
    id: "CASE-2024-1847",
    title: "Commercial Loan Dispute",
    court: "High Court",
    status: "Active",
    nextDate: "2025-12-15",
    counsel: "Smith & Partners",
    exposure: "High",
    amount: "$1.2M",
  },
  {
    id: "CASE-2024-1823",
    title: "Employment Dispute",
    court: "Labour Court",
    status: "Pending",
    nextDate: "2025-12-10",
    counsel: "Johnson Legal",
    exposure: "Medium",
    amount: "$450K",
  },
  {
    id: "CASE-2024-1801",
    title: "Regulatory Compliance",
    court: "Banking Tribunal",
    status: "Active",
    nextDate: "2025-12-20",
    counsel: "Internal",
    exposure: "Low",
    amount: "$85K",
  },
  {
    id: "CASE-2024-1789",
    title: "Contract Breach",
    court: "Commercial Court",
    status: "Active",
    nextDate: "2025-12-12",
    counsel: "Davis & Co",
    exposure: "High",
    amount: "$2.1M",
  },
  {
    id: "CASE-2024-1765",
    title: "Property Dispute",
    court: "Civil Court",
    status: "Discovery",
    nextDate: "2025-12-18",
    counsel: "Miller Associates",
    exposure: "Medium",
    amount: "$680K",
  },
];

const exposureData = [
  { month: "Jul", amount: 2400 },
  { month: "Aug", amount: 2210 },
  { month: "Sep", amount: 2900 },
  { month: "Oct", amount: 2780 },
  { month: "Nov", amount: 3200 },
  { month: "Dec", amount: 2890 },
];

const hearings = [
  {
    date: "2025-12-15",
    time: "10:00 AM",
    type: "Main Hearing",
    status: "Scheduled",
  },
  {
    date: "2024-11-10",
    time: "2:00 PM",
    type: "Pre-trial Conference",
    status: "Completed",
  },
  {
    date: "2024-10-05",
    time: "11:30 AM",
    type: "Case Management",
    status: "Completed",
  },
];

const actionsRequired = [
  { action: "Submit witness statements", due: "2025-12-08", priority: "High" },
  {
    action: "Review opposing counsel submission",
    due: "2025-12-05",
    priority: "Medium",
  },
  { action: "Prepare hearing brief", due: "2025-12-12", priority: "High" },
];

export function LitigationManagement() {
  const [selectedCase, setSelectedCase] = useState(cases[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // Custom badge variant logic
  const getStatusBadgeClass = (status: string) => {
    if (["Active", "Medium", "Scheduled"].includes(status))
      return "bg-black text-white hover:bg-gray-800";
    if (["Pending", "Discovery", "Low", "Completed"].includes(status))
      return "bg-gray-200 text-gray-900 hover:bg-gray-300";
    if (status === "High") return "bg-red-600 text-white hover:bg-red-700";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-screen">
          {/* Header */}
          <header className="bg-white border-b border-slate-200 px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-slate-900 text-2xl mb-1">
                  Litigation Management
                </h1>
                <p className="text-slate-600">
                  Manage and track all litigation cases
                </p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="sm"
                    className="bg-indigo-600 hover:bg-indigo-700"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    New Case
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Case</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <Input placeholder="Case Title" />
                    <Input placeholder="Court Name" />
                    <Input placeholder="Case Number" />
                    <div className="flex gap-4">
                      <Button className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                        Create Case
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </header>

          <div className="p-8 space-y-6">
            {/* Search */}
            <Card className="p-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search cases by ID, title, or court..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
            </Card>

            {/* Cases Table */}
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">
                        Case ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">
                        Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">
                        Court
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">
                        Next Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">
                        Counsel
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">
                        Exposure
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {cases.map((caseItem) => (
                      <tr
                        key={caseItem.id}
                        className="hover:bg-slate-50 cursor-pointer transition-colors"
                        onClick={() => setSelectedCase(caseItem)}
                      >
                        <td className="px-6 py-4 text-sm text-indigo-600">
                          {caseItem.id}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-900">
                          {caseItem.title}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {caseItem.court}
                        </td>
                        <td className="px-6 py-4">
                          <Badge
                            className={getStatusBadgeClass(caseItem.status)}
                          >
                            {caseItem.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {caseItem.nextDate}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {caseItem.counsel}
                        </td>
                        <td className="px-6 py-4">
                          <Badge
                            className={getStatusBadgeClass(caseItem.exposure)}
                          >
                            {caseItem.exposure}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Case Detail */}
            <Card className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-slate-900 text-xl mb-2">
                    {selectedCase.title}
                  </h2>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {selectedCase.court}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {selectedCase.counsel}
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {selectedCase.amount}
                    </span>
                  </div>
                </div>
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                  <Calendar className="w-4 h-4 mr-2" />
                  Auto-Schedule Reminder
                </Button>
              </div>

              <Tabs defaultValue="summary" className="w-full">
                <TabsList className="grid grid-cols-5  bg-gray-100 p-1 rounded-lg">
                  <TabsTrigger
                    value="summary"
                    className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md"
                  >
                    Summary
                  </TabsTrigger>
                  <TabsTrigger
                    value="documents"
                    className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md"
                  >
                    Documents
                  </TabsTrigger>
                  <TabsTrigger
                    value="hearings"
                    className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md"
                  >
                    Hearings
                  </TabsTrigger>
                  <TabsTrigger
                    value="actions"
                    className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md"
                  >
                    Actions Required
                  </TabsTrigger>
                  <TabsTrigger
                    value="analytics"
                    className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md"
                  >
                    Analytics
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="summary" className="space-y-6 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm text-slate-600 mb-2">
                          Case Summary
                        </h3>
                        <p className="text-slate-900 text-sm leading-relaxed">
                          This case involves a commercial loan dispute between
                          the bank and a corporate borrower. The borrower has
                          defaulted on payments totaling {selectedCase.amount}{" "}
                          and the bank is seeking recovery through legal
                          proceedings.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm text-slate-600 mb-2">
                          Key Facts
                        </h3>
                        <ul className="space-y-2">
                          <li className="text-slate-900 text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5"></span>
                            Loan disbursed on Jan 15, 2023
                          </li>
                          <li className="text-slate-900 text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5"></span>
                            First default recorded on Aug 10, 2024
                          </li>
                          <li className="text-slate-900 text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5"></span>
                            Legal notice served on Sep 5, 2024
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                        <h3 className="text-amber-900 text-sm mb-2">
                          Next Hearing
                        </h3>
                        <p className="text-amber-700 text-sm">
                          {selectedCase.nextDate} at 10:00 AM
                        </p>
                        <p className="text-amber-600 text-xs mt-1">
                          {selectedCase.court}
                        </p>
                      </div>
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h3 className="text-blue-900 text-sm mb-2">
                          Case Status
                        </h3>
                        <Badge variant="default" className="mb-2">
                          {selectedCase.status}
                        </Badge>
                        <p className="text-blue-700 text-xs">
                          Discovery phase in progress
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="documents" className="pt-4">
                  <div className="space-y-3">
                    {[
                      {
                        name: "Loan Agreement",
                        date: "2023-01-15",
                        size: "2.4 MB",
                      },
                      {
                        name: "Default Notice",
                        date: "2024-08-10",
                        size: "856 KB",
                      },
                      {
                        name: "Legal Notice",
                        date: "2024-09-05",
                        size: "1.2 MB",
                      },
                      {
                        name: "Court Filing",
                        date: "2024-09-20",
                        size: "3.1 MB",
                      },
                    ].map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-indigo-600" />
                          </div>
                          <div>
                            <p className="text-slate-900 text-sm">{doc.name}</p>
                            <p className="text-slate-600 text-xs">
                              {doc.date} • {doc.size}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="hearings" className="pt-6">
                  <div className="space-y-3">
                    {hearings.map((hearing, index) => (
                      <div
                        key={index}
                        className="p-4 border border-slate-200 rounded-lg"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-slate-900 text-sm">
                            {hearing.type}
                          </h3>
                          <Badge
                            className={getStatusBadgeClass(hearing.status)}
                          >
                            {hearing.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-slate-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {hearing.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {hearing.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="actions" className="pt-6">
                  <div className="space-y-3">
                    {actionsRequired.map((item, index) => (
                      <div
                        key={index}
                        className="p-4 border border-slate-200 rounded-lg hover:border-indigo-300 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-slate-900 text-sm">
                            {item.action}
                          </p>
                          <Badge className={getStatusBadgeClass(item.priority)}>
                            {item.priority}
                          </Badge>
                        </div>
                        <p className="text-slate-600 text-xs flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Due: {item.due}
                        </p>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="analytics" className="pt-4">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-slate-900 text-sm mb-4">
                        Predictive Exposure Analytics
                      </h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={exposureData}>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#e2e8f0"
                            />
                            <XAxis
                              dataKey="month"
                              stroke="#64748b"
                              fontSize={12}
                            />
                            <YAxis stroke="#64748b" fontSize={12} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "white",
                                border: "1px solid #e2e8f0",
                                borderRadius: "8px",
                                fontSize: "12px",
                              }}
                            />
                            <Bar
                              dataKey="amount"
                              fill="#4f46e5"
                              radius={[8, 8, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-blue-900 text-sm mb-1">
                          Estimated Duration
                        </p>
                        <p className="text-blue-600 text-2xl">8-12 months</p>
                      </div>
                      <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                        <p className="text-amber-900 text-sm mb-1">
                          Success Probability
                        </p>
                        <p className="text-amber-600 text-2xl">72%</p>
                      </div>
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-900 text-sm mb-1">Risk Score</p>
                        <p className="text-red-600 text-2xl">High</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Keep other TabsContent as before */}
              </Tabs>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
