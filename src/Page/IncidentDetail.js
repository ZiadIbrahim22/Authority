import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_BASE_URL, getAuthHeaders } from '../config/api';
import { useT } from '../context/AppContext';


const BASE_URL = `${API_BASE_URL}/ReportsAuthority`;


// Status helpers
const STATUS_MAP = { 1: 'Pending', 2: 'In Progress', 3: 'Solved' };
const STATUS_COLORS = {
  Pending:     'bg-yellow-500/20 text-yellow-800 dark:text-yellow-300',
  'In Progress': 'bg-blue-500/20 text-blue-800 dark:text-blue-300',
  Solved:      'bg-green-500/20 text-green-800 dark:text-green-300',
};
const TIMELINE_ICONS = {
  Pending:     { icon: 'flag',         color: 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400' },
  'In Progress': { icon: 'assignment_ind', color: 'bg-blue-500/20 text-blue-600 dark:text-blue-400' },
  Solved:      { icon: 'check_circle', color: 'bg-green-500/20 text-green-600 dark:text-green-400' },
};

const formatTimestamp = (ts) => {
  if (!ts) return '—';
  const d = new Date(ts);
  return isNaN(d) ? ts : d.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
};

// ── useNgrokImage Hook ────────────────────────────────────────────────────────
// بيجيب الصورة عبر fetch مع header خاص بـ ngrok عشان تتحمل صح في production
function useNgrokImage(url) {
  const [src, setSrc] = useState(null);

  useEffect(() => {
    if (!url) {
      setSrc(null);
      return;
    }
    let objectUrl = null;
    fetch(url, {
      headers: { 'ngrok-skip-browser-warning': '1' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob);
        setSrc(objectUrl);
      })
      .catch(() => setSrc(null));

    // cleanup عشان مفيش memory leak
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [url]);

  return src;
}

// ── UpdateStatus Modal ────────────────────────────────────────────────────────
const UpdateStatusModal = ({ currentStatus, reportId, onClose, onUpdated }) => {
  const [selected, setSelected] = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const handleSubmit = async () => {
    if (!selected) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${BASE_URL}/UpdateStatus`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          reportId:  Number(reportId),
          newStatus: Number(selected),
        }),
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        throw new Error(data?.message || `HTTP ${res.status}`);
      }

      onUpdated(STATUS_MAP[selected]);
      onClose();
    } catch (e) {
      setError(`Failed to update: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 w-full max-w-sm shadow-2xl">
        <h3 className="text-text-light dark:text-text-dark text-lg font-bold mb-1">Update Status</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Current: <span className="font-medium">{currentStatus}</span>
        </p>

        <div className="flex flex-col gap-2 mb-4">
          {Object.entries(STATUS_MAP).map(([val, label]) => (
            <label
              key={val}
              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                selected === val
                  ? 'border-primary bg-primary/10'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
            >
              <input
                type="radio"
                name="status"
                value={val}
                checked={selected === val}
                onChange={(e) => setSelected(e.target.value)}
                className="accent-primary"
              />
              <span className={`text-sm font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[label]}`}>
                {label}
              </span>
            </label>
          ))}
        </div>

        {error && (
          <p className="text-red-500 text-sm mb-3 flex items-center gap-1">
            <span className="material-symbols-outlined text-base">error</span>
            {error}
          </p>
        )}

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 h-10 rounded-lg border border-border-light dark:border-border-dark text-sm font-medium text-text-light dark:text-text-dark hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selected || loading}
            className="flex-1 h-10 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
                Saving…
              </>
            ) : (
              'Confirm'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── EditReport Modal ──────────────────────────────────────────────────────────
const EditReportModal = ({ initialValues, onClose, onSave }) => {
  const [form, setForm] = useState({
    title:       initialValues?.title       || '',
    description: initialValues?.description || '',
    location:    initialValues?.location    || '',
    category:    initialValues?.category    || '',
  });

  useEffect(() => {
    setForm({
      title:       initialValues?.title       || '',
      description: initialValues?.description || '',
      location:    initialValues?.location    || '',
      category:    initialValues?.category    || '',
    });
  }, [initialValues]);

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const handleSubmit = () => { onSave(form); onClose(); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 w-full max-w-lg shadow-2xl">
        <h3 className="text-text-light dark:text-text-dark text-lg font-bold mb-1">Edit Report</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Update report title, description, category, and location.</p>

        <div className="grid gap-4">
          {[
            { key: 'title',       label: 'Title',       tag: 'input' },
            { key: 'description', label: 'Description', tag: 'textarea' },
            { key: 'category',    label: 'Category',    tag: 'input' },
            { key: 'location',    label: 'Location',    tag: 'input' },
          ].map(({ key, label, tag }) => (
            <label key={key} className="grid gap-2 text-sm text-text-secondary-light dark:text-text-secondary-dark">
              {label}
              {tag === 'textarea' ? (
                <textarea
                  value={form[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  rows={4}
                  className="w-full rounded-lg border border-border-light bg-white dark:bg-slate-900 px-3 py-2 text-text-light dark:text-text-dark"
                />
              ) : (
                <input
                  value={form[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="w-full rounded-lg border border-border-light bg-white dark:bg-slate-900 px-3 py-2 text-text-light dark:text-text-dark"
                />
              )}
            </label>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="h-10 rounded-lg border border-border-light dark:border-border-dark px-4 text-sm font-medium text-text-light dark:text-text-dark hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="h-10 rounded-lg bg-primary text-white px-4 text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────────
const IncidentDetail = () => {
  const { id } = useParams();
  const reportId = id;
  const t = useT();

  const [reportData,      setReportData]      = useState(null);
  const [timeline,        setTimeline]        = useState([]);
  const [loadingDetails,  setLoadingDetails]  = useState(true);
  const [loadingTimeline, setLoadingTimeline] = useState(true);
  const [detailsError,    setDetailsError]    = useState('');
  const [timelineError,   setTimelineError]   = useState('');

  const [isMenuOpen,        setIsMenuOpen]        = useState(false);
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(true);
  const [showStatusModal,   setShowStatusModal]   = useState(false);
  const [showEditModal,     setShowEditModal]     = useState(false);
  const [editDraft,         setEditDraft]         = useState(null);
  const [actionMessage,     setActionMessage]     = useState('');
  const navigate = useNavigate();

  const showMessage = useCallback((message) => {
    setActionMessage(message);
    window.setTimeout(() => setActionMessage(''), 3000);
  }, []);

  const handleSaveEditedReport = useCallback((values) => {
    setReportData((prev) => (prev ? { ...prev, ...values } : prev));
    setShowEditModal(false);
    showMessage('Report updated successfully.');
  }, [showMessage]);

  const downloadReport = useCallback(() => {
    if (!reportData) return;
    const payload = {
      report_ID:       reportData.id,
      report_Title:    reportData.title,
      report_Description: reportData.description,
      category:        reportData.category,
      status:          reportData.status,
      location:        reportData.location,
      time:            reportData.createdAt || reportData.reporter?.time,
      photo:           reportData.photo,
      aI_Analysis:     reportData.aiAnalysis,
      history:         timeline.map((item) => ({ status: item.status, message: item.message, time: item.timestamp })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `report-${reportData.id}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showMessage('Report downloaded.');
  }, [reportData, showMessage, timeline]);

  const handleMenuAction = useCallback(async (action) => {
    setIsMenuOpen(false);
    if (action === 'Edit Report') {
      setEditDraft({
        title:       reportData?.title       || '',
        description: reportData?.description || '',
        location:    reportData?.location    || '',
        category:    reportData?.category    || '',
      });
      setShowEditModal(true);
      return;
    }
    if (action === 'Share') {
      const shareData = {
        title: reportData?.title || `Report #${reportId}`,
        text:  reportData?.description || 'Incident report details',
        url:   window.location.href,
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
          showMessage('Report shared successfully.');
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(window.location.href);
          showMessage('Report link copied to clipboard.');
        } else {
          window.alert('Sharing is not supported in this browser.');
        }
      } catch {
        showMessage('Unable to share report.');
      }
      return;
    }
    if (action === 'Print')   { window.print(); return; }
    if (action === 'Archive') {
      setReportData((prev) => (prev ? { ...prev, status: 'Archived' } : prev));
      showMessage('Report archived locally.');
      return;
    }
    if (action === 'Delete Report') {
      if (window.confirm('Are you sure you want to delete this report?')) {
        navigate('/reports');
      }
      return;
    }
  }, [navigate, reportData, reportId, showMessage]);

  // ── Fetch report details ──────────────────────────────────────────────────
  const fetchDetails = useCallback(async () => {
    setLoadingDetails(true);
    setDetailsError('');
    try {
      const res  = await fetch(`${BASE_URL}/GetReportDetails/${reportId}`, { headers: getAuthHeaders() });
      const text = await res.text();
      const data = text ? JSON.parse(text) : null;

      if (!res.ok || !data || data?.message === 'Report not found.') {
        setDetailsError(data?.message || `Report #${reportId} not found.`);
        setReportData(null);
      } else {
        const normalizeTimeline = (items) =>
          items?.map((item) => ({
            status:    item.status || item.statusName || 'Pending',
            message:   item.message || (item.updatedBy ? `Updated by ${item.updatedBy}` : item.citizenName ? `Updated by ${item.citizenName}` : 'Status changed'),
            timestamp: item.time || item.timestamp || item.updatedAt,
          })) || [];

        const mapped = {
          ...data,
          id:          data.report_ID || data.reportId || data.id || reportId,
          title:       data.report_Title || data.title || `Report #${reportId}`,
          description: data.report_Description || data.reportDescription || data.description || 'No description available.',
          category:    data.category || data.type || 'Unknown',
          status:      data.status || data.currentStatus || 'Pending',
          location:    data.location || data.address || 'Location not available',
          photo:       data.photo || '',
          reporter: {
            name: data.citizenName || data.reporter?.name || '—',
            time: data.time || data.createdAt || data.reporter?.time,
          },
          aiAnalysis: data.aI_Analysis
            ? {
                category:   data.aI_Analysis.predicted || data.aI_Analysis.category,
                confidence: data.aI_Analysis.score      || data.aI_Analysis.confidence,
                entities:   data.aI_Analysis.entities   || [],
              }
            : null,
          createdAt: data.time,
        };

        setReportData(mapped);
        setTimeline(normalizeTimeline(data.history || data.timeline));
      }
    } catch (e) {
      setDetailsError(`Could not load report details: ${e.message}`);
    } finally {
      setLoadingDetails(false);
    }
  }, [reportId]);

  // ── Fetch activity / timeline ─────────────────────────────────────────────
  const fetchActivity = useCallback(async () => {
    setLoadingTimeline(true);
    setTimelineError('');
    try {
      const res  = await fetch(`${BASE_URL}/GetReportActivity?reportId=${reportId}`, { headers: getAuthHeaders() });
      const text = await res.text();
      const data = text ? JSON.parse(text) : null;

      if (!res.ok || !data) {
        setTimelineError(data?.message || `HTTP ${res.status}`);
        setTimeline([]);
      } else {
        setTimeline(data?.timeline ?? []);
      }
    } catch (e) {
      setTimelineError(`Could not load activity: ${e.message}`);
      setTimeline([]);
    } finally {
      setLoadingTimeline(false);
    }
  }, [reportId]);

  useEffect(() => {
    fetchDetails();
    fetchActivity();
  }, [fetchDetails, fetchActivity]);

  const handleRefresh       = () => { fetchDetails(); fetchActivity(); };
  const handleStatusUpdated = (newStatus) => {
    setReportData((prev) => prev ? { ...prev, status: newStatus } : prev);
    fetchActivity();
  };

  // ── Loading / Error states ────────────────────────────────────────────────
  if (loadingDetails) {
    return (
      <div className="p-8 text-center text-text-light dark:text-text-dark animate-pulse">
        Loading Report Details…
      </div>
    );
  }

  if (detailsError) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-500 font-medium mb-2">{detailsError}</p>
        <p className="text-slate-500 text-sm">Report ID: {reportId}</p>
        <button
          onClick={handleRefresh}
          className="mt-4 px-4 py-2 text-sm rounded-lg bg-primary text-white hover:bg-primary/90"
        >
          Retry
        </button>
      </div>
    );
  }

  // ── Derived display values ────────────────────────────────────────────────
  const rawStatus   = reportData?.status   ?? '—';
  const rawPriority = reportData?.priority ?? '—';
  const rawCategory = reportData?.category ?? reportData?.type ?? '—';
  const status   = t.translateApiValue(rawStatus);
  const priority = t.translateApiValue(rawPriority);
  const category = t.translateApiValue(rawCategory);

  // ── بناء URL الصورة الخام ثم تمريره لـ useNgrokImage ──────────────────────
  const apiRoot   = API_BASE_URL.replace(/\/api\/?$/, '');
  const rawPhotoUrl = reportData?.photo
    ? reportData.photo.startsWith('http')
      ? reportData.photo
      : reportData.photo.startsWith('/')
      ? `${apiRoot}${reportData.photo}`
      : reportData.photo
    : null;

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const photoSrc = useNgrokImage(rawPhotoUrl);

  return (
    <div className="w-full p-8 overflow-y-auto">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h1 className="text-text-light dark:text-text-dark text-3xl font-bold tracking-tight">
              {reportData?.title || `Report #${reportId}`}
            </h1>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mt-1">
              Report ID: {reportId}
            </p>
          </div>

          <div className="flex items-center gap-2 relative">
            <button
              onClick={downloadReport}
              className="flex items-center justify-center gap-2 h-10 px-4 text-sm font-medium rounded-lg bg-content-light dark:bg-content-dark border border-border-light dark:border-border-dark text-text-light dark:text-text-dark hover:bg-primary/10 transition-colors"
            >
              <span className="material-symbols-outlined text-base">download</span>
              Download Report
            </button>

            <button
              onClick={() => setIsDetailsExpanded(!isDetailsExpanded)}
              className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
              title="Toggle details"
            >
              <span className={`material-symbols-outlined transition-transform ${isDetailsExpanded ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>

            <button
              onClick={handleRefresh}
              className={`p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all ${loadingDetails || loadingTimeline ? 'animate-spin' : ''}`}
              title="Refresh"
            >
              <span className="material-symbols-outlined">refresh</span>
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
              title="More options"
            >
              <span className="material-symbols-outlined">more_vert</span>
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 top-12 z-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg min-w-56">
                <div className="py-2">
                  {[
                    { label: 'Edit Report',   icon: 'edit' },
                    { label: 'Share',         icon: 'share' },
                    { label: 'Print',         icon: 'print' },
                    { label: 'Archive',       icon: 'archive' },
                    { label: 'Delete Report', icon: 'delete', danger: true },
                  ].map(({ label, icon, danger }) => (
                    <button
                      key={label}
                      onClick={() => handleMenuAction(label)}
                      className={`w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm flex items-center gap-2 ${danger ? 'text-red-600 dark:text-red-400' : 'text-slate-700 dark:text-slate-300'}`}
                    >
                      <span className="material-symbols-outlined text-base">{icon}</span>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* ── Action message ── */}
        {actionMessage && (
          <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-200">
            {actionMessage}
          </div>
        )}

        {/* ── Status chips ── */}
        <div className="flex gap-3 mb-8 flex-wrap">
          <div className={`flex h-8 items-center justify-center gap-x-2 rounded-full px-4 ${STATUS_COLORS[rawStatus] ?? 'bg-gray-500/20 text-gray-800 dark:text-gray-300'}`}>
            <p className="text-sm font-medium">Status: {status}</p>
          </div>
          <div className="flex h-8 items-center justify-center gap-x-2 rounded-full bg-red-500/20 text-red-800 dark:text-red-300 px-4">
            <p className="text-sm font-medium">Priority: {priority}</p>
          </div>
          <div className="flex h-8 items-center justify-center gap-x-2 rounded-full bg-gray-500/20 text-gray-800 dark:text-gray-300 px-4">
            <p className="text-sm font-medium">Category: {category}</p>
          </div>
        </div>

        {isDetailsExpanded && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* ── Left column ── */}
            <div className="lg:col-span-2 flex flex-col gap-8">

              {/* Description */}
              <div className="bg-content-light dark:bg-content-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
                <h2 className="text-text-light dark:text-text-dark text-xl font-bold mb-4">Report Description</h2>
                <p className="text-text-secondary-light dark:text-text-secondary-dark text-base leading-relaxed">
                  {reportData?.description || '—'}
                </p>
              </div>

              {/* Submitted Media */}
              <div className="bg-content-light dark:bg-content-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
                <h2 className="text-text-light dark:text-text-dark text-xl font-bold mb-4">Submitted Media</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="rounded-lg aspect-video bg-gray-800 flex items-center justify-center overflow-hidden">
                    {photoSrc ? (
                      <img
                        src={photoSrc}
                        alt={reportData?.title || 'Report media'}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : rawPhotoUrl ? (
                      // لو الصورة لسه بتتحمل
                      <span className="text-white text-xs animate-pulse">Loading media…</span>
                    ) : (
                      <span className="text-white text-sm">No media</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-content-light dark:bg-content-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
                <h2 className="text-text-light dark:text-text-dark text-xl font-bold mb-4">Location</h2>
                <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
                  {reportData?.location || 'Location not available'}
                </p>
              </div>
            </div>

            {/* ── Right column ── */}
            <div className="lg:col-span-1 flex flex-col gap-8">

              {/* Actions */}
              <div className="bg-content-light dark:bg-content-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
                <h2 className="text-text-light dark:text-text-dark text-xl font-bold mb-4">Actions</h2>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => setShowStatusModal(true)}
                    className="flex items-center justify-center gap-2 h-10 px-4 text-sm font-medium rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors w-full"
                  >
                    Update Status
                  </button>
                  {['Add Internal Note', 'Escalate'].map((a) => (
                    <button
                      key={a}
                      className="flex items-center justify-center gap-2 h-10 px-4 text-sm font-medium rounded-lg bg-content-light dark:bg-content-dark border border-border-light dark:border-border-dark text-text-light dark:text-text-dark hover:bg-primary/10 transition-colors w-full"
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reporter + AI + Timeline */}
              <div className="bg-content-light dark:bg-content-dark rounded-xl border border-border-light dark:border-border-dark divide-y divide-border-light dark:divide-border-dark">

                {/* Reporter */}
                <div className="p-6">
                  <h2 className="text-text-light dark:text-text-dark text-xl font-bold mb-4">Reporter Information</h2>
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm">
                    <p className="text-text-secondary-light dark:text-text-secondary-dark font-medium">Name</p>
                    <p className="text-text-light dark:text-text-dark">{reportData?.reporter?.name ?? reportData?.reporterName ?? '—'}</p>
                    <p className="text-text-secondary-light dark:text-text-secondary-dark font-medium">Time</p>
                    <p className="text-text-light dark:text-text-dark">{formatTimestamp(reportData?.reporter?.time ?? reportData?.createdAt ?? reportData?.time)}</p>
                  </div>
                </div>

                {/* AI Analysis */}
                {reportData?.aiAnalysis && (
                  <div className="p-6">
                    <h2 className="text-text-light dark:text-text-dark text-xl font-bold mb-4">AI Analysis</h2>
                    <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm">
                      <p className="text-text-secondary-light dark:text-text-secondary-dark font-medium">Category</p>
                      <p className="text-text-light dark:text-text-dark">{reportData.aiAnalysis.category}</p>
                      <p className="text-text-secondary-light dark:text-text-secondary-dark font-medium">Confidence</p>
                      <p className="text-text-light dark:text-text-dark">{reportData.aiAnalysis.confidence}</p>
                      {reportData.aiAnalysis.entities?.length > 0 && (
                        <>
                          <p className="text-text-secondary-light dark:text-text-secondary-dark font-medium align-top">Entities</p>
                          <div className="flex flex-wrap gap-2">
                            {reportData.aiAnalysis.entities.map((entity) => (
                              <span key={entity} className="text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 py-1 px-2 rounded-md">
                                {entity}
                              </span>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Activity Timeline */}
                <div className="p-6">
                  <h2 className="text-text-light dark:text-text-dark text-xl font-bold mb-6">Activity Timeline</h2>

                  {loadingTimeline ? (
                    <p className="text-sm text-slate-400 animate-pulse">Loading activity…</p>
                  ) : timelineError ? (
                    <p className="text-sm text-red-500">{timelineError}</p>
                  ) : timeline.length === 0 ? (
                    <p className="text-sm text-slate-400">No activity recorded yet.</p>
                  ) : (
                    <div className="flex flex-col gap-6">
                      {timeline.map((item, index) => {
                        const cfg = TIMELINE_ICONS[item.status] ?? TIMELINE_ICONS['Pending'];
                        return (
                          <div className="flex gap-4" key={index}>
                            <div className="flex flex-col items-center">
                              <div className={`flex items-center justify-center size-8 rounded-full ${cfg.color}`}>
                                <span className="material-symbols-outlined text-base">{cfg.icon}</span>
                              </div>
                              {index !== timeline.length - 1 && (
                                <div className="w-px flex-grow bg-border-light dark:border-border-dark mt-1" />
                              )}
                            </div>
                            <div className="pb-1">
                              <p className="font-medium text-text-light dark:text-text-dark text-sm">{item.message}</p>
                              <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs mt-0.5">
                                {item.status} · {formatTimestamp(item.timestamp)}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Modals ── */}
      {showStatusModal && (
        <UpdateStatusModal
          currentStatus={status}
          reportId={reportId}
          onClose={() => setShowStatusModal(false)}
          onUpdated={handleStatusUpdated}
        />
      )}
      {showEditModal && editDraft && (
        <EditReportModal
          initialValues={editDraft}
          onClose={() => setShowEditModal(false)}
          onSave={handleSaveEditedReport}
        />
      )}
    </div>
  );
};

export default IncidentDetail;