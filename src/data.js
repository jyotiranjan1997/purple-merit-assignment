// All the dummy data used by the screens lives here.

export const stats = [
  { label: "Total live streams", value: "1,000", change: "+12" },
  { label: "Total video calls", value: "1,000", change: "+12" },
  { label: "Total audio calls", value: "1,000", change: "+12" },
  { label: "Total bookings", value: "1,000", change: "+12" },
];

export const requests = [
  {
    id: 1,
    name: "Priya Sharma",
    handle: "@priya.wellness",
    note: "First-time booking",
    type: "Video",
    duration: "30 min",
    price: 1500,
    date: "Thu, Oct 8 · 4:00 – 4:30 PM",
    day: "THU",
    dayNumber: 8,
    time: "4:00 – 4:30 PM",
    respondIn: "22h",
    clash: "1 other request for this time · the first one you accept gets the slot",
    message: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
  },
  {
    id: 2,
    name: "Rohan Mehta",
    handle: "@rohan.lifts",
    note: "Booked 2 calls before",
    type: "Voice",
    duration: "15 min",
    price: 800,
    date: "Fri, Oct 9 · 11:00 – 11:15 AM",
    day: "FRI",
    dayNumber: 9,
    time: "11:00 – 11:15 AM",
    respondIn: "40h",
    message: "Quick fitness Q&A, following up on your last reel.",
  },
];

export const upcomingCalls = [
  { id: 1, day: "TODAY", date: 5, name: "Kabir Singh", time: "4:00 – 4:30 PM", type: "Video", duration: "30 min", price: 1500, startsIn: "2h 15m" },
  { id: 2, day: "WED", date: 7, name: "Ananya Rao", time: "6:00 – 6:15 PM", type: "Voice", duration: "15 min", price: 800 },
  { id: 3, day: "SAT", date: 10, name: "Meera Iyer", time: "12:00 – 12:30 PM", type: "Video", duration: "30 min", price: 1500 },
];

export const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const defaultHours = {
  Monday: ["10:00 AM – 1:00 PM", "3:00 – 6:00 PM"],
  Tuesday: ["10:00 AM – 1:00 PM", "2:00 – 6:00 PM"],
  Wednesday: ["10:00 AM – 6:00 PM"],
  Thursday: ["11:00 AM – 1:00 PM", "2:00 – 6:00 PM"],
  Friday: ["10:00 AM – 4:00 PM"],
  Saturday: ["11:00 AM – 2:00 PM"],
  Sunday: [],
};
