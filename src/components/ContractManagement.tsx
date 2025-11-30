import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Search, Filter, Plus, FileText, Clock, Users, AlertCircle, CheckCircle2, Send } from 'lucide-react';

const contracts = [
  { id: 'CNT-2024-0847', title: 'Vendor Service Agreement', status: 'In Review', party: 'TechCorp Solutions', lastUpdated: '2025-11-20', riskScore: 'Low', value: '$250K' },
  { id: 'CNT-2024-0823', title: 'Software License Agreement', status: 'Draft', party: 'CloudSystems Inc', lastUpdated: '2025-11-22', riskScore: 'Medium', value: '$180K' },
  { id: 'CNT-2024-0801', title: 'Commercial Lease', status: 'Executed', party: 'Property Holdings Ltd', lastUpdated: '2025-10-15', riskScore: 'Low', value: '$2.1M' },
  { id: 'CNT-2024-0789', title: 'Partnership Agreement', status: 'In Review', party: 'FinTech Partners', lastUpdated: '2025-11-24', riskScore: 'High', value: '$5.2M' },
  { id: 'CNT-2024-0765', title: 'Consulting Services', status: 'Draft', party: 'Advisory Group LLC', lastUpdated: '2025-11-18', riskScore: 'Low', value: '$95K' },
];

export function ContractManagement() {
  const [selectedContract, setSelectedContract] = useState(contracts[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const statusColors: Record<string, string> = {
    'Draft': 'secondary',
    'In Review': 'default',
    'Executed': 'default',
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
                <h1 className="text-slate-900 text-2xl mb-1">Contract Management</h1>
                <p className="text-slate-600">Manage contracts and agreements across the organization</p>
              </div>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                <Plus className="w-4 h-4 mr-2" />
                New Contract
              </Button>
            </div>
          </header>

          <div className="p-8 space-y-6">
            {/* Search and Filter */}
            <Card className="p-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search contracts by ID, title, or party..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  {['All', 'Draft', 'In Review', 'Executed'].map((status) => (
                    <Button
                      key={status}
                      variant={filterStatus === status ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setFilterStatus(status)}
                      className={filterStatus === status ? 'bg-indigo-600 hover:bg-indigo-700' : ''}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </Card>

            {/* Contracts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {contracts.map((contract) => (
                <Card 
                  key={contract.id}
                  className="p-6 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-indigo-200"
                  onClick={() => setSelectedContract(contract)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-indigo-600" />
                    </div>
                    <Badge variant={statusColors[contract.status] as any}>
                      {contract.status}
                    </Badge>
                  </div>
                  <h3 className="text-slate-900 mb-2">{contract.title}</h3>
                  <p className="text-slate-600 text-sm mb-4">{contract.party}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Contract Value</span>
                      <span className="text-slate-900">{contract.value}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Risk Score</span>
                      <Badge 
                        variant={
                          contract.riskScore === 'High' ? 'destructive' :
                          contract.riskScore === 'Medium' ? 'default' : 'secondary'
                        }
                        className="text-xs"
                      >
                        {contract.riskScore}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
                      <Clock className="w-3 h-3" />
                      Updated {contract.lastUpdated}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Contract Detail View */}
            <Card className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-slate-900 text-xl">{selectedContract.title}</h2>
                    <Badge variant={statusColors[selectedContract.status] as any}>
                      {selectedContract.status}
                    </Badge>
                  </div>
                  <p className="text-slate-600">Contract ID: {selectedContract.id}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Generate Summary</Button>
                  <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                    <Send className="w-4 h-4 mr-2" />
                    Send for Approval
                  </Button>
                </div>
              </div>

              <Tabs defaultValue="details" className="w-full">
                <TabsList>
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="versions">Version History</TabsTrigger>
                  <TabsTrigger value="comparison">Redline Comparison</TabsTrigger>
                  <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
                  <TabsTrigger value="obligations">Key Obligations</TabsTrigger>
                </TabsList>

                <TabsContent value="details" className="space-y-6 pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm text-slate-600 mb-2">Contracting Parties</h3>
                        <div className="space-y-2">
                          <div className="p-3 bg-slate-50 rounded-lg">
                            <p className="text-slate-900 text-sm">Bank Legal Entity</p>
                            <p className="text-slate-600 text-xs">First Party</p>
                          </div>
                          <div className="p-3 bg-slate-50 rounded-lg">
                            <p className="text-slate-900 text-sm">{selectedContract.party}</p>
                            <p className="text-slate-600 text-xs">Second Party</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm text-slate-600 mb-2">Contract Value</h3>
                        <p className="text-slate-900 text-2xl">{selectedContract.value}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h3 className="text-blue-900 text-sm mb-2">Key Dates</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-blue-700">Effective Date</span>
                            <span className="text-blue-900">2025-01-01</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-blue-700">Expiration Date</span>
                            <span className="text-blue-900">2026-12-31</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-blue-700">Notice Period</span>
                            <span className="text-blue-900">90 days</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                        <h3 className="text-amber-900 text-sm mb-2">Auto-Renewal</h3>
                        <p className="text-amber-700 text-xs">
                          This contract will auto-renew unless notice is provided 90 days before expiration.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="versions" className="pt-4">
                  <div className="space-y-3">
                    {[
                      { version: 'v3.0', author: 'Sarah Johnson', date: '2025-11-20 14:30', changes: 'Updated payment terms and liability clause', status: 'Current' },
                      { version: 'v2.1', author: 'Michael Chen', date: '2025-11-15 10:15', changes: 'Minor edits to termination section', status: 'Previous' },
                      { version: 'v2.0', author: 'Sarah Johnson', date: '2025-11-10 09:00', changes: 'Added intellectual property provisions', status: 'Previous' },
                      { version: 'v1.0', author: 'Legal Team', date: '2025-11-01 11:45', changes: 'Initial draft', status: 'Previous' },
                    ].map((version, index) => (
                      <div key={index} className="p-4 border border-slate-200 rounded-lg hover:border-indigo-200 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <Badge variant={version.status === 'Current' ? 'default' : 'secondary'}>
                              {version.version}
                            </Badge>
                            <span className="text-slate-900 text-sm">{version.author}</span>
                          </div>
                          <span className="text-slate-600 text-xs">{version.date}</span>
                        </div>
                        <p className="text-slate-600 text-sm">{version.changes}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="comparison" className="pt-4">
                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <div className="bg-slate-50 border-b border-slate-200 p-4 flex items-center justify-between">
                      <span className="text-slate-900 text-sm">Comparing v2.1 → v3.0</span>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Previous Version</Button>
                        <Button variant="outline" size="sm">Current Version</Button>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="p-4 bg-red-50 border-l-4 border-red-400 rounded">
                        <p className="text-red-900 text-sm mb-1">Removed Text</p>
                        <p className="text-red-700 text-sm">
                          Payment shall be made within 30 days of invoice date.
                        </p>
                      </div>
                      <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded">
                        <p className="text-green-900 text-sm mb-1">Added Text</p>
                        <p className="text-green-700 text-sm">
                          Payment shall be made within 45 days of invoice date, with early payment discount of 2% if paid within 15 days.
                        </p>
                      </div>
                      <div className="p-4 bg-amber-50 border-l-4 border-amber-400 rounded">
                        <p className="text-amber-900 text-sm mb-1">Modified Clause</p>
                        <p className="text-amber-700 text-sm">
                          Liability clause updated to cap maximum liability at $500K (previously $250K).
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="risk" className="pt-4">
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <Card className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          </div>
                          <span className="text-slate-900 text-sm">Overall Risk</span>
                        </div>
                        <p className="text-2xl text-green-600">Low</p>
                        <p className="text-xs text-slate-600 mt-1">Risk Score: 28/100</p>
                      </Card>
                      <Card className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <span className="text-slate-900 text-sm">Compliance</span>
                        </div>
                        <p className="text-2xl text-blue-600">Approved</p>
                        <p className="text-xs text-slate-600 mt-1">All checks passed</p>
                      </Card>
                      <Card className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-indigo-600" />
                          </div>
                          <span className="text-slate-900 text-sm">Approvals</span>
                        </div>
                        <p className="text-2xl text-indigo-600">2/3</p>
                        <p className="text-xs text-slate-600 mt-1">In progress</p>
                      </Card>
                    </div>

                    <div>
                      <h3 className="text-slate-900 text-sm mb-4">AI Risk Analysis</h3>
                      <div className="space-y-3">
                        {[
                          { category: 'Financial Risk', score: 25, level: 'Low', detail: 'Payment terms are standard and acceptable' },
                          { category: 'Legal Risk', score: 30, level: 'Low', detail: 'Standard liability clauses with appropriate caps' },
                          { category: 'Compliance Risk', score: 15, level: 'Low', detail: 'Fully compliant with banking regulations' },
                          { category: 'Operational Risk', score: 35, level: 'Medium', detail: 'Some dependencies on third-party systems' },
                        ].map((risk, index) => (
                          <div key={index} className="p-4 border border-slate-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-slate-900 text-sm">{risk.category}</span>
                              <Badge variant={
                                risk.level === 'Low' ? 'secondary' :
                                risk.level === 'Medium' ? 'default' : 'destructive'
                              }>
                                {risk.level}
                              </Badge>
                            </div>
                            <div className="mb-2">
                              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${
                                    risk.level === 'Low' ? 'bg-green-600' :
                                    risk.level === 'Medium' ? 'bg-amber-600' : 'bg-red-600'
                                  }`}
                                  style={{ width: `${risk.score}%` }}
                                ></div>
                              </div>
                            </div>
                            <p className="text-slate-600 text-xs">{risk.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="obligations" className="pt-4">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-slate-900 text-sm mb-4">Key Obligations Extracted by AI</h3>
                      <div className="space-y-3">
                        {[
                          { party: 'Bank', obligation: 'Provide access to banking API within 30 days of contract execution', deadline: '2025-01-30', status: 'Pending' },
                          { party: 'Vendor', obligation: 'Deliver monthly service reports by 5th of each month', deadline: 'Monthly', status: 'Ongoing' },
                          { party: 'Bank', obligation: 'Make payments within 45 days of invoice', deadline: 'Per invoice', status: 'Ongoing' },
                          { party: 'Vendor', obligation: 'Maintain 99.9% uptime SLA', deadline: 'Continuous', status: 'Active' },
                          { party: 'Both', obligation: 'Conduct quarterly business review meetings', deadline: 'Quarterly', status: 'Scheduled' },
                        ].map((obligation, index) => (
                          <div key={index} className="p-4 bg-slate-50 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <Badge variant="outline" className="text-xs">
                                    {obligation.party}
                                  </Badge>
                                  <Badge variant={
                                    obligation.status === 'Pending' ? 'default' :
                                    obligation.status === 'Active' ? 'default' : 'secondary'
                                  } className="text-xs">
                                    {obligation.status}
                                  </Badge>
                                </div>
                                <p className="text-slate-900 text-sm mb-1">{obligation.obligation}</p>
                                <p className="text-slate-600 text-xs flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {obligation.deadline}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
