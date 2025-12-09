import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Users,
  FileText,
  Plus,
} from "lucide-react";

const events = [
  {
    id: 1,
    title: "Court Hearing - Case #2024-1847",
    date: "2025-12-05",
    time: "10:00 AM",
    duration: "2 hours",
    type: "Hearing",
    location: "High Court, Court Room 3",
    participants: ["Sarah Johnson", "External Counsel"],
    attachments: 2,
    color: "bg-red-500",
  },
  {
    id: 2,
    title: "Contract Review Meeting",
    date: "2025-12-08",
    time: "2:00 PM",
    duration: "1 hour",
    type: "Meeting",
    location: "Conference Room A",
    participants: ["Legal Team", "Procurement"],
    attachments: 1,
    color: "bg-green-500",
  },
  {
    id: 3,
    title: "Filing Deadline - Garnishee Order",
    date: "2025-12-10",
    time: "5:00 PM",
    duration: "Deadline",
    type: "Deadline",
    location: "District Court",
    participants: ["Michael Chen"],
    attachments: 1,
    color: "bg-amber-500",
  },
  {
    id: 4,
    title: "Quarterly Legal Review",
    date: "2025-12-15",
    time: "9:00 AM",
    duration: "3 hours",
    type: "Meeting",
    location: "Board Room",
    participants: ["Legal Team", "Management"],
    attachments: 0,
    color: "bg-blue-500",
  },
  {
    id: 5,
    title: "Contract Expiry - Vendor Agreement",
    date: "2025-12-20",
    time: "11:59 PM",
    duration: "Deadline",
    type: "Deadline",
    location: "N/A",
    participants: ["Contracts Team"],
    attachments: 1,
    color: "bg-purple-500",
  },
  {
    id: 6,
    title: "Pre-trial Conference",
    date: "2025-12-12",
    time: "11:00 AM",
    duration: "1.5 hours",
    type: "Hearing",
    location: "Commercial Court",
    participants: ["Sarah Johnson", "Counsel"],
    attachments: 3,
    color: "bg-red-500",
  },
];

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1)); // December 2025
  const [view, setView] = useState<"month" | "week">("month");
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [showEventDetail, setShowEventDetail] = useState(false);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  const getEventsForDay = (day: number) => {
    const dateStr = `2025-12-${String(day).padStart(2, "0")}`;
    return events.filter((event) => event.date === dateStr);
  };

  const previousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const openEventDetail = (event: any) => {
    setSelectedEvent(event);
    setShowEventDetail(true);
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
                  Calendar & Scheduling
                </h1>
                <p className="text-slate-600">
                  Manage hearings, deadlines, and meetings
                </p>
              </div>
              <div className="flex gap-2">
                <div className="flex gap-1 mr-4">
                  <Button
                    variant={view === "month" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setView("month")}
                    className={
                      view === "month"
                        ? "bg-indigo-600 hover:bg-indigo-700"
                        : ""
                    }
                  >
                    Month
                  </Button>
                  <Button
                    variant={view === "week" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setView("week")}
                    className={
                      view === "week" ? "bg-indigo-600 hover:bg-indigo-700" : ""
                    }
                  >
                    Week
                  </Button>
                </div>
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                  <Plus className="w-4 h-4 mr-2" />
                  New Event
                </Button>
              </div>
            </div>
          </header>

          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Calendar */}
              <Card className="lg:col-span-3 p-6">
                {/* Calendar Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-slate-900 text-xl">
                    {monthNames[currentDate.getMonth()]}{" "}
                    {currentDate.getFullYear()}
                  </h2>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={previousMonth}>
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentDate(new Date())}
                    >
                      Today
                    </Button>
                    <Button variant="outline" size="sm" onClick={nextMonth}>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Days of Week */}
                <div className="grid grid-cols-7 gap-2 mb-2">
                  {daysOfWeek.map((day) => (
                    <div
                      key={day}
                      className="text-center text-slate-600 text-sm py-2"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {/* Empty cells for days before month starts */}
                  {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                    <div
                      key={`empty-${index}`}
                      className="aspect-square bg-slate-50 rounded-lg"
                    ></div>
                  ))}

                  {/* Days of the month */}
                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1;
                    const dayEvents = getEventsForDay(day);
                    const isToday = day === 26; // Simulating today as Nov 26

                    return (
                      <div
                        key={day}
                        className={`aspect-square border rounded-lg p-2 hover:border-indigo-300 transition-colors ${
                          isToday
                            ? "border-indigo-600 bg-indigo-50"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <div
                          className={`text-sm mb-1 ${
                            isToday ? "text-indigo-600" : "text-slate-900"
                          }`}
                        >
                          {day}
                        </div>
                        <div className="space-y-1">
                          {dayEvents.slice(0, 2).map((event) => (
                            <div
                              key={event.id}
                              className={`text-xs p-1 rounded cursor-pointer hover:opacity-80 transition-opacity ${event.color} text-white`}
                              onClick={() => openEventDetail(event)}
                            >
                              <p className="truncate">{event.title}</p>
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-slate-600">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="flex gap-4 mt-6 pt-6 border-t border-slate-200">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span className="text-sm text-slate-600">Hearing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-sm text-slate-600">Meeting</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-500 rounded"></div>
                    <span className="text-sm text-slate-600">Deadline</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded"></div>
                    <span className="text-sm text-slate-600">Contract</span>
                  </div>
                </div>
              </Card>

              {/* Upcoming Events Sidebar */}
              <Card className="p-6">
                <h3 className="text-slate-900 mb-4">Upcoming Events</h3>
                <ScrollArea className="h-[600px]">
                  <div className="space-y-3">
                    {events.map((event) => (
                      <div
                        key={event.id}
                        className="p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                        onClick={() => openEventDetail(event)}
                      >
                        <div className="flex items-start gap-2 mb-2">
                          <div
                            className={`w-1 h-full ${event.color} rounded-full`}
                          ></div>
                          <div className="flex-1">
                            <p className="text-slate-900 text-sm mb-1">
                              {event.title}
                            </p>
                            <div className="space-y-1">
                              <p className="text-slate-600 text-xs flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {event.date}
                              </p>
                              <p className="text-slate-600 text-xs flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {event.time}
                              </p>
                            </div>
                          </div>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {event.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </Card>
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* Event Detail Dialog */}
      <Dialog open={showEventDetail} onOpenChange={setShowEventDetail}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedEvent?.title}</DialogTitle>
          </DialogHeader>

          {selectedEvent && (
            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 ${selectedEvent.color} rounded-lg flex items-center justify-center flex-shrink-0`}
                >
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <Badge variant="secondary" className="mb-2">
                    {selectedEvent.type}
                  </Badge>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-4 h-4" />
                      <span>{selectedEvent.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="w-4 h-4" />
                      <span>
                        {selectedEvent.time} • {selectedEvent.duration}
                      </span>
                    </div>
                    {selectedEvent.location !== "N/A" && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-4 h-4" />
                        <span>{selectedEvent.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-slate-900 text-sm mb-3">Participants</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedEvent.participants.map(
                    (participant: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-lg"
                      >
                        <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                          <Users className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-slate-900">
                          {participant}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {selectedEvent.attachments > 0 && (
                <div>
                  <h3 className="text-slate-900 text-sm mb-3">
                    Attachments ({selectedEvent.attachments})
                  </h3>
                  <div className="space-y-2">
                    {Array.from({ length: selectedEvent.attachments }).map(
                      (_, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                        >
                          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-indigo-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-slate-900 text-sm">
                              Document_{index + 1}.pdf
                            </p>
                            <p className="text-slate-600 text-xs">
                              PDF • 1.2 MB
                            </p>
                          </div>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-blue-900 text-sm mb-2">
                  Auto-Generated Event
                </h3>
                <p className="text-blue-700 text-xs">
                  This event was automatically created from court filing
                  deadlines and scheduled hearings.
                </p>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-200">
                <Button className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                  Edit Event
                </Button>
                <Button variant="outline" className="flex-1">
                  Add to Outlook
                </Button>
                <Button variant="outline">Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
