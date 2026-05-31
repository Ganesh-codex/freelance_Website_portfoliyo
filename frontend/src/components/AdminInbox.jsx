import React, { useState, useEffect } from 'react';
import { Lock, LogOut, Trash2, Search, Filter, MessageSquare, Phone, Mail, Calendar, Eye, X } from 'lucide-react';
import { API_BASE_URL } from '../config';

const AdminInbox = () => {
  const [passcode, setPasscode] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterService, setFilterService] = useState('All');
  
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeMessage, setActiveMessage] = useState(null); // Selected message for full modal view

  const savedPasscode = sessionStorage.getItem('admin_token');

  useEffect(() => {
    if (savedPasscode) {
      fetchMessages(savedPasscode);
    }
  }, [savedPasscode]);

  const fetchMessages = async (code) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        headers: {
          'x-admin-passcode': code
        }
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setMessages(data);
        setIsAuthorized(true);
        sessionStorage.setItem('admin_token', code);
      } else {
        setAuthError(data.error || 'Invalid passcode.');
        sessionStorage.removeItem('admin_token');
      }
    } catch (err) {
      setAuthError('Connection failed. Verify your server is active.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!passcode) {
      setAuthError('Please enter the passcode.');
      return;
    }
    setAuthError('');
    fetchMessages(passcode);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_token');
    setIsAuthorized(false);
    setPasscode('');
    setMessages([]);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    
    const activeCode = sessionStorage.getItem('admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/api/contact/${id}`, {
        method: 'DELETE',
        headers: {
          'x-admin-passcode': activeCode
        }
      });

      if (response.ok) {
        setMessages(prev => prev.filter(msg => msg._id !== id));
        if (activeMessage && activeMessage._id === id) {
          setActiveMessage(null);
        }
      } else {
        alert('Failed to delete query.');
      }
    } catch (err) {
      alert('Delete operation failed.');
    }
  };

  // Search & Filter computation
  const filteredMessages = messages.filter(msg => {
    const matchesSearch = 
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterService === 'All' || msg.service === filterService;
    
    return matchesSearch && matchesFilter;
  });

  // Render Passcode Screen if unauthorized
  if (!isAuthorized) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6 mt-16 bg-slate-50 dark:bg-slate-950 transition-all duration-300">
        <div className="w-full max-w-md rounded-[35px] border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xl p-8 sm:p-10 shadow-2xl text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 via-orange-400 to-amber-300 flex items-center justify-center text-white mx-auto shadow-lg shadow-red-500/20 mb-6 animate-float">
            <Lock size={26} />
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Admin Portal
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
            Enter secure passcode to view client inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-red-400 text-center font-bold tracking-widest text-lg"
              />
            </div>

            {authError && (
              <p className="text-xs font-semibold text-rose-500">
                ⚠️ {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold hover:scale-[1.02] shadow-xl disabled:opacity-50 disabled:scale-100 transition-all duration-300"
            >
              {loading ? 'Authorizing...' : 'Unlock Portal'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 px-6 sm:px-10 lg:px-16 mt-[68px] bg-slate-50 dark:bg-slate-950 transition-all duration-300 text-left">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Dashboard Header Banner */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/15 text-red-500 text-xs font-semibold">
              🔒 Admin Dashboard
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mt-3">
              Inbound Inquiries
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Currently reviewing {filteredMessages.length} of {messages.length} total messages received.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-500 font-bold hover:bg-rose-500 hover:text-white shadow-md active:scale-95 transition-all duration-300 text-sm"
          >
            <LogOut size={16} />
            Logout Securely
          </button>
        </div>

        {/* Search, Filter, Actions Toolbar */}
        <div className="grid md:grid-cols-3 gap-5">
          <div className="relative md:col-span-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600" size={18} />
            <input
              type="text"
              placeholder="Search by client name, email, or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-5 py-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-medium transition-all font-medium text-sm"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600" size={18} />
            <select
              value={filterService}
              onChange={(e) => setFilterService(e.target.value)}
              className="w-full pl-12 pr-5 py-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-medium transition-all font-semibold text-sm cursor-pointer"
            >
              <option value="All">All Services</option>
              <option value="Web Development">Web Development</option>
              <option value="React Development">React Development</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="E-commerce Website">E-commerce Website</option>
            </select>
          </div>
        </div>

        {/* Submissions Cards Grid */}
        {filteredMessages.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/40 dark:bg-white/5 py-20 text-center">
            <MessageSquare size={44} className="text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">No Messages Found</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Either your database has no queries, or no records match your search filters.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMessages.map((msg) => (
              <div
                key={msg._id}
                className="group relative flex flex-col justify-between rounded-[30px] border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Card Header (Service & Date) */}
                  <div className="flex justify-between items-start gap-4">
                    <span className="px-3.5 py-1 rounded-full bg-brand-medium/10 dark:bg-brand-light/15 text-brand-medium dark:text-brand-light text-xs font-bold">
                      {msg.service}
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                      <Calendar size={12} />
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {msg.name}
                  </h3>

                  {/* Contacts */}
                  <div className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <a href={`mailto:${msg.email}`} className="flex items-center gap-2 hover:text-brand-medium dark:hover:text-brand-light transition-all break-all">
                      <Mail size={13} className="shrink-0" />
                      {msg.email}
                    </a>
                    <a href={`tel:${msg.phone}`} className="flex items-center gap-2 hover:text-brand-medium dark:hover:text-brand-light transition-all">
                      <Phone size={13} className="shrink-0" />
                      {msg.phone}
                    </a>
                  </div>

                  {/* Snippet message body */}
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-3 bg-slate-50/50 dark:bg-slate-950/20 p-4 rounded-xl border border-slate-200/50 dark:border-slate-900/60 font-medium">
                    "{msg.message}"
                  </p>
                </div>

                {/* Card Action footer */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/60 pt-4">
                  <button
                    onClick={() => setActiveMessage(msg)}
                    className="flex items-center gap-1.5 text-xs font-bold text-brand-medium dark:text-brand-light hover:underline"
                  >
                    <Eye size={14} />
                    View Full Details
                  </button>

                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-all"
                    title="Delete query"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Modal View for Card Details */}
      {activeMessage && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-6 z-50 animate-fadeIn">
          <div className="w-full max-w-2xl rounded-[35px] border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-2xl relative text-left">
            <button
              onClick={() => setActiveMessage(null)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            >
              <X size={18} />
            </button>

            {/* Modal Heading */}
            <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
              <span className="px-3.5 py-1.5 rounded-full bg-brand-medium/10 dark:bg-brand-light/15 text-brand-medium dark:text-brand-light text-xs font-bold">
                {activeMessage.service}
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-4">
                {activeMessage.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Submitted on {new Date(activeMessage.createdAt).toLocaleString()}
              </p>
            </div>

            {/* Client Contacts */}
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email</span>
                <a href={`mailto:${activeMessage.email}`} className="block text-slate-800 dark:text-white font-semibold mt-1 break-all hover:text-brand-medium">
                  {activeMessage.email}
                </a>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Phone</span>
                <a href={`tel:${activeMessage.phone}`} className="block text-slate-800 dark:text-white font-semibold mt-1 hover:text-brand-medium">
                  {activeMessage.phone}
                </a>
              </div>
            </div>

            {/* Message Body */}
            <div className="mt-6">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Message Description</span>
              <div className="mt-2 p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 text-slate-700 dark:text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                {activeMessage.message}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-8 flex justify-end gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
              <button
                onClick={() => handleDelete(activeMessage._id)}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-rose-500 text-white font-bold hover:scale-[1.02] shadow-lg shadow-rose-500/20 text-sm"
              >
                <Trash2 size={16} />
                Delete Message
              </button>
              <button
                onClick={() => setActiveMessage(null)}
                className="px-5 py-3 rounded-2xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-white/5 text-sm"
              >
                Close View
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminInbox;
