import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Search, Filter, Upload, FileText, File, Image, Video, Folder, Download, Eye, MoreVertical, Tag } from 'lucide-react';

const documents = [
  { id: 1, name: 'Commercial Loan Agreement - TechCorp.pdf', type: 'PDF', size: '2.4 MB', uploadedBy: 'Sarah Johnson', date: '2025-11-22', tags: ['Contract', 'Loan', 'TechCorp'], category: 'Contracts' },
  { id: 2, name: 'Court Filing - Case 2024-1847.pdf', type: 'PDF', size: '3.1 MB', uploadedBy: 'Michael Chen', date: '2025-11-20', tags: ['Litigation', 'Court', 'Filing'], category: 'Litigation' },
  { id: 3, name: 'Garnishee Order - GO-2024-1047.pdf', type: 'PDF', size: '856 KB', uploadedBy: 'Emily Davis', date: '2025-11-18', tags: ['Garnishee', 'Court Order'], category: 'Garnishee Orders' },
  { id: 4, name: 'Vendor Agreement - CloudSystems.docx', type: 'DOCX', size: '1.2 MB', uploadedBy: 'Sarah Johnson', date: '2025-11-15', tags: ['Contract', 'Vendor', 'SaaS'], category: 'Contracts' },
  { id: 5, name: 'Legal Opinion - Regulatory Compliance.pdf', type: 'PDF', size: '1.8 MB', uploadedBy: 'David Wilson', date: '2025-11-12', tags: ['Opinion', 'Compliance', 'Regulatory'], category: 'Legal Opinions' },
  { id: 6, name: 'Employment Agreement Template.docx', type: 'DOCX', size: '890 KB', uploadedBy: 'Sarah Johnson', date: '2025-11-10', tags: ['Template', 'Employment', 'HR'], category: 'Templates' },
  { id: 7, name: 'Board Resolution - Legal Matter.pdf', type: 'PDF', size: '654 KB', uploadedBy: 'Michael Chen', date: '2025-11-08', tags: ['Board', 'Resolution', 'Corporate'], category: 'Corporate' },
  { id: 8, name: 'Due Diligence Report - Acquisition.xlsx', type: 'XLSX', size: '3.5 MB', uploadedBy: 'Emily Davis', date: '2025-11-05', tags: ['Due Diligence', 'M&A', 'Report'], category: 'Corporate' },
];

const getFileIcon = (type: string) => {
  switch (type) {
    case 'PDF':
      return FileText;
    case 'DOCX':
      return File;
    case 'XLSX':
      return File;
    case 'Image':
      return Image;
    case 'Video':
      return Video;
    default:
      return File;
  }
};

export function DocumentManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState(documents[0]);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-screen">
          {/* Header */}
          <header className="bg-white border-b border-slate-200 px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-slate-900 text-2xl mb-1">Document Management</h1>
                <p className="text-slate-600">Intelligent document repository with smart search</p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Documents
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Upload Documents</DialogTitle>
                  </DialogHeader>
                  <div className="py-8">
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-12 text-center hover:border-indigo-400 hover:bg-indigo-50 transition-colors cursor-pointer">
                      <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      <p className="text-slate-900 mb-1">Drop files here or click to browse</p>
                      <p className="text-slate-600 text-sm">Support for PDF, DOCX, XLSX, and more</p>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </header>

          <div className="p-8 space-y-6">
            {/* Search and Filter */}
            <Card className="p-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search documents by name, tags, or content..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <Button variant="outline">
                  <Tag className="w-4 h-4 mr-2" />
                  Tags
                </Button>
              </div>
            </Card>

            {/* Quick Access Folders */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'Contracts', count: 124, color: 'bg-blue-100 text-blue-600' },
                { name: 'Litigation', count: 87, color: 'bg-amber-100 text-amber-600' },
                { name: 'Garnishee Orders', count: 45, color: 'bg-red-100 text-red-600' },
                { name: 'Corporate', count: 156, color: 'bg-green-100 text-green-600' },
              ].map((folder) => (
                <Card key={folder.name} className="p-4 hover:shadow-md transition-all cursor-pointer">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${folder.color}`}>
                    <Folder className="w-6 h-6" />
                  </div>
                  <h3 className="text-slate-900 mb-1">{folder.name}</h3>
                  <p className="text-slate-600 text-sm">{folder.count} documents</p>
                </Card>
              ))}
            </div>

            {/* Documents List */}
            <Card className="overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-slate-900 text-lg">All Documents</h2>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">Grid View</Button>
                  <Button variant="ghost" size="sm">List View</Button>
                </div>
              </div>
              <div className="divide-y divide-slate-200">
                {documents.map((doc) => {
                  const Icon = getFileIcon(doc.type);
                  return (
                    <div 
                      key={doc.id}
                      className="p-4 hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-between"
                      onClick={() => {
                        setSelectedDoc(doc);
                        setShowPreview(true);
                      }}
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-slate-900 text-sm mb-1">{doc.name}</h3>
                          <div className="flex items-center gap-3 text-xs text-slate-600">
                            <span>{doc.uploadedBy}</span>
                            <span>•</span>
                            <span>{doc.date}</span>
                            <span>•</span>
                            <span>{doc.size}</span>
                          </div>
                          <div className="flex gap-2 mt-2">
                            {doc.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </ScrollArea>
      </div>

      {/* Document Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-5xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>{selectedDoc?.name}</DialogTitle>
          </DialogHeader>
          
          <div className="grid grid-cols-3 gap-6">
            {/* Preview */}
            <div className="col-span-2 space-y-4">
              <div className="aspect-[8.5/11] bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200">
                <div className="text-center text-slate-400">
                  <FileText className="w-16 h-16 mx-auto mb-2" />
                  <p>Document Preview</p>
                  <p className="text-sm">Click download to view full document</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" className="flex-1">
                  Share
                </Button>
              </div>
            </div>

            {/* Metadata */}
            <div className="space-y-4">
              <div>
                <h3 className="text-slate-900 text-sm mb-3">Document Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-slate-600 text-xs mb-1">File Type</p>
                    <p className="text-slate-900 text-sm">{selectedDoc?.type}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 text-xs mb-1">Size</p>
                    <p className="text-slate-900 text-sm">{selectedDoc?.size}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 text-xs mb-1">Uploaded By</p>
                    <p className="text-slate-900 text-sm">{selectedDoc?.uploadedBy}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 text-xs mb-1">Upload Date</p>
                    <p className="text-slate-900 text-sm">{selectedDoc?.date}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 text-xs mb-1">Category</p>
                    <p className="text-slate-900 text-sm">{selectedDoc?.category}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-slate-900 text-sm mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedDoc?.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-blue-900 text-sm mb-2">AI Extraction</h3>
                <p className="text-blue-700 text-xs">
                  Key information has been automatically extracted from this document.
                </p>
              </div>

              <div>
                <h3 className="text-slate-900 text-sm mb-3">Related Documents</h3>
                <div className="space-y-2">
                  <div className="p-2 bg-slate-50 rounded text-xs hover:bg-slate-100 cursor-pointer">
                    Related Contract v2.0.pdf
                  </div>
                  <div className="p-2 bg-slate-50 rounded text-xs hover:bg-slate-100 cursor-pointer">
                    Amendment - TechCorp.pdf
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
