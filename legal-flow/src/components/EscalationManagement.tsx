import { Sidebar } from './Sidebar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Search, Filter, AlertTriangle, Clock, Mail, FileText, User } from 'lucide-react';

const escalations = [
  { id: 1, task: 'Response to garnishee order', owner: 'Michael Chen', type: 'Garnishee Order', deadline: '2025-11-25', daysOverdue: 2, stage: 'Critical', riskLevel: 'High' },
  { id: 2, task: 'Contract review approval pending', owner: 'Sarah Johnson', type: 'Contract', deadline: '2025-11-27', daysOverdue: 0, stage: 'Escalated', riskLevel: 'Medium' },
  { id: 3, task: 'Court filing submission', owner: 'Emily Davis', type: 'Litigation', deadline: '2025-11-24', daysOverdue: 3, stage: 'Critical', riskLevel: 'High' },
  { id: 4, task: 'External counsel response awaited', owner: 'David Wilson', type: 'Litigation', deadline: '2025-11-28', daysOverdue: 0, stage: 'Warning', riskLevel: 'Medium' },
  { id: 5, task: 'Document verification incomplete', owner: 'Sarah Johnson', type: 'Document', deadline: '2025-11-26', daysOverdue: 1, stage: 'Escalated', riskLevel: 'Low' },
];

const alerts = [
  { id: 1, type: 'email', message: 'Unanswered email from external counsel (3 days)', priority: 'High', date: '2025-11-23' },
  { id: 2, type: 'deadline', message: 'Filing deadline missed - Case #2024-1801', priority: 'Critical', date: '2025-11-24' },
  { id: 3, type: 'sla', message: 'SLA breach: Garnishee order processing delayed', priority: 'High', date: '2025-11-25' },
  { id: 4, type: 'approval', message: 'Contract approval pending for 5 days', priority: 'Medium', date: '2025-11-21' },
  { id: 5, type: 'review', message: 'Document review overdue by 48 hours', priority: 'Medium', date: '2025-11-24' },
];

const slaTracking = [
  { id: 1, task: 'Garnishee Order Processing', owner: 'Operations Team', deadline: '2025-12-05', status: 'On Track', slaTarget: '10 days', elapsed: '4 days', stage: 'Review' },
  { id: 2, task: 'Contract Review - TechCorp', owner: 'Legal Team', deadline: '2025-12-08', status: 'At Risk', slaTarget: '15 days', elapsed: '12 days', stage: 'Legal Review' },
  { id: 3, task: 'Litigation Response Preparation', owner: 'Sarah Johnson', deadline: '2025-12-10', status: 'Breached', slaTarget: '7 days', elapsed: '9 days', stage: 'Overdue' },
  { id: 4, task: 'Due Diligence Review', owner: 'Michael Chen', deadline: '2025-12-12', status: 'On Track', slaTarget: '20 days', elapsed: '8 days', stage: 'In Progress' },
  { id: 5, task: 'Compliance Check', owner: 'Compliance Team', deadline: '2025-12-15', status: 'On Track', slaTarget: '5 days', elapsed: '2 days', stage: 'Initial Review' },
];

export function EscalationManagement() {
  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-screen">
          {/* Header */}
          <header className="bg-white border-b border-slate-200 px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-slate-900 text-2xl mb-1">Escalation & SLA Management</h1>
                <p className="text-slate-600">Track overdue tasks and SLA performance</p>
              </div>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                Generate SLA Report
              </Button>
            </div>
          </header>

          <div className="p-8 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="text-slate-600 text-sm">Critical</span>
                </div>
                <p className="text-slate-900 text-3xl">3</p>
                <p className="text-slate-600 text-xs mt-1">Requires immediate action</p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="text-slate-600 text-sm">Escalated</span>
                </div>
                <p className="text-slate-900 text-3xl">2</p>
                <p className="text-slate-600 text-xs mt-1">Escalated to management</p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-slate-600 text-sm">Unanswered</span>
                </div>
                <p className="text-slate-900 text-3xl">7</p>
                <p className="text-slate-600 text-xs mt-1">Pending responses</p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-slate-600 text-sm">SLA Breached</span>
                </div>
                <p className="text-slate-900 text-3xl">1</p>
                <p className="text-slate-600 text-xs mt-1">Service level violations</p>
              </Card>
            </div>

            {/* Escalation Dashboard */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-slate-900 text-lg">Escalated Tasks Dashboard</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter by Risk
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                {escalations.map((escalation) => (
                  <div 
                    key={escalation.id}
                    className={`p-4 rounded-lg border-l-4 ${
                      escalation.stage === 'Critical' ? 'bg-red-50 border-red-500' :
                      escalation.stage === 'Escalated' ? 'bg-amber-50 border-amber-500' :
                      'bg-blue-50 border-blue-500'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-slate-900">{escalation.task}</h3>
                          <Badge variant={
                            escalation.stage === 'Critical' ? 'destructive' :
                            escalation.stage === 'Escalated' ? 'default' : 'secondary'
                          }>
                            {escalation.stage}
                          </Badge>
                          <Badge variant="outline">
                            {escalation.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-6 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {escalation.owner}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            Deadline: {escalation.deadline}
                          </span>
                          {escalation.daysOverdue > 0 && (
                            <span className="text-red-600">
                              Overdue by {escalation.daysOverdue} days
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">View Details</Button>
                        <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                          Take Action
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-600">Risk Level:</span>
                      <Badge variant={
                        escalation.riskLevel === 'High' ? 'destructive' :
                        escalation.riskLevel === 'Medium' ? 'default' : 'secondary'
                      } className="text-xs">
                        {escalation.riskLevel}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* SLA Tracking Table */}
            <Card className="overflow-hidden">
              <div className="p-4 border-b border-slate-200">
                <h2 className="text-slate-900 text-lg">SLA Tracking</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">Task</th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">Owner</th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">Deadline</th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">SLA Target</th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">Time Elapsed</th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">Status</th>
                      <th className="px-6 py-3 text-left text-xs text-slate-600">Stage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {slaTracking.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-slate-900">{item.task}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.owner}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.deadline}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.slaTarget}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.elapsed}</td>
                        <td className="px-6 py-4">
                          <Badge variant={
                            item.status === 'On Track' ? 'default' :
                            item.status === 'At Risk' ? 'default' : 'destructive'
                          } className={
                            item.status === 'On Track' ? 'bg-green-600' :
                            item.status === 'At Risk' ? 'bg-amber-600' : ''
                          }>
                            {item.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.stage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Alerts Panel */}
            <Card className="p-6">
              <h2 className="text-slate-900 text-lg mb-4">System Alerts</h2>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div 
                    key={alert.id}
                    className={`p-4 rounded-lg flex items-start justify-between ${
                      alert.priority === 'Critical' ? 'bg-red-50 border border-red-200' :
                      alert.priority === 'High' ? 'bg-amber-50 border border-amber-200' :
                      'bg-blue-50 border border-blue-200'
                    }`}
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        alert.priority === 'Critical' ? 'bg-red-100' :
                        alert.priority === 'High' ? 'bg-amber-100' : 'bg-blue-100'
                      }`}>
                        {alert.type === 'email' && <Mail className="w-5 h-5 text-slate-600" />}
                        {alert.type === 'deadline' && <Clock className="w-5 h-5 text-slate-600" />}
                        {alert.type === 'sla' && <AlertTriangle className="w-5 h-5 text-slate-600" />}
                        {alert.type === 'approval' && <FileText className="w-5 h-5 text-slate-600" />}
                        {alert.type === 'review' && <FileText className="w-5 h-5 text-slate-600" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-slate-900 text-sm">{alert.message}</p>
                          <Badge variant={
                            alert.priority === 'Critical' ? 'destructive' :
                            alert.priority === 'High' ? 'default' : 'secondary'
                          } className="text-xs">
                            {alert.priority}
                          </Badge>
                        </div>
                        <p className="text-slate-600 text-xs">Detected on {alert.date}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Resolve
                    </Button>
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
