import { useState } from "react";
import { Bell, Ticket, Heart, Calendar, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface NotifItem {
  id: string;
  icon: React.ElementType;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: NotifItem[] = [
  { id: "1", icon: Ticket, message: "Your ticket for 'Tech Summit 2026' has been confirmed", time: "2 hours ago", read: false },
  { id: "2", icon: Heart, message: "Someone liked your event 'Creative Workshop'", time: "5 hours ago", read: false },
  { id: "3", icon: Calendar, message: "Reminder: 'Design Meetup' starts tomorrow at 6 PM", time: "1 day ago", read: true },
  { id: "4", icon: MessageSquare, message: "New comment on your event 'Music Festival'", time: "2 days ago", read: true },
  { id: "5", icon: Ticket, message: "3 new registrations for 'Startup Pitch Night'", time: "3 days ago", read: true },
];

const Notifications = () => {
  const [notifs, setNotifs] = useState(mockNotifications);

  const markAsRead = (id: string) => {
    setNotifs(notifs.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => setNotifs(notifs.map((n) => ({ ...n, read: true })));

  const unreadCount = notifs.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />
      <div className="flex-1 max-w-2xl mx-auto w-full px-5 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading font-bold text-2xl text-foreground flex items-center gap-2">
            <Bell className="w-6 h-6 text-secondary" /> Notifications
            {unreadCount > 0 && (
              <span className="ml-1 text-xs bg-secondary text-primary px-2 py-0.5 rounded-full font-heading font-bold">{unreadCount}</span>
            )}
          </h1>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-xs text-secondary font-heading font-semibold bg-transparent border-none hover:underline">
              Mark all as read
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {notifs.map((n) => {
            const Icon = n.icon;
            return (
              <div
                key={n.id}
                onClick={() => markAsRead(n.id)}
                className={`flex items-start gap-3 p-4 rounded-xl border transition-colors cursor-pointer ${
                  n.read ? "bg-muted border-border" : "bg-muted/80 border-secondary/30 shadow-sm shadow-[#FFE047]/5"
                }`}
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${n.read ? "bg-[#4a4862]" : "bg-secondary/20"}`}>
                  <Icon className={`w-4 h-4 ${n.read ? "text-muted-foreground" : "text-secondary"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${n.read ? "text-muted-foreground" : "text-foreground font-medium"}`}>{n.message}</p>
                  <span className="text-xs text-muted-foreground mt-1 block">{n.time}</span>
                </div>
                {!n.read && <div className="w-2.5 h-2.5 rounded-full bg-ev-purple shrink-0 mt-1.5" />}
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Notifications;
