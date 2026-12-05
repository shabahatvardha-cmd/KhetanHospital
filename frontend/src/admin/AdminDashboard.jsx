import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  CheckCircle2,
  TrendingUp,
  Search,
  ArrowLeft,
  Stethoscope,
  MessageCircle,
  RefreshCw,
  Inbox,
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export const AdminDashboard = ({ onBackToPublicSite }) => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [activeTab, setActiveTab] = useState('appointments');
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setApiError('');
    try {
      const [aptRes, inqRes] = await Promise.all([
        apiFetch('/api/appointments'),
        apiFetch('/api/inquiries'),
      ]);
      setAppointments(Array.isArray(aptRes?.data) ? aptRes.data : []);
      setInquiries(Array.isArray(inqRes?.data) ? inqRes.data : []);
    } catch (err) {
      setApiError(err.message || 'Could not reach backend API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateStatus = async (id, newStatus) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
    );
    try {
      await apiFetch(`/api/appointments/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      });
    } catch {
      loadData();
    }
  };

  const handleBack = () => {
    if (onBackToPublicSite) {
      onBackToPublicSite();
    } else {
      navigate('/');
    }
  };

  const filteredAppointments = appointments.filter((a) => {
    const matchesFilter = filterStatus === 'All' || a.status === filterStatus;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      (a.patientName || '').toLowerCase().includes(term) ||
      (a.treatment || '').toLowerCase().includes(term) ||
      (a.phone || '').includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  const filteredInquiries = inquiries.filter((inq) => {
    const term = searchTerm.toLowerCase();
    return (
      (inq.name || '').toLowerCase().includes(term) ||
      (inq.subject || '').toLowerCase().includes(term) ||
      (inq.phone || '').includes(searchTerm)
    );
  });

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      {/* Admin Top Navigation */}
      <header className="bg-[#08284d] text-white px-4 sm:px-6 py-4 flex items-center justify-between border-b border-sky-900 shadow-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-sky-200 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Site</span>
          </button>
          <div className="h-4 w-px bg-white/20 hidden sm:block" />
          <div>
            <h1 className="text-sm font-bold text-white flex items-center flex-wrap gap-2">
              <span>Khetan Multi Speciality Hospital</span>
              <span className="text-[10px] bg-sky-500/20 text-sky-200 px-2 py-0.5 rounded-full border border-sky-400/30">
                Staff &amp; Doctor Portal
              </span>
            </h1>
            <p className="text-[11px] text-slate-300">Gorakhpur Clinic Management Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <div className="text-right hidden sm:block">
            <span className="block font-bold text-slate-100">Dr. Vatsal Khetan</span>
            <span className="text-[10px] text-sky-300">Chief Surgeon</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-xs shadow-sm">
            VK
          </div>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        {apiError && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium flex items-center justify-between gap-2">
            <span>Backend API se connect nahi ho paya ({apiError}). Backend (`npm run dev:backend`) start karke Refresh dabayein.</span>
            <button type="button" onClick={loadData} className="px-3 py-1 rounded-lg bg-amber-600 text-white font-bold cursor-pointer shrink-0">
              Retry
            </button>
          </div>
        )}

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500">Total Consultations</span>
              <h3 className="text-2xl font-extrabold text-[#08284d] mt-1">{appointments.length}</h3>
              <span className="text-[11px] text-emerald-600 font-semibold flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" /> Live Registry
              </span>
            </div>
            <div className="p-3 bg-sky-50 text-sky-600 rounded-xl">
              <Calendar className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500">Confirmed Slots</span>
              <h3 className="text-2xl font-extrabold text-[#08284d] mt-1">
                {appointments.filter((a) => a.status === 'Confirmed').length}
              </h3>
              <span className="text-[11px] text-sky-600 font-semibold mt-1 block">Scheduled for OPD</span>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500">Pending Review</span>
              <h3 className="text-2xl font-extrabold text-amber-600 mt-1">
                {appointments.filter((a) => a.status === 'Pending').length}
              </h3>
              <span className="text-[11px] text-amber-600 font-semibold mt-1 block">Requires token dispatch</span>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500">Contact Inquiries</span>
              <h3 className="text-2xl font-extrabold text-[#08284d] mt-1">{inquiries.length}</h3>
              <span className="text-[11px] text-sky-600 font-semibold mt-1 block">Gorakhpur Desk</span>
            </div>
            <div className="p-3 bg-sky-50 text-[#08284d] rounded-xl">
              <Stethoscope className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Registry Table Section */}
        <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('appointments')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  activeTab === 'appointments'
                    ? 'bg-[#08284d] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Appointments ({appointments.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inquiries')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  activeTab === 'inquiries'
                    ? 'bg-[#08284d] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Inquiries ({inquiries.length})
              </button>
            </div>

            <div className="flex items-center gap-2 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter by name, phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-xs pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-sky-500"
                />
              </div>

              {activeTab === 'appointments' && (
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden font-medium"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                </select>
              )}
            </div>
          </div>

          {activeTab === 'appointments' ? (
            <div className="overflow-x-auto">
              {filteredAppointments.length === 0 ? (
                <div className="p-10 text-center text-slate-500 space-y-2">
                  <Inbox className="w-8 h-8 mx-auto text-slate-300" />
                  <p className="text-xs font-semibold">
                    {loading ? 'Loading live appointments...' : 'No appointments recorded yet.'}
                  </p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-semibold uppercase text-[10px] tracking-wider">
                      <th className="p-3.5 pl-6">ID &amp; Patient</th>
                      <th className="p-3.5">Contact</th>
                      <th className="p-3.5">Specialty / Treatment</th>
                      <th className="p-3.5">Slot / Date</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right pr-6">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.map((apt) => {
                      const aptDate = apt.preferredDate || apt.date || '—';
                      const aptSlot = apt.preferredSlot || apt.slot || '—';
                      return (
                        <tr key={apt.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="p-3.5 pl-6">
                            <span className="font-mono text-[10px] text-slate-400 block">{apt.id}</span>
                            <span className="font-bold text-[#08284d] text-xs">{apt.patientName}</span>
                            {apt.notes && (
                              <p className="text-[11px] text-slate-500 line-clamp-1 italic mt-0.5">{apt.notes}</p>
                            )}
                          </td>

                          <td className="p-3.5">
                            <div className="font-medium text-slate-800">{apt.phone}</div>
                            <span className="text-[10px] text-sky-700 bg-sky-50 px-1.5 py-0.5 rounded-sm">
                              {apt.source || 'Website'}
                            </span>
                          </td>

                          <td className="p-3.5">
                            <span className="font-semibold text-slate-900">{apt.treatment}</span>
                          </td>

                          <td className="p-3.5">
                            <div className="font-semibold text-slate-800">{aptDate}</div>
                            <div className="text-[10px] text-slate-500">{aptSlot}</div>
                          </td>

                          <td className="p-3.5">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                apt.status === 'Confirmed'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {apt.status}
                            </span>
                          </td>

                          <td className="p-3.5 text-right pr-6 space-x-1.5">
                            {apt.status === 'Pending' ? (
                              <button
                                type="button"
                                onClick={() => updateStatus(apt.id, 'Confirmed')}
                                className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-[11px] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => updateStatus(apt.id, 'Pending')}
                                className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-[11px] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                              >
                                Revert
                              </button>
                            )}

                            <a
                              href={`https://wa.me/${(apt.phone || '').replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(apt.patientName || '')},%20this%20is%20from%20Dr.%20Vatsal%20Khetan's%20Clinic%20Gorakhpur.%20Your%20appointment%20is%20confirmed%20for%20${encodeURIComponent(aptDate)}.`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center p-1 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                              title="Dispatch WhatsApp Token"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              {filteredInquiries.length === 0 ? (
                <div className="p-10 text-center text-slate-500 space-y-2">
                  <Inbox className="w-8 h-8 mx-auto text-slate-300" />
                  <p className="text-xs font-semibold">
                    {loading ? 'Loading inquiries...' : 'No contact inquiries recorded yet.'}
                  </p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-semibold uppercase text-[10px] tracking-wider">
                      <th className="p-3.5 pl-6">ID &amp; Name</th>
                      <th className="p-3.5">Phone</th>
                      <th className="p-3.5">Subject</th>
                      <th className="p-3.5">Message</th>
                      <th className="p-3.5 text-right pr-6">WhatsApp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredInquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="p-3.5 pl-6">
                          <span className="font-mono text-[10px] text-slate-400 block">{inq.id}</span>
                          <span className="font-bold text-[#08284d] text-xs">{inq.name}</span>
                        </td>
                        <td className="p-3.5 font-medium text-slate-800">{inq.phone}</td>
                        <td className="p-3.5 font-semibold text-slate-900">{inq.subject}</td>
                        <td className="p-3.5 text-slate-600 max-w-md">{inq.message}</td>
                        <td className="p-3.5 text-right pr-6">
                          <a
                            href={`https://wa.me/${(inq.phone || '').replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center p-1 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
