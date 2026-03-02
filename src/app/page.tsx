"use client";

import { useState, useEffect } from "react";

// ─── Embedded Deadline Data ───
const deadlines = [
  // HU 202
  ...[
    { date: "2026-01-23T23:59:00", type: "discussion_post", title: "Week 1 Discussion Post + Perusall Warm-Up" },
    { date: "2026-01-26T10:10:00", type: "quiz", title: "Reading Quiz #1 (Marx/Davis)" },
    { date: "2026-01-28T23:59:00", type: "discussion_post", title: "Week 2 Discussion Post" },
    { date: "2026-02-02T10:10:00", type: "quiz_annotation", title: "Reading Quiz #2 + Perusall (Nietzsche)" },
    { date: "2026-02-04T23:59:00", type: "discussion_post", title: "Week 3 Discussion Post" },
    { date: "2026-02-09T10:10:00", type: "quiz_annotation", title: "Reading Quiz #3 + Perusall (Sartre/de Beauvoir)" },
    { date: "2026-02-11T23:59:00", type: "discussion_post", title: "Week 4 Discussion Post" },
    { date: "2026-02-16T10:10:00", type: "annotation", title: "Perusall Annotation (Murdoch)" },
    { date: "2026-02-18T10:10:00", type: "exam", title: "IN-CLASS EXAM (Weeks 1-4)", priority: "HIGH" },
    { date: "2026-02-20T23:59:00", type: "discussion_post", title: "Week 5 Discussion Post" },
    { date: "2026-02-23T10:10:00", type: "quiz", title: "Reading Quiz #4 (Nussbaum)" },
    { date: "2026-02-25T23:59:00", type: "discussion_post", title: "Week 6 Discussion Post" },
    { date: "2026-03-02T10:10:00", type: "quiz_annotation", title: "Reading Quiz #5 + Perusall (Rankine)" },
    { date: "2026-03-06T23:59:00", type: "discussion_post", title: "Week 7 Discussion Post" },
    { date: "2026-03-16T10:10:00", type: "annotation", title: "Perusall Annotation (Leopold)" },
    { date: "2026-03-18T23:59:00", type: "discussion_post", title: "Week 8 Discussion Post" },
    { date: "2026-03-23T10:10:00", type: "exam", title: "FINAL EXAM", priority: "CRITICAL" },
    { date: "2026-03-27T00:00:00", type: "event", title: "Capstone Kickoff", priority: "HIGH" },
    { date: "2026-04-24T23:59:00", type: "capstone", title: "CAPSTONE SUBMISSION", priority: "CRITICAL" },
    { date: "2026-04-27T00:00:00", type: "capstone", title: "Capstone Defenses (Week 14)", priority: "HIGH" },
    { date: "2026-05-04T00:00:00", type: "capstone", title: "Capstone Defenses (Week 15)", priority: "HIGH" },
  ].map((d) => ({ ...d, course: "HU 202" })),

  // CS 131
  ...[
    { date: "2026-02-16T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-02-23T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-02-24T23:59:00", type: "administrative", title: "Last Day to Drop Without W", priority: "HIGH" },
    { date: "2026-02-26T18:30:00", type: "exam", title: "Midterm 1", priority: "CRITICAL" },
    { date: "2026-03-02T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-03-09T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-03-23T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-03-30T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-04-02T18:30:00", type: "exam", title: "Midterm 2", priority: "CRITICAL" },
    { date: "2026-04-03T23:59:00", type: "administrative", title: "Last Day to Drop With W", priority: "HIGH" },
    { date: "2026-04-06T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-04-13T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-04-20T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-04-27T23:59:00", type: "homework", title: "Problem Set" },
    { date: "2026-05-04T23:59:00", type: "homework", title: "Problem Set (last)" },
    { date: "2026-05-07T12:00:00", type: "exam", title: "Final Exam", priority: "CRITICAL" },
  ].map((d) => ({ ...d, course: "CS 131" })),

  // CS 111
  ...[
    { date: "2026-02-01T23:59:00", type: "homework", title: "Problem Set 0" },
    { date: "2026-02-05T23:59:00", type: "homework", title: "PS 1 Part I" },
    { date: "2026-02-08T23:59:00", type: "homework", title: "PS 1 Part II" },
    { date: "2026-02-12T23:59:00", type: "homework", title: "PS 2 Part I" },
    { date: "2026-02-15T23:59:00", type: "homework", title: "PS 2 Part II" },
    { date: "2026-02-19T23:59:00", type: "homework", title: "PS 3 Part I" },
    { date: "2026-02-22T23:59:00", type: "homework", title: "PS 3 Part II" },
    { date: "2026-02-26T23:59:00", type: "homework", title: "PS 4 Part I" },
    { date: "2026-03-01T23:59:00", type: "homework", title: "PS 4 Part II" },
    { date: "2026-03-04T18:30:00", type: "exam", title: "Midterm 1", priority: "CRITICAL" },
    { date: "2026-03-19T23:59:00", type: "homework", title: "PS 5 Part I" },
    { date: "2026-03-22T23:59:00", type: "homework", title: "PS 5 Part II" },
    { date: "2026-04-15T18:30:00", type: "exam", title: "Midterm 2", priority: "CRITICAL" },
  ].map((d) => ({ ...d, course: "CS 111" })),

  // NS 202
  ...[
    { date: "2026-02-09T23:59:00", type: "homework", title: "Team Contracts + Annotated Bibliography", priority: "HIGH" },
    { date: "2026-02-16T23:59:00", type: "homework", title: "Team Population Project", priority: "HIGH" },
    { date: "2026-02-17T23:59:00", type: "lab", title: "Outbreak Lab Report" },
    { date: "2026-03-02T23:59:00", type: "lab", title: "GMO/Glyphosate Analysis + Storyboard", priority: "HIGH" },
    { date: "2026-03-16T23:59:00", type: "homework", title: "Revised Contracts + Draft Project" },
    { date: "2026-03-20T23:59:00", type: "lab", title: "Ecological Footprint Lab" },
    { date: "2026-03-25T10:10:00", type: "exam", title: "Final Exam", priority: "CRITICAL" },
    { date: "2026-03-27T23:59:00", type: "homework", title: "Team Project (FINAL)", priority: "CRITICAL" },
    { date: "2026-03-27T00:00:00", type: "event", title: "Capstone Kickoff (MANDATORY)", priority: "CRITICAL" },
    { date: "2026-04-24T23:59:00", type: "capstone", title: "Capstone Turn-In", priority: "CRITICAL" },
  ].map((d) => ({ ...d, course: "NS 202" })),
];

// ─── Helpers ───
function getUrgency(dateStr: string): "overdue" | "today" | "week" | "later" {
  const now = new Date();
  const due = new Date(dateStr);
  const diff = due.getTime() - now.getTime();
  const days = diff / (1000 * 60 * 60 * 24);
  if (days < 0) return "overdue";
  if (days < 1) return "today";
  if (days < 7) return "week";
  return "later";
}

function urgencyColor(u: string) {
  if (u === "overdue") return "bg-red-500/20 border-red-500 text-red-400";
  if (u === "today") return "bg-red-500/20 border-red-500 text-red-300";
  if (u === "week") return "bg-yellow-500/20 border-yellow-500 text-yellow-300";
  return "bg-emerald-500/10 border-emerald-500/40 text-emerald-300";
}

function urgencyDot(u: string) {
  if (u === "overdue" || u === "today") return "bg-red-500";
  if (u === "week") return "bg-yellow-500";
  return "bg-emerald-500";
}

function countdown(dateStr: string) {
  const diff = new Date(dateStr).getTime() - Date.now();
  if (diff < 0) return "OVERDUE";
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  if (d > 0) return `${d}d ${h}h`;
  const m = Math.floor((diff % 3600000) / 60000);
  return `${h}h ${m}m`;
}

const courseColors: Record<string, string> = {
  "HU 202": "bg-purple-500",
  "CS 131": "bg-blue-500",
  "CS 111": "bg-cyan-500",
  "NS 202": "bg-green-500",
};

// ─── Components ───
function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-gray-800 bg-gray-900/80 backdrop-blur p-5 ${className}`}>
      {children}
    </div>
  );
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${color}`}>
      {label}
    </span>
  );
}

function StatusBadge({ status }: { status: "Live" | "Dev" | "Blocked" }) {
  const c = status === "Live" ? "bg-emerald-500/20 text-emerald-400" : status === "Dev" ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400";
  return <Badge label={status} color={c} />;
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2 decoration-blue-400/40 hover:decoration-blue-300">
      {children} ↗
    </a>
  );
}

// ─── Main Page ───
export default function Dashboard() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(i);
  }, []);

  const upcoming = deadlines
    .filter((d) => new Date(d.date).getTime() > now - 86400000)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 20);

  const [filter, setFilter] = useState<string>("all");
  const filtered = filter === "all" ? upcoming : upcoming.filter((d) => d.course === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-lg font-bold">M</div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Mission Control</h1>
            <p className="text-sm text-gray-500">Michael Zhang&apos;s CEO Dashboard</p>
          </div>
        </div>
      </header>

      {/* ─── Business Overview ─── */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">🏢 Business Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { name: "UnAI", url: "https://unai-nho8.vercel.app", status: "Live" as const, desc: "AI-powered platform" },
            { name: "Polymarket Tax Engine", url: "https://polymarket-tax-engine.vercel.app", status: "Live" as const, desc: "Tax calculation for Polymarket" },
            { name: "AI Money Moves", url: "#", status: "Dev" as const, desc: "Daily AI business playbooks" },
          ].map((p) => (
            <Card key={p.name}>
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-white">{p.name}</h3>
                <StatusBadge status={p.status} />
              </div>
              <p className="text-sm text-gray-400 mb-4">{p.desc}</p>
              {p.url !== "#" && <ExternalLink href={p.url}>Visit</ExternalLink>}
            </Card>
          ))}
        </div>
      </section>

      {/* ─── Runwin Lead Gen ─── */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">📊 Runwin Lead Gen Status</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <p className="text-3xl font-bold text-white">—</p>
            <p className="text-sm text-gray-500 mt-1">Leads Generated</p>
          </Card>
          <Card>
            <p className="text-3xl font-bold text-white">—</p>
            <p className="text-sm text-gray-500 mt-1">Emails Sent</p>
          </Card>
          <Card>
            <p className="text-3xl font-bold text-white">—</p>
            <p className="text-sm text-gray-500 mt-1">Response Rate</p>
          </Card>
        </div>
        <div className="mt-4 flex gap-4 text-sm">
          <ExternalLink href="https://docs.google.com/spreadsheets/d/1t0jtglrnXvhkWywfSbfwIptHxmAndZw4pusypPb9deI/">Google Sheet</ExternalLink>
          <ExternalLink href="https://anjunzhang.app.n8n.cloud">n8n Workflows</ExternalLink>
        </div>
      </section>

      {/* ─── School Deadlines ─── */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">📚 School Deadlines</h2>
        <div className="flex gap-2 mb-4 flex-wrap">
          {["all", "HU 202", "CS 131", "CS 111", "NS 202"].map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${filter === c ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"}`}
            >
              {c === "all" ? "All" : c}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {filtered.map((d, i) => {
            const u = getUrgency(d.date);
            return (
              <div key={i} className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-all ${urgencyColor(u)}`}>
                <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${urgencyDot(u)}`} />
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${courseColors[d.course]} text-white`}>{d.course}</span>
                <span className="flex-1 text-sm font-medium">{d.title}</span>
                <span className="text-xs text-gray-400 hidden sm:block">{new Date(d.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
                <span className="text-xs font-mono font-bold shrink-0">{countdown(d.date)}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── Alien Status ─── */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">🤖 Alien (AI Assistant)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Active Cron Jobs</h3>
            <div className="space-y-2 text-sm">
              {[
                { name: "Daily Morning Brief", schedule: "6:15 AM EST daily" },
                { name: "Heartbeat Check", schedule: "Every ~30 min" },
              ].map((j) => (
                <div key={j.name} className="flex justify-between items-center py-1.5 border-b border-gray-800 last:border-0">
                  <span className="text-gray-300">{j.name}</span>
                  <span className="text-xs text-gray-500 font-mono">{j.schedule}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Quick Actions</h3>
            <a
              href="https://t.me/Anjunzhang"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors"
            >
              💬 Send Task to Alien
            </a>
            <p className="text-xs text-gray-500 mt-3">Opens Telegram chat with @Anjunzhang</p>
          </Card>
        </div>
      </section>

      {/* ─── Quick Links ─── */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">🔗 Quick Links</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { name: "n8n", url: "https://anjunzhang.app.n8n.cloud", icon: "⚡" },
            { name: "Vercel", url: "https://vercel.com", icon: "▲" },
            { name: "GitHub", url: "https://github.com/titancoder666", icon: "🐙" },
            { name: "Google Sheets", url: "https://docs.google.com/spreadsheets/d/1t0jtglrnXvhkWywfSbfwIptHxmAndZw4pusypPb9deI/", icon: "📊" },
            { name: "UnAI", url: "https://unai-nho8.vercel.app", icon: "🧠" },
            { name: "Tax Engine", url: "https://polymarket-tax-engine.vercel.app", icon: "💰" },
            { name: "Telegram", url: "https://t.me/Anjunzhang", icon: "💬" },
            { name: "AI Money Moves", url: "https://aimoneymoves1.netlify.app", icon: "🚀" },
          ].map((l) => (
            <a
              key={l.name}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 rounded-xl border border-gray-800 bg-gray-900/60 hover:bg-gray-800/80 px-4 py-3 transition-all hover:border-gray-600"
            >
              <span className="text-lg">{l.icon}</span>
              <span className="text-sm font-medium text-gray-300">{l.name}</span>
            </a>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-gray-600 py-6">
        Mission Control v1 · Built by Alien 🤖
      </footer>
    </div>
  );
}
