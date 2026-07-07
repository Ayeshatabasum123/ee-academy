import React from "react";
import {
  Video,
  PlayCircle,
  BookOpen,
  Calendar,
  BarChart2,
  Bell,
  ChevronDown,
  Mic,
  PhoneOff,
  Camera,
  GraduationCap,
  Circle,
} from "lucide-react";

// ---- Small reusable bits -------------------------------------------------

function NavLink({ children, active }) {
  return (
    <a
      href="#"
      className={`relative pb-1 text-sm font-medium transition-colors ${
        active ? "text-amber-500" : "text-slate-600 hover:text-slate-900"
      }`}
    >
      {children}
      {active && (
        <span className="absolute -bottom-[21px] left-0 right-0 h-[3px] rounded-full bg-amber-500" />
      )}
    </a>
  );
}

function QuickAccessItem({ icon: Icon, title, subtitle }) {
  return (
    <button className="flex items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-amber-50">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-500">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <span>
        <span className="block text-sm font-semibold text-slate-800">{title}</span>
        <span className="block text-xs text-slate-500">{subtitle}</span>
      </span>
    </button>
  );
}

function ChatBubble({ initial, name, message, color }) {
  return (
    <div className="flex items-start gap-2">
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${color}`}
      >
        {initial}
      </span>
      <div className="leading-tight">
        <p className="text-[11px] font-semibold text-slate-700">{name}</p>
        <p className="text-[11px] text-slate-500">{message}</p>
      </div>
    </div>
  );
}

function RecentlyWatchedRow({ title, subject, duration }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg bg-slate-900">
        <PlayCircle className="h-6 w-6 text-amber-400" fill="currentColor" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="text-xs text-slate-500">{subject}</p>
      </div>
      <span className="text-xs font-medium text-slate-400">{duration}</span>
    </div>
  );
}

// ---- Hero video-call mockup (built from shapes, not copied art) ---------

function LiveClassMockup() {
  return (
    <div className="relative w-full max-w-[560px]">
      {/* laptop screen */}
      <div className="rounded-2xl border-[10px] border-slate-900 bg-slate-900 shadow-2xl">
        <div className="relative flex h-64 overflow-hidden rounded-lg bg-gradient-to-br from-amber-50 to-orange-50 sm:h-72">
          {/* LIVE badge */}
          <span className="absolute left-3 top-3 z-10 flex items-center gap-1 rounded-md bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">
            <Circle className="h-2 w-2 fill-white" /> LIVE
          </span>
          <span className="absolute left-16 top-3 z-10 text-xs font-semibold text-slate-700">
            Maths – Algebra
          </span>

          {/* main teaching area */}
          <div className="flex flex-1 items-center justify-center">
            <div className="relative flex flex-col items-center">
              {/* tutor avatar (illustrative, geometric) */}
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-amber-400 sm:h-28 sm:w-28">
                <div className="h-14 w-14 rounded-full bg-amber-100 sm:h-16 sm:w-16" />
              </div>
              {/* whiteboard */}
              <div className="mt-3 rounded-lg bg-white px-4 py-2 text-center shadow-md">
                <p className="font-mono text-xs text-slate-700 sm:text-sm">2x + 5 = 17</p>
                <p className="font-mono text-xs text-slate-700 sm:text-sm">2x = 12</p>
                <p className="font-mono text-xs font-bold text-amber-600 sm:text-sm">x = 6</p>
              </div>
            </div>
          </div>

          {/* participant chat panel */}
          <div className="hidden w-32 flex-col justify-center gap-3 border-l border-white/40 bg-white/70 p-3 backdrop-blur-sm sm:flex">
            <ChatBubble initial="A" name="Ali" message="Got it!" color="bg-sky-500" />
            <ChatBubble initial="S" name="Sara" message="Thank you!" color="bg-rose-500" />
            <ChatBubble initial="F" name="Fatima" message="Very clear" color="bg-violet-500" />
            <ChatBubble initial="H" name="Hasnain" message="Understood!" color="bg-emerald-500" />
          </div>

          {/* call controls */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow">
              <Mic className="h-4 w-4" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white shadow">
              <PhoneOff className="h-4 w-4" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow">
              <Camera className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
      {/* laptop base */}
      <div className="mx-auto h-3 w-[85%] rounded-b-xl bg-slate-800" />
      <div className="mx-auto h-1.5 w-[95%] rounded-full bg-slate-700" />
    </div>
  );
}

// ---- Main page ------------------------------------------------------------

export default function EEAcademyHome() {
  return (
    <div className="min-h-screen bg-[#FFF8ED] font-sans text-slate-800">
      {/* Navbar */}
      <header className="flex items-center justify-between border-b border-amber-100/80 bg-white px-6 py-4 sm:px-10">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900">
            <GraduationCap className="h-5 w-5 text-amber-400" />
          </span>
          <div className="leading-none">
            <p className="text-sm font-extrabold tracking-tight text-slate-900">EE ACADEMY</p>
            <p className="text-[10px] font-semibold tracking-[0.15em] text-amber-500">
              ONLINE TUITION
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink active>Home</NavLink>
          <NavLink>Live Classes</NavLink>
          <NavLink>Library</NavLink>
          <NavLink>Subjects</NavLink>
          <NavLink>Calendar</NavLink>
          <NavLink>My Progress</NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <button className="relative text-slate-500 hover:text-slate-700">
            <Bell className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
              3
            </span>
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-200 text-sm font-bold text-amber-800">
              AK
            </div>
            <div className="hidden leading-tight sm:block">
              <p className="text-sm font-semibold text-slate-800">Ahmed Khan</p>
              <p className="text-xs text-slate-500">Student</p>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="grid grid-cols-1 items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-medium text-slate-500">Welcome back, Ahmed! 👋</p>
          <h1 className="text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            Welcome to <br />
            <span className="text-amber-500">Online Tuition</span>
          </h1>
          <p className="mt-4 max-w-md text-slate-500">
            Your subject-focused learning platform with live classes, recorded lessons and
            expert tutors.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-amber-200 transition-colors hover:bg-amber-600">
              <Video className="h-4 w-4" /> Join Live Class
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-amber-300 px-5 py-3 text-sm font-semibold text-amber-600 transition-colors hover:bg-amber-50">
              <BookOpen className="h-4 w-4" /> Explore Library
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <LiveClassMockup />
        </div>
      </section>

      {/* Quick Access */}
      <section className="px-6 sm:px-10">
        <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-base font-bold text-slate-900">Quick Access</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            <QuickAccessItem icon={Video} title="Live Classes" subtitle="Join live sessions" />
            <QuickAccessItem icon={PlayCircle} title="Recorded Videos" subtitle="Watch anytime" />
            <QuickAccessItem icon={BookOpen} title="Subjects" subtitle="Browse all subjects" />
            <QuickAccessItem icon={Calendar} title="Calendar" subtitle="View your schedule" />
            <QuickAccessItem icon={BarChart2} title="My Progress" subtitle="Track your learning" />
          </div>
        </div>
      </section>

      {/* Continue Your Learning */}
      <section className="px-6 py-10 sm:px-10">
        <h2 className="mb-4 text-lg font-bold text-slate-900">Continue Your Learning</h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Live now */}
          <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex items-center gap-1 text-xs font-semibold text-amber-600">
                <Circle className="h-2 w-2 fill-amber-500 text-amber-500" /> LIVE NOW
              </span>
              <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">
                LIVE
              </span>
            </div>
            <p className="text-lg font-bold text-slate-900">Maths – Algebra</p>
            <p className="text-sm text-slate-500">Linear Equations</p>
            <div className="my-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-700">
                BA
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-slate-800">Mr. Bilal Ahmed</p>
                <p className="text-xs text-slate-400">Started 15 mins ago</p>
              </div>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 py-2.5 text-sm font-semibold text-white hover:bg-amber-600">
              <Video className="h-4 w-4" /> Join Now
            </button>
          </div>

          {/* Upcoming class */}
          <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <span className="mb-4 flex items-center gap-1 text-xs font-semibold text-amber-600">
              <Calendar className="h-3.5 w-3.5" /> UPCOMING CLASS
            </span>
            <p className="text-lg font-bold text-slate-900">Science – Physics</p>
            <p className="text-sm text-slate-500">Motion and Forces</p>
            <div className="my-4 flex items-center gap-2 text-sm text-slate-600">
              <Calendar className="h-4 w-4 text-amber-500" /> Today, 5:30 PM
            </div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-700">
                SM
              </div>
              <p className="text-sm font-semibold text-slate-800">Ms. Sana Malik</p>
            </div>
            <button className="w-full rounded-lg border border-amber-300 py-2.5 text-sm font-semibold text-amber-600 hover:bg-amber-50">
              View Schedule
            </button>
          </div>

          {/* Recently watched */}
          <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
            <span className="mb-4 flex items-center gap-1 text-xs font-semibold text-amber-600">
              <PlayCircle className="h-3.5 w-3.5" /> RECENTLY WATCHED
            </span>
            <div className="space-y-4">
              <RecentlyWatchedRow title="Quadratic Equations" subject="Maths" duration="42:18" />
              <RecentlyWatchedRow title="Force and Motion" subject="Physics" duration="36:05" />
              <RecentlyWatchedRow title="Chemical Reactions" subject="Science" duration="39:12" />
            </div>
            <button className="mt-4 text-sm font-semibold text-amber-600 hover:underline">
              View All History →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
