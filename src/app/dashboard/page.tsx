"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Hexagon, LayoutDashboard, CheckSquare, MessageSquare, 
  Users, Settings, Bell, Search, Plus, MoreHorizontal,
  ChevronDown
} from "lucide-react";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const projects = [
    { title: "Website Redesign", status: "In Progress", progress: 75, members: 4, duetoday: 2 },
    { title: "Mobile App V2", status: "Planning", progress: 10, members: 6, duetoday: 0 },
    { title: "Q3 Marketing Campaign", status: "At Risk", progress: 45, members: 3, duetoday: 5 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-slate-300 hidden md:flex flex-col h-screen sticky top-0 border-r border-slate-900">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 group mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-600 to-primary-400 flex items-center justify-center text-white shadow-lg">
              <Hexagon className="fill-current w-5 h-5" />
            </div>
            <span className="font-heading font-bold text-xl text-white">NexFlow</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <button 
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "overview" ? "bg-primary-600/10 text-primary-400 font-medium" : "hover:bg-slate-900"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Overview
          </button>
          <button 
            onClick={() => setActiveTab("tasks")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "tasks" ? "bg-primary-600/10 text-primary-400 font-medium" : "hover:bg-slate-900"
            }`}
          >
            <CheckSquare className="w-5 h-5" />
            My Tasks
            <span className="ml-auto bg-primary-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">3</span>
          </button>
          <button 
            onClick={() => setActiveTab("messages")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "messages" ? "bg-primary-600/10 text-primary-400 font-medium" : "hover:bg-slate-900"
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            Messages
          </button>
          <button 
            onClick={() => setActiveTab("team")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "team" ? "bg-primary-600/10 text-primary-400 font-medium" : "hover:bg-slate-900"
            }`}
          >
            <Users className="w-5 h-5" />
            Team Directory
          </button>
        </nav>

        <div className="p-4 border-t border-slate-900">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-900 transition-all">
            <Settings className="w-5 h-5" />
            Settings
          </button>
          
          <div className="mt-4 flex items-center gap-3 px-4 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.pravatar.cc/100?img=33" alt="User" className="w-9 h-9 rounded-full border border-slate-700" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Alex Morgan</p>
              <p className="text-xs text-slate-500 truncate">Free Plan</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center flex-1 max-w-md bg-slate-100 rounded-full px-4 py-2">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search projects, tasks, or teammates..." 
              className="bg-transparent border-none focus:ring-0 text-sm flex-1 outline-none text-slate-700 placeholder:text-slate-400"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
            </button>
            <button className="hidden md:flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
              <Plus className="w-4 h-4" />
              New Project
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-end justify-between mb-8">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Good morning, Alex!</h1>
                <p className="text-slate-500 mt-1">Here&apos;s what&apos;s happening with your projects today.</p>
              </div>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-sm font-medium text-slate-500 mb-1">Tasks Due Today</p>
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-extrabold text-slate-900">7</span>
                  <span className="text-sm font-medium text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full mb-1">+2 from yesterday</span>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-sm font-medium text-slate-500 mb-1">Active Projects</p>
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-extrabold text-slate-900">12</span>
                  <span className="text-sm font-medium text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full mb-1">On track</span>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-sm font-medium text-slate-500 mb-1">Team Members</p>
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-extrabold text-slate-900">24</span>
                  <div className="flex -space-x-2 ml-4">
                    {[1,2,3,4].map(i => (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="" className="w-8 h-8 rounded-full border-2 border-white" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Active Projects List */}
            <h2 className="text-lg font-bold text-slate-900 mb-4">Active Projects</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-sm text-slate-500">
                      <th className="p-4 font-medium">Project Name</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Progress</th>
                      <th className="p-4 font-medium">Due Today</th>
                      <th className="p-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project, idx) => (
                      <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="p-4">
                          <p className="font-semibold text-slate-900">{project.title}</p>
                          <p className="text-xs text-slate-500">{project.members} members</p>
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                            ${project.status === "In Progress" ? "bg-blue-100 text-blue-800" : 
                              project.status === "Planning" ? "bg-slate-100 text-slate-800" : 
                              "bg-rose-100 text-rose-800"}`}
                          >
                            {project.status}
                          </span>
                        </td>
                        <td className="p-4 w-1/3">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${project.status === "At Risk" ? "bg-rose-500" : "bg-primary-500"}`}
                                style={{ width: `${project.progress}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-slate-600 w-12">{project.progress}%</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-sm font-medium text-slate-700">{project.duetoday} tasks</span>
                        </td>
                        <td className="p-4 text-right">
                          <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-lg hover:bg-slate-100">
                            <MoreHorizontal className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </motion.div>
        </div>
      </main>
    </div>
  );
}
