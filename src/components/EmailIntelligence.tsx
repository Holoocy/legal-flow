import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, Mail, Inbox, Send, Archive, Trash2, Star, Calendar, CheckSquare, FileText, Tag, User, Clock, Brain } from 'lucide-react';

const emails = [
  { 
    id: 1, 
    from: 'Smith & Partners Law', 
    fromEmail: 'counsel@smithpartners.com',
    subject: 'Re: Case #2024-1847 - Discovery Documents', 
    preview: 'Please find attached the requested discovery documents for your review. We would appreciate your feedback by December 10th...', 
    date: '2025-11-26 09:15', 
    read: false, 
    category: 'Case-related',
    priority: 'High',
    attachments: 3,
    extractedDeadline: '2025-12-10',
    extractedTasks: ['Review discovery documents', 'Provide feedback']
  },
  { 
    id: 2, 
    from: 'TechCorp Legal', 
    fromEmail: 'legal@techcorp.com',
    subject: 'Contract Amendment Request - Vendor Agreement', 
    preview: 'We would like to propose the following amendments to our existing vendor agreement...', 
    date: '2025-11-26 08:45', 
    read: false, 
    category: 'Contract-related',
    priority: 'Medium',
    attachments: 2,
    extractedDeadline: null,
    extractedTasks: ['Review amendment request', 'Schedule negotiation call']
  },
  { 
    id: 3, 
    from: 'District Court Clerk', 
    fromEmail: 'clerk@districtcourt.gov',
    subject: 'Garnishee Order Notice - Case DC-2024-789', 
    preview: 'This is to notify you of a garnishee order issued by the District Court...', 
    date: '2025-11-25 14:30', 
    read: true, 
    category: 'Garnishee',
    priority: 'High',
    attachments: 1,
    extractedDeadline: '2025-12-05',
    extractedTasks: ['Process garnishee order', 'Freeze accounts']
  },
  { 
    id: 4, 
    from: 'Internal Compliance', 
    fromEmail: 'compliance@bank.com',
    subject: 'Quarterly Legal Review Meeting', 
    preview: 'Please confirm your attendance for the quarterly legal review meeting scheduled for December 15th...', 
    date: '2025-11-25 11:20', 
    read: true, 
    category: 'General',
    priority: 'Low',
    attachments: 0,
    extractedDeadline: '2025-12-15',
    extractedTasks: ['Confirm meeting attendance', 'Prepare quarterly report']
  },
];

export function EmailIntelligence() {
  const [selectedEmail, setSelectedEmail] = useState(emails[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Case-related':
        return 'bg-blue-100 text-blue-700';
      case 'Contract-related':
        return 'bg-green-100 text-green-700';
      case 'Garnishee':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      
      <div className="flex-1 overflow-hidden flex">
        {/* Email List */}
        <div className="w-96 bg-white border-r border-slate-200 flex flex-col">
          <div className="p-4 border-b border-slate-200">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search emails..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['All', 'Case-related', 'Contract-related', 'Garnishee', 'General'].map((category) => (
                <Button
                  key={category}
                  variant={filterCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterCategory(category)}
                  className={filterCategory === category ? 'bg-indigo-600 hover:bg-indigo-700 text-xs' : 'text-xs'}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="divide-y divide-slate-200">
              {emails.map((email) => (
                <div
                  key={email.id}
                  className={`p-4 cursor-pointer hover:bg-slate-50 transition-colors ${
                    selectedEmail.id === email.id ? 'bg-indigo-50 border-l-4 border-indigo-600' : ''
                  }`}
                  onClick={() => setSelectedEmail(email)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        !email.read ? 'bg-indigo-600' : 'bg-slate-200'
                      }`}>
                        <User className={`w-4 h-4 ${!email.read ? 'text-white' : 'text-slate-600'}`} />
                      </div>
                      <div>
                        <p className={`text-sm ${!email.read ? 'text-slate-900' : 'text-slate-700'}`}>
                          {email.from}
                        </p>
                        <p className="text-xs text-slate-500">{email.date}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {email.attachments > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {email.attachments} <FileText className="w-3 h-3 ml-1" />
                        </Badge>
                      )}
                      {email.priority === 'High' && (
                        <Badge variant="destructive" className="text-xs">High</Badge>
                      )}
                    </div>
                  </div>
                  <h3 className={`text-sm mb-1 ${!email.read ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                    {email.subject}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-2">{email.preview}</p>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className={`text-xs ${getCategoryColor(email.category)}`}>
                      {email.category}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Email Detail */}
        <div className="flex-1 flex flex-col">
          <div className="bg-white border-b border-slate-200 px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Archive className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Trash2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Star className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Forward
                </Button>
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                  Reply
                </Button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-hidden flex">
            <ScrollArea className="flex-1 p-6">
              <div className="max-w-4xl">
                {/* Email Header */}
                <div className="mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-slate-900 text-xl mb-2">{selectedEmail.subject}</h1>
                      <Badge variant="secondary" className={`text-xs ${getCategoryColor(selectedEmail.category)}`}>
                        {selectedEmail.category}
                      </Badge>
                    </div>
                    {selectedEmail.priority === 'High' && (
                      <Badge variant="destructive">High Priority</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-slate-900">{selectedEmail.from}</p>
                        <p className="text-xs text-slate-500">{selectedEmail.fromEmail}</p>
                      </div>
                    </div>
                    <span className="text-slate-400">•</span>
                    <span>{selectedEmail.date}</span>
                  </div>
                </div>

                {/* Email Content */}
                <div className="prose prose-sm max-w-none mb-6">
                  <p className="text-slate-700 leading-relaxed">
                    {selectedEmail.preview}
                  </p>
                  <p className="text-slate-700 leading-relaxed mt-4">
                    We have completed our review of the documents and have prepared a comprehensive analysis. 
                    Please review at your earliest convenience and let us know if you need any clarifications or 
                    have additional questions.
                  </p>
                  <p className="text-slate-700 leading-relaxed mt-4">
                    Looking forward to your response.
                  </p>
                  <p className="text-slate-700 mt-4">
                    Best regards,<br />
                    {selectedEmail.from}
                  </p>
                </div>

                {/* Attachments */}
                {selectedEmail.attachments > 0 && (
                  <div className="mb-6">
                    <h3 className="text-slate-900 text-sm mb-3">Attachments ({selectedEmail.attachments})</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { name: 'Discovery_Documents_Part1.pdf', size: '2.4 MB' },
                        { name: 'Discovery_Documents_Part2.pdf', size: '3.1 MB' },
                        { name: 'Analysis_Summary.docx', size: '856 KB' },
                      ].map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                              <FileText className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div>
                              <p className="text-slate-900 text-sm">{file.name}</p>
                              <p className="text-slate-600 text-xs">{file.size}</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            Download
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Conversation Timeline */}
                <div className="border-t border-slate-200 pt-6">
                  <h3 className="text-slate-900 text-sm mb-4">Conversation Timeline</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-900 text-sm">Initial Request</span>
                        <span className="text-slate-600 text-xs">2025-11-20 14:30</span>
                      </div>
                      <p className="text-slate-700 text-sm">
                        Can you please provide the discovery documents for Case #2024-1847?
                      </p>
                    </div>
                    <div className="pl-8">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-slate-900 text-sm">Response from {selectedEmail.from}</span>
                          <span className="text-slate-600 text-xs">{selectedEmail.date}</span>
                        </div>
                        <p className="text-slate-700 text-sm">
                          {selectedEmail.preview}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollArea>

            {/* Right Sidebar - AI Insights */}
            <div className="w-80 bg-white border-l border-slate-200 p-6">
              <div className="space-y-6">
                {/* AI Insights */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-slate-900">AI Insights</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <Card className="p-3 bg-blue-50 border-blue-200">
                      <p className="text-blue-900 text-xs mb-1">Email Category</p>
                      <p className="text-blue-700 text-sm">{selectedEmail.category}</p>
                      <p className="text-blue-600 text-xs mt-1">95% confidence</p>
                    </Card>

                    {selectedEmail.priority === 'High' && (
                      <Card className="p-3 bg-red-50 border-red-200">
                        <p className="text-red-900 text-xs mb-1">Priority Level</p>
                        <p className="text-red-700 text-sm">High - Requires immediate attention</p>
                      </Card>
                    )}
                  </div>
                </div>

                {/* Extracted Deadlines */}
                {selectedEmail.extractedDeadline && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar className="w-4 h-4 text-slate-600" />
                      <h3 className="text-slate-900 text-sm">Extracted Deadlines</h3>
                    </div>
                    <Card className="p-3 bg-amber-50 border-amber-200">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-amber-600" />
                        <p className="text-amber-900 text-sm">{selectedEmail.extractedDeadline}</p>
                      </div>
                      <p className="text-amber-700 text-xs">Deadline detected in email content</p>
                      <Button size="sm" variant="outline" className="w-full mt-2 text-xs">
                        Add to Calendar
                      </Button>
                    </Card>
                  </div>
                )}

                {/* Auto-Generated Tasks */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <CheckSquare className="w-4 h-4 text-slate-600" />
                    <h3 className="text-slate-900 text-sm">Auto-Generated Tasks</h3>
                  </div>
                  <div className="space-y-2">
                    {selectedEmail.extractedTasks.map((task, index) => (
                      <div key={index} className="p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-start gap-2">
                          <input type="checkbox" className="mt-0.5" />
                          <p className="text-slate-900 text-sm flex-1">{task}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-2 text-xs">
                    Create All Tasks
                  </Button>
                </div>

                {/* Related Items */}
                <div>
                  <h3 className="text-slate-900 text-sm mb-3">Related Items</h3>
                  <div className="space-y-2">
                    <div className="p-3 bg-slate-50 rounded-lg text-sm cursor-pointer hover:bg-slate-100 transition-colors">
                      <p className="text-slate-900 mb-1">Case #2024-1847</p>
                      <p className="text-slate-600 text-xs">Active litigation case</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg text-sm cursor-pointer hover:bg-slate-100 transition-colors">
                      <p className="text-slate-900 mb-1">3 related documents</p>
                      <p className="text-slate-600 text-xs">In document repository</p>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div>
                  <h3 className="text-slate-900 text-sm mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <FileText className="w-4 h-4 mr-2" />
                      Create Case Note
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Meeting
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Tag className="w-4 h-4 mr-2" />
                      Add Tags
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
