import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { DollarSign, FileText, Clock, Building2, Download, Eye, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface GarnisheeOrder {
  id: string;
  amount: string;
  court: string;
  caseNumber: string;
  accountsAffected: number;
  receivedDate: string;
  deadline: string;
  status: 'Received' | 'Review' | 'Execution' | 'Completed';
  priority: 'High' | 'Medium' | 'Low';
}

const orders: GarnisheeOrder[] = [
  { id: 'GO-2024-1047', amount: '$45,000', court: 'District Court', caseNumber: 'DC-2024-789', accountsAffected: 2, receivedDate: '2025-11-22', deadline: '2025-12-05', status: 'Received', priority: 'High' },
  { id: 'GO-2024-1035', amount: '$12,500', court: 'High Court', caseNumber: 'HC-2024-456', accountsAffected: 1, receivedDate: '2025-11-20', deadline: '2025-12-08', status: 'Review', priority: 'Medium' },
  { id: 'GO-2024-1021', amount: '$78,900', court: 'Commercial Court', caseNumber: 'CC-2024-321', accountsAffected: 3, receivedDate: '2025-11-18', deadline: '2025-12-10', status: 'Execution', priority: 'High' },
  { id: 'GO-2024-1009', amount: '$23,400', court: 'District Court', caseNumber: 'DC-2024-654', accountsAffected: 1, receivedDate: '2025-11-15', deadline: '2025-12-12', status: 'Execution', priority: 'Low' },
  { id: 'GO-2024-0987', amount: '$55,200', court: 'High Court', caseNumber: 'HC-2024-198', accountsAffected: 2, receivedDate: '2025-11-10', deadline: '2025-11-28', status: 'Completed', priority: 'Medium' },
];

export function GarnisheeManagement() {
  const [selectedOrder, setSelectedOrder] = useState<GarnisheeOrder | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const getOrdersByStatus = (status: string) => {
    return orders.filter(order => order.status === status);
  };

  const openOrderDetail = (order: GarnisheeOrder) => {
    setSelectedOrder(order);
    setShowDetail(true);
  };

  const KanbanColumn = ({ title, status, count }: { title: string, status: string, count: number }) => {
    const ordersInStatus = getOrdersByStatus(status);
    
    return (
      <div className="flex-1 min-w-[300px]">
        <div className="bg-slate-100 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-900">{title}</h3>
            <Badge variant="secondary">{count}</Badge>
          </div>
        </div>
        <div className="space-y-3">
          {ordersInStatus.map((order) => (
            <Card 
              key={order.id}
              className="p-4 cursor-pointer hover:shadow-md transition-all border-l-4"
              style={{
                borderLeftColor: 
                  order.priority === 'High' ? '#ef4444' :
                  order.priority === 'Medium' ? '#f59e0b' : '#10b981'
              }}
              onClick={() => openOrderDetail(order)}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-indigo-600 text-sm">{order.id}</span>
                <Badge variant={
                  order.priority === 'High' ? 'destructive' :
                  order.priority === 'Medium' ? 'default' : 'secondary'
                } className="text-xs">
                  {order.priority}
                </Badge>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 text-xs">Amount</span>
                  <span className="text-slate-900">{order.amount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 text-xs">Court</span>
                  <span className="text-slate-900 text-xs">{order.court}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 text-xs">Accounts</span>
                  <span className="text-slate-900 text-xs">{order.accountsAffected}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <Clock className="w-3 h-3" />
                  Due: {order.deadline}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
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
                <h1 className="text-slate-900 text-2xl mb-1">Garnishee Order Management</h1>
                <p className="text-slate-600">Track and manage garnishee orders workflow</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Export Report
                </Button>
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                  View Analytics
                </Button>
              </div>
            </div>
          </header>

          <div className="p-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-slate-600 text-sm">Total Amount</span>
                </div>
                <p className="text-slate-900 text-2xl">$215,000</p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="text-slate-600 text-sm">Active Orders</span>
                </div>
                <p className="text-slate-900 text-2xl">8</p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="text-slate-600 text-sm">Due This Week</span>
                </div>
                <p className="text-slate-900 text-2xl">3</p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-slate-600 text-sm">Completed</span>
                </div>
                <p className="text-slate-900 text-2xl">1</p>
              </Card>
            </div>

            {/* Kanban Board */}
            <Card className="p-6">
              <h2 className="text-slate-900 text-lg mb-6">Workflow Board</h2>
              <div className="flex gap-6 overflow-x-auto pb-4">
                <KanbanColumn title="Received" status="Received" count={getOrdersByStatus('Received').length} />
                <KanbanColumn title="Review" status="Review" count={getOrdersByStatus('Review').length} />
                <KanbanColumn title="Execution" status="Execution" count={getOrdersByStatus('Execution').length} />
                <KanbanColumn title="Completed" status="Completed" count={getOrdersByStatus('Completed').length} />
              </div>
            </Card>
          </div>
        </ScrollArea>
      </div>

      {/* Order Detail Dialog */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Garnishee Order Detail - {selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="space-y-6 pt-4">
              {/* Overview */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Order Amount</p>
                    <p className="text-slate-900 text-2xl">{selectedOrder.amount}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Court</p>
                    <p className="text-slate-900">{selectedOrder.court}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Case Number</p>
                    <p className="text-slate-900">{selectedOrder.caseNumber}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Status</p>
                    <Badge variant="default">{selectedOrder.status}</Badge>
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Priority</p>
                    <Badge variant={
                      selectedOrder.priority === 'High' ? 'destructive' :
                      selectedOrder.priority === 'Medium' ? 'default' : 'secondary'
                    }>
                      {selectedOrder.priority}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Deadline</p>
                    <p className="text-slate-900">{selectedOrder.deadline}</p>
                  </div>
                </div>
              </div>

              <Tabs defaultValue="preview" className="w-full">
                <TabsList>
                  <TabsTrigger value="preview">Order Preview</TabsTrigger>
                  <TabsTrigger value="extracted">Extracted Fields</TabsTrigger>
                  <TabsTrigger value="accounts">Affected Accounts</TabsTrigger>
                  <TabsTrigger value="workflow">Approval Workflow</TabsTrigger>
                  <TabsTrigger value="audit">Audit Trail</TabsTrigger>
                </TabsList>

                <TabsContent value="preview" className="space-y-4">
                  <div className="border border-slate-200 rounded-lg p-6 bg-slate-50">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-slate-900">Court Order Document</h3>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                    <div className="aspect-[8.5/11] bg-white rounded border border-slate-200 flex items-center justify-center">
                      <div className="text-center text-slate-400">
                        <FileText className="w-12 h-12 mx-auto mb-2" />
                        <p>Document Preview</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="extracted" className="space-y-3">
                  {[
                    { field: 'Garnishee Amount', value: selectedOrder.amount, confidence: 98 },
                    { field: 'Court Name', value: selectedOrder.court, confidence: 100 },
                    { field: 'Case Number', value: selectedOrder.caseNumber, confidence: 100 },
                    { field: 'Debtor Name', value: 'John Smith Enterprises', confidence: 95 },
                    { field: 'Order Date', value: selectedOrder.receivedDate, confidence: 100 },
                    { field: 'Response Deadline', value: selectedOrder.deadline, confidence: 100 },
                  ].map((field, index) => (
                    <div key={index} className="p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-600 text-sm">{field.field}</span>
                        <Badge variant="outline" className="text-xs">
                          {field.confidence}% confidence
                        </Badge>
                      </div>
                      <p className="text-slate-900">{field.value}</p>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="accounts" className="space-y-3">
                  {[
                    { accountNumber: '****1234', accountHolder: 'John Smith Enterprises', type: 'Current Account', balance: '$45,230', status: 'Frozen' },
                    { accountNumber: '****5678', accountHolder: 'John Smith Enterprises', type: 'Savings Account', balance: '$12,450', status: 'Active' },
                  ].map((account, index) => (
                    <div key={index} className="p-4 border border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-indigo-600" />
                          </div>
                          <div>
                            <p className="text-slate-900 text-sm">{account.accountNumber}</p>
                            <p className="text-slate-600 text-xs">{account.type}</p>
                          </div>
                        </div>
                        <Badge variant={account.status === 'Frozen' ? 'destructive' : 'default'}>
                          {account.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Current Balance</span>
                        <span className="text-slate-900">{account.balance}</span>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="workflow" className="space-y-4">
                  {[
                    { stage: 'Legal Review', approver: 'Sarah Johnson', status: 'Completed', date: '2025-11-23', notes: 'Order verified and valid' },
                    { stage: 'Compliance Check', approver: 'Michael Chen', status: 'Completed', date: '2025-11-24', notes: 'All compliance requirements met' },
                    { stage: 'Finance Approval', approver: 'Emily Davis', status: 'Pending', date: null, notes: null },
                    { stage: 'Execution', approver: 'Operations Team', status: 'Pending', date: null, notes: null },
                  ].map((step, index) => (
                    <div key={index} className="relative pl-8">
                      <div className={`absolute left-0 top-2 w-4 h-4 rounded-full ${
                        step.status === 'Completed' ? 'bg-green-600' :
                        step.status === 'Pending' ? 'bg-amber-400' : 'bg-slate-300'
                      }`}></div>
                      {index < 3 && (
                        <div className="absolute left-2 top-6 w-px h-12 bg-slate-200"></div>
                      )}
                      <div className="pb-4">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-slate-900 text-sm">{step.stage}</h4>
                          <Badge variant={
                            step.status === 'Completed' ? 'default' :
                            step.status === 'Pending' ? 'secondary' : 'outline'
                          }>
                            {step.status}
                          </Badge>
                        </div>
                        <p className="text-slate-600 text-xs mb-1">{step.approver}</p>
                        {step.date && (
                          <p className="text-slate-500 text-xs">{step.date}</p>
                        )}
                        {step.notes && (
                          <p className="text-slate-600 text-xs mt-2 italic">{step.notes}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="audit" className="space-y-3">
                  {[
                    { action: 'Order Received', user: 'System', timestamp: '2025-11-22 09:15:00', details: 'Order automatically captured from court portal' },
                    { action: 'Legal Review Started', user: 'Sarah Johnson', timestamp: '2025-11-23 10:30:00', details: 'Assigned to legal team for review' },
                    { action: 'Fields Extracted', user: 'AI System', timestamp: '2025-11-23 10:31:00', details: 'All fields extracted with high confidence' },
                    { action: 'Legal Review Completed', user: 'Sarah Johnson', timestamp: '2025-11-23 14:45:00', details: 'Order verified and approved for compliance check' },
                    { action: 'Compliance Check Completed', user: 'Michael Chen', timestamp: '2025-11-24 11:20:00', details: 'Compliance requirements satisfied' },
                  ].map((entry, index) => (
                    <div key={index} className="p-3 bg-slate-50 rounded-lg text-sm">
                      <div className="flex items-start justify-between mb-1">
                        <span className="text-slate-900">{entry.action}</span>
                        <span className="text-slate-500 text-xs">{entry.timestamp}</span>
                      </div>
                      <p className="text-slate-600 text-xs mb-1">By: {entry.user}</p>
                      <p className="text-slate-500 text-xs">{entry.details}</p>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>

              <div className="flex gap-3 pt-4 border-t border-slate-200">
                <Button className="flex-1 bg-indigo-600 hover:bg-indigo-700">Approve & Execute</Button>
                <Button variant="outline" className="flex-1">Request More Info</Button>
                <Button variant="outline">Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
