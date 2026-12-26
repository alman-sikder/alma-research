"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Trash2,
} from "lucide-react";
import type { SiteContent } from "@/types/content";
import { AlmaLogo } from "./AlmaLogo";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialEmail?: string;
  initialContent: SiteContent;
}

type TabKey =
  | "announcements"
  | "projects"
  | "publications"
  | "network"
  | "methodologies";

interface DeployStatus {
  state: string;
  label: string;
  url: string;
}

export function AdminDashboard({
  initialAuthenticated,
  initialEmail = "",
  initialContent,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [content, setContent] = useState<SiteContent>(initialContent);
  const [activeTab, setActiveTab] = useState<TabKey>("announcements");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [deployStatus, setDeployStatus] = useState<DeployStatus | null>(null);
  const [selectedMethodIdx, setSelectedMethodIdx] = useState(0);

  const fetchDeployStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/status", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as DeployStatus;
        setDeployStatus(data);
      }
    } catch {
      // ignore polling error
    }
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    fetchDeployStatus();
    const interval = setInterval(() => {
      fetchDeployStatus();
    }, 8000);
    return () => clearInterval(interval);
  }, [authenticated, fetchDeployStatus]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials");
      } else {
        setAuthenticated(true);
        setPassword("");
      }
    } catch {
      setLoginError("Network error while logging in.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
  };

  const handleSavePublish = async () => {
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch("/api/admin/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (!res.ok) {
        setSaveMessage({
          type: "err",
          text: data.error || "Failed to publish changes.",
        });
      } else {
        setSaveMessage({
          type: "ok",
          text: data.message || "Committed to GitHub! Vercel deploy triggered.",
        });
        setTimeout(fetchDeployStatus, 2500);
      }
    } catch {
      setSaveMessage({
        type: "err",
        text: "Network error while saving.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-cream editorial-grid flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-cream border border-charcoal/15 rounded-2xl p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <AlmaLogo size={40} />
            <div>
              <h1 className="font-serif text-2xl font-bold text-charcoal">
                ALMA Admin
              </h1>
              <p className="text-xs font-mono text-charcoal-light">
                Git-Backed Content &amp; Deploy Console
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-charcoal-light mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream-dark/50 border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-sage"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-charcoal-light mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream-dark/50 border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-sage"
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full inline-flex items-center justify-center gap-2 bg-sage hover:bg-sage-light text-cream font-semibold py-3 rounded-xl transition-colors"
            >
              {loginLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4 text-gold-light" />
              )}
              Sign In to Admin
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-charcoal/10 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-sage hover:underline"
            >
              ← Return to ALMA Research
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { key: TabKey; label: string }[] = [
    { key: "announcements", label: "Announcements & Hero" },
    { key: "projects", label: "Student Success Wall" },
    { key: "publications", label: "Publications & Creds" },
    { key: "network", label: "Specialist Network" },
    { key: "methodologies", label: "Research Types & Timelines" },
  ];

  const activeMethod = content.methodologies[selectedMethodIdx];

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 bg-charcoal text-cream border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlmaLogo size={34} />
            <div>
              <span className="font-serif font-bold text-lg">ALMA Admin</span>
              {deployStatus && (
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-gold-light">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      deployStatus.state === "READY"
                        ? "bg-emerald-400"
                        : "bg-gold animate-pulse"
                    }`}
                  />
                  <span>{deployStatus.label}</span>
                  <button
                    type="button"
                    onClick={fetchDeployStatus}
                    className="p-0.5 hover:text-white"
                    title="Refresh Vercel status"
                  >
                    <RefreshCw className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-white/15 hover:bg-white/10"
            >
              View Site <ExternalLink className="w-3 h-3" />
            </Link>
            <button
              type="button"
              onClick={handleSavePublish}
              disabled={saving}
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs sm:text-sm px-4 py-2 rounded-lg transition-colors disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              Save &amp; Publish
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-lg border border-white/15 hover:bg-white/10 text-cream/80"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {saveMessage && (
          <div
            className={`p-4 rounded-xl border flex items-center gap-2.5 text-sm ${
              saveMessage.type === "ok"
                ? "bg-sage-muted border-sage/30 text-sage"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{saveMessage.text}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-charcoal/10 pb-3">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                activeTab === tab.key
                  ? "bg-sage text-cream"
                  : "bg-cream-dark/60 text-charcoal-light hover:text-charcoal"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: Announcements & Hero */}
        {activeTab === "announcements" && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-cream-dark/40 border border-charcoal/15 rounded-2xl p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-charcoal">
                Top Announcement Bar
              </h2>
              <label className="flex items-center gap-2.5 text-sm font-medium text-charcoal cursor-pointer">
                <input
                  type="checkbox"
                  checked={content.announcement.active}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      announcement: {
                        ...content.announcement,
                        active: e.target.checked,
                      },
                    })
                  }
                  className="w-4 h-4 accent-sage"
                />
                Show Announcement Banner
              </label>
              <div>
                <label className="block text-xs font-mono text-charcoal-light mb-1">
                  Banner Text
                </label>
                <textarea
                  rows={3}
                  value={content.announcement.text}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      announcement: {
                        ...content.announcement,
                        text: e.target.value,
                      },
                    })
                  }
                  className="w-full p-3 rounded-xl bg-cream border border-charcoal/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-charcoal-light mb-1">
                  CTA Label
                </label>
                <input
                  type="text"
                  value={content.announcement.ctaLabel}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      announcement: {
                        ...content.announcement,
                        ctaLabel: e.target.value,
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-xl bg-cream border border-charcoal/15 text-sm"
                />
              </div>
            </div>

            <div className="bg-cream-dark/40 border border-charcoal/15 rounded-2xl p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-charcoal">
                Hero &amp; Mentor Philosophy
              </h2>
              <div>
                <label className="block text-xs font-mono text-charcoal-light mb-1">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={content.mentor.heroHeadline}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      mentor: {
                        ...content.mentor,
                        heroHeadline: e.target.value,
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-xl bg-cream border border-charcoal/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-charcoal-light mb-1">
                  Hero Subheadline
                </label>
                <textarea
                  rows={3}
                  value={content.mentor.heroSubheadline}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      mentor: {
                        ...content.mentor,
                        heroSubheadline: e.target.value,
                      },
                    })
                  }
                  className="w-full p-3 rounded-xl bg-cream border border-charcoal/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-charcoal-light mb-1">
                  Interdisciplinary Philosophy
                </label>
                <textarea
                  rows={3}
                  value={content.mentor.philosophy}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      mentor: {
                        ...content.mentor,
                        philosophy: e.target.value,
                      },
                    })
                  }
                  className="w-full p-3 rounded-xl bg-cream border border-charcoal/15 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Student Success Wall */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-charcoal">
                Student Projects &amp; Success Wall
              </h2>
              <button
                type="button"
                onClick={() =>
                  setContent({
                    ...content,
                    studentProjects: [
                      ...content.studentProjects,
                      {
                        id: `proj-${Date.now()}`,
                        title: "New Student Project",
                        category: "STEM Research",
                        outcomeBadge: "Published / Finalist",
                        isSampleCase: false,
                        budget: "৳4,000 ($38)",
                        duration: "8 Weeks",
                        summary: "Describe the prototype or study outcome here.",
                        tools: ["Python", "ESP32"],
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 bg-sage text-cream text-xs font-semibold px-3.5 py-2 rounded-xl"
              >
                <Plus className="w-4 h-4" /> Add Project Card
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {content.studentProjects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="bg-cream-dark/40 border border-charcoal/15 rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-sage font-semibold">
                      Project #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setContent({
                          ...content,
                          studentProjects: content.studentProjects.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-red-600 hover:text-red-800 p-1"
                      title="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => {
                      const next = [...content.studentProjects];
                      next[idx] = { ...proj, title: e.target.value };
                      setContent({ ...content, studentProjects: next });
                    }}
                    placeholder="Project Title"
                    className="w-full p-2 rounded-lg bg-cream border border-charcoal/15 text-sm font-semibold"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={proj.category}
                      onChange={(e) => {
                        const next = [...content.studentProjects];
                        next[idx] = { ...proj, category: e.target.value };
                        setContent({ ...content, studentProjects: next });
                      }}
                      placeholder="Category"
                      className="p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                    />
                    <input
                      type="text"
                      value={proj.outcomeBadge}
                      onChange={(e) => {
                        const next = [...content.studentProjects];
                        next[idx] = { ...proj, outcomeBadge: e.target.value };
                        setContent({ ...content, studentProjects: next });
                      }}
                      placeholder="Outcome Badge"
                      className="p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs font-mono text-charcoal-light">
                    <input
                      type="checkbox"
                      checked={proj.isSampleCase}
                      onChange={(e) => {
                        const next = [...content.studentProjects];
                        next[idx] = {
                          ...proj,
                          isSampleCase: e.target.checked,
                        };
                        setContent({ ...content, studentProjects: next });
                      }}
                      className="accent-sage"
                    />
                    Mark as Editable Sample Case
                  </label>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={proj.budget}
                      onChange={(e) => {
                        const next = [...content.studentProjects];
                        next[idx] = { ...proj, budget: e.target.value };
                        setContent({ ...content, studentProjects: next });
                      }}
                      placeholder="Budget"
                      className="p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                    />
                    <input
                      type="text"
                      value={proj.duration}
                      onChange={(e) => {
                        const next = [...content.studentProjects];
                        next[idx] = { ...proj, duration: e.target.value };
                        setContent({ ...content, studentProjects: next });
                      }}
                      placeholder="Duration"
                      className="p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={proj.summary}
                    onChange={(e) => {
                      const next = [...content.studentProjects];
                      next[idx] = { ...proj, summary: e.target.value };
                      setContent({ ...content, studentProjects: next });
                    }}
                    className="w-full p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                  />

                  <input
                    type="text"
                    value={proj.tools.join(", ")}
                    onChange={(e) => {
                      const next = [...content.studentProjects];
                      next[idx] = {
                        ...proj,
                        tools: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setContent({ ...content, studentProjects: next });
                    }}
                    placeholder="Tools (comma-separated)"
                    className="w-full p-2 rounded-lg bg-cream border border-charcoal/15 text-xs font-mono"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Publications & Credentials */}
        {activeTab === "publications" && (
          <div className="space-y-8">
            <div className="bg-cream-dark/40 border border-charcoal/15 rounded-2xl p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-charcoal">
                Mentor Credentials Strip
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {content.mentor.credentials.map((cred, idx) => (
                  <div
                    key={idx}
                    className="bg-cream p-3 rounded-xl border border-charcoal/10 space-y-2"
                  >
                    <input
                      type="text"
                      value={cred.label}
                      onChange={(e) => {
                        const next = [...content.mentor.credentials];
                        next[idx] = { ...cred, label: e.target.value };
                        setContent({
                          ...content,
                          mentor: { ...content.mentor, credentials: next },
                        });
                      }}
                      className="w-full p-1.5 rounded bg-cream-dark/40 border border-charcoal/10 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={cred.detail}
                      onChange={(e) => {
                        const next = [...content.mentor.credentials];
                        next[idx] = { ...cred, detail: e.target.value };
                        setContent({
                          ...content,
                          mentor: { ...content.mentor, credentials: next },
                        });
                      }}
                      className="w-full p-1.5 rounded bg-cream-dark/40 border border-charcoal/10 text-xs font-mono"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-charcoal">
                  Mentor Publications
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      publications: [
                        ...content.publications,
                        {
                          id: `pub-${Date.now()}`,
                          title: "New Publication Title",
                          venue: "Journal / Conference",
                          year: "2026",
                          badge: "Peer-Reviewed",
                          methodology: "Quantitative Research",
                          summary: "Summary of research findings.",
                          impact: "Key impact.",
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 bg-sage text-cream text-xs font-semibold px-3.5 py-2 rounded-xl"
                >
                  <Plus className="w-4 h-4" /> Add Publication
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {content.publications.map((pub, idx) => (
                  <div
                    key={pub.id}
                    className="bg-cream-dark/40 border border-charcoal/15 rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-sage">
                        Publication #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setContent({
                            ...content,
                            publications: content.publications.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        className="text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={pub.title}
                      onChange={(e) => {
                        const next = [...content.publications];
                        next[idx] = { ...pub, title: e.target.value };
                        setContent({ ...content, publications: next });
                      }}
                      className="w-full p-2 rounded-lg bg-cream border border-charcoal/15 text-sm font-semibold"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={pub.venue}
                        onChange={(e) => {
                          const next = [...content.publications];
                          next[idx] = { ...pub, venue: e.target.value };
                          setContent({ ...content, publications: next });
                        }}
                        placeholder="Venue"
                        className="p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                      />
                      <input
                        type="text"
                        value={pub.badge}
                        onChange={(e) => {
                          const next = [...content.publications];
                          next[idx] = { ...pub, badge: e.target.value };
                          setContent({ ...content, publications: next });
                        }}
                        placeholder="Badge"
                        className="p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                      />
                      <input
                        type="text"
                        value={pub.year}
                        onChange={(e) => {
                          const next = [...content.publications];
                          next[idx] = { ...pub, year: e.target.value };
                          setContent({ ...content, publications: next });
                        }}
                        placeholder="Year"
                        className="p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={pub.summary}
                      onChange={(e) => {
                        const next = [...content.publications];
                        next[idx] = { ...pub, summary: e.target.value };
                        setContent({ ...content, publications: next });
                      }}
                      className="w-full p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                    />
                    <input
                      type="text"
                      value={pub.impact}
                      onChange={(e) => {
                        const next = [...content.publications];
                        next[idx] = { ...pub, impact: e.target.value };
                        setContent({ ...content, publications: next });
                      }}
                      placeholder="Impact"
                      className="w-full p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Specialist Network */}
        {activeTab === "network" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-charcoal">
                Interdisciplinary &amp; Specialist Network
              </h2>
              <button
                type="button"
                onClick={() =>
                  setContent({
                    ...content,
                    specialistNetwork: [
                      ...content.specialistNetwork,
                      {
                        id: `net-${Date.now()}`,
                        name: "New Domain",
                        type: "network",
                        topics: ["Topic 1", "Topic 2"],
                        description: "Peer specialist coverage.",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 bg-sage text-cream text-xs font-semibold px-3.5 py-2 rounded-xl"
              >
                <Plus className="w-4 h-4" /> Add Field
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.specialistNetwork.map((field, idx) => (
                <div
                  key={field.id}
                  className="bg-cream-dark/40 border border-charcoal/15 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <select
                      value={field.type}
                      onChange={(e) => {
                        const next = [...content.specialistNetwork];
                        next[idx] = {
                          ...field,
                          type: e.target.value as "core" | "network",
                        };
                        setContent({ ...content, specialistNetwork: next });
                      }}
                      className="text-xs font-mono bg-cream border border-charcoal/15 rounded px-2 py-1"
                    >
                      <option value="core">Core (Alman)</option>
                      <option value="network">Peer Specialist</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        setContent({
                          ...content,
                          specialistNetwork: content.specialistNetwork.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={field.name}
                    onChange={(e) => {
                      const next = [...content.specialistNetwork];
                      next[idx] = { ...field, name: e.target.value };
                      setContent({ ...content, specialistNetwork: next });
                    }}
                    className="w-full p-2 rounded-lg bg-cream border border-charcoal/15 text-sm font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={field.description}
                    onChange={(e) => {
                      const next = [...content.specialistNetwork];
                      next[idx] = { ...field, description: e.target.value };
                      setContent({ ...content, specialistNetwork: next });
                    }}
                    className="w-full p-2 rounded-lg bg-cream border border-charcoal/15 text-xs"
                  />
                  <input
                    type="text"
                    value={field.topics.join(", ")}
                    onChange={(e) => {
                      const next = [...content.specialistNetwork];
                      next[idx] = {
                        ...field,
                        topics: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setContent({ ...content, specialistNetwork: next });
                    }}
                    className="w-full p-2 rounded-lg bg-cream border border-charcoal/15 text-xs font-mono"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Research Types & Timelines */}
        {activeTab === "methodologies" && activeMethod && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {content.methodologies.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMethodIdx(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
                    idx === selectedMethodIdx
                      ? "bg-charcoal text-cream"
                      : "bg-cream-dark text-charcoal"
                  }`}
                >
                  {m.shortName}
                </button>
              ))}
            </div>

            <div className="bg-cream-dark/40 border border-charcoal/15 rounded-2xl p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-charcoal">
                {activeMethod.name}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-charcoal-light mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={activeMethod.tagline}
                    onChange={(e) => {
                      const next = [...content.methodologies];
                      next[selectedMethodIdx] = {
                        ...activeMethod,
                        tagline: e.target.value,
                      };
                      setContent({ ...content, methodologies: next });
                    }}
                    className="w-full p-2.5 rounded-xl bg-cream border border-charcoal/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-charcoal-light mb-1">
                    Best For
                  </label>
                  <input
                    type="text"
                    value={activeMethod.bestFor}
                    onChange={(e) => {
                      const next = [...content.methodologies];
                      next[selectedMethodIdx] = {
                        ...activeMethod,
                        bestFor: e.target.value,
                      };
                      setContent({ ...content, methodologies: next });
                    }}
                    className="w-full p-2.5 rounded-xl bg-cream border border-charcoal/15 text-sm"
                  />
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-4 pt-2">
                {(["4w", "8w", "12w"] as const).map((dur) => (
                  <div
                    key={dur}
                    className="bg-cream rounded-xl p-4 border border-charcoal/10 space-y-3"
                  >
                    <h3 className="font-mono text-xs uppercase font-bold text-sage">
                      {dur.toUpperCase()} Timeline
                    </h3>
                    {activeMethod.timelines[dur].map((m, mIdx) => (
                      <div key={mIdx} className="space-y-1 border-b border-charcoal/5 pb-2">
                        <input
                          type="text"
                          value={m.title}
                          onChange={(e) => {
                            const next = [...content.methodologies];
                            const nextTl = { ...activeMethod.timelines };
                            const nextList = [...nextTl[dur]];
                            nextList[mIdx] = { ...m, title: e.target.value };
                            nextTl[dur] = nextList;
                            next[selectedMethodIdx] = {
                              ...activeMethod,
                              timelines: nextTl,
                            };
                            setContent({ ...content, methodologies: next });
                          }}
                          className="w-full p-1.5 rounded bg-cream-dark/40 text-xs font-semibold"
                        />
                        <input
                          type="text"
                          value={m.deliverable}
                          onChange={(e) => {
                            const next = [...content.methodologies];
                            const nextTl = { ...activeMethod.timelines };
                            const nextList = [...nextTl[dur]];
                            nextList[mIdx] = {
                              ...m,
                              deliverable: e.target.value,
                            };
                            nextTl[dur] = nextList;
                            next[selectedMethodIdx] = {
                              ...activeMethod,
                              timelines: nextTl,
                            };
                            setContent({ ...content, methodologies: next });
                          }}
                          className="w-full p-1.5 rounded bg-cream-dark/40 text-[11px] font-mono"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
