
import React, { useState } from 'react';
import { MOCK_SHIPMENTS } from '../constants';

const SettingsView: React.FC = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
  });

  const [profile, setProfile] = useState({
    name: 'John Doe',
    role: 'Senior Logistics Manager',
    division: 'Global Ops'
  });

  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [tempProfile, setTempProfile] = useState(profile);
  
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(tempProfile);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    
    if (passwordForm.new !== passwordForm.confirm) {
      setPasswordError('New passwords do not match.');
      return;
    }
    
    if (passwordForm.new.length < 8) {
      setPasswordError('Password must be at least 8 characters long.');
      return;
    }

    // Simulate API call
    setPasswordSuccess(true);
    setTimeout(() => {
      setIsChangingPassword(false);
      setPasswordSuccess(false);
      setPasswordForm({ current: '', new: '', confirm: '' });
    }, 2000);
  };

  const handleExportData = () => {
    setIsExporting(true);
    
    // Simulate data preparation
    setTimeout(() => {
      const headers = ['ID', 'Customer', 'Origin', 'Destination', 'Status', 'Priority'].join(',');
      const rows = MOCK_SHIPMENTS.map(s => 
        [s.id, s.customer, s.origin, s.destination, s.status, s.priority].join(',')
      );
      const csvContent = [headers, ...rows].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `odimelinks_export_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setIsExporting(false);
    }, 1200);
  };

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      {/* User Profile */}
      <section 
        className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm transition-all"
        aria-labelledby="profile-heading"
      >
        <div className="flex justify-between items-start mb-6">
          <h3 id="profile-heading" className="text-lg font-bold text-slate-900">User Profile</h3>
          {!isEditing && !isChangingPassword && (
            <button 
              onClick={() => setIsEditing(true)}
              className="text-sm font-bold text-indigo-600 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-lg px-2 py-1"
              aria-label="Edit your profile information"
            >
              Edit Profile
            </button>
          )}
        </div>

        {isEditing ? (
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="full-name" className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  id="full-name"
                  type="text"
                  value={tempProfile.name}
                  onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                  required
                />
              </div>
              <div>
                <label htmlFor="role" className="block text-sm font-bold text-slate-700 mb-1">Role</label>
                <input
                  id="role"
                  type="text"
                  value={tempProfile.role}
                  onChange={(e) => setTempProfile({ ...tempProfile, role: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                  required
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <button 
                type="button"
                onClick={handleCancelEdit}
                className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-bold rounded-xl hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/20"
              >
                Save Changes
              </button>
            </div>
          </form>
        ) : isChangingPassword ? (
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
            <h4 className="text-md font-bold text-slate-800 mb-2">Update Password</h4>
            {passwordError && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold rounded-xl mb-4" role="alert">
                {passwordError}
              </div>
            )}
            {passwordSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-bold rounded-xl mb-4" role="alert">
                Password updated successfully!
              </div>
            )}
            <div className="space-y-3">
              <div>
                <label htmlFor="current-pw" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Current Password</label>
                <input
                  id="current-pw"
                  type="password"
                  value={passwordForm.current}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                  required
                />
              </div>
              <div>
                <label htmlFor="new-pw" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">New Password</label>
                <input
                  id="new-pw"
                  type="password"
                  value={passwordForm.new}
                  onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                  required
                />
              </div>
              <div>
                <label htmlFor="confirm-pw" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Confirm New Password</label>
                <input
                  id="confirm-pw"
                  type="password"
                  value={passwordForm.confirm}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                  required
                />
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <button 
                type="button"
                onClick={() => { setIsChangingPassword(false); setPasswordError(''); }}
                className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-bold rounded-xl hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                disabled={passwordSuccess}
                className="flex-1 px-6 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/20 disabled:opacity-50"
              >
                {passwordSuccess ? 'Updated' : 'Update Password'}
              </button>
            </div>
          </form>
        ) : (
          <div className="flex items-center gap-6">
            <div 
              className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 text-3xl font-bold"
              aria-hidden="true"
            >
              {profile.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <h4 className="text-xl font-bold text-slate-900">{profile.name}</h4>
              <p className="text-slate-500">{profile.role} • {profile.division}</p>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => setIsChangingPassword(true)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-bold rounded-xl hover:bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300"
                >
                  Change Password
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Notifications */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm" aria-labelledby="notif-heading">
          <h3 id="notif-heading" className="text-lg font-bold text-slate-900 mb-6">Notifications</h3>
          <div className="space-y-4">
            <ToggleItem 
              label="Email Alerts" 
              description="Get daily summaries of your shipments."
              enabled={notifications.email}
              onClick={() => setNotifications({...notifications, email: !notifications.email})}
            />
            <ToggleItem 
              label="Push Notifications" 
              description="Real-time status updates on mobile."
              enabled={notifications.push}
              onClick={() => setNotifications({...notifications, push: !notifications.push})}
            />
            <ToggleItem 
              label="SMS Notifications" 
              description="Emergency delay alerts via text."
              enabled={notifications.sms}
              onClick={() => setNotifications({...notifications, sms: !notifications.sms})}
            />
          </div>
        </section>

        {/* System Config */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm" aria-labelledby="sys-heading">
          <h3 id="sys-heading" className="text-lg font-bold text-slate-900 mb-6">System Preferences</h3>
          <div className="space-y-6">
            <div>
              <label htmlFor="timezone-select" className="block text-sm font-bold text-slate-700 mb-2">Primary Timezone</label>
              <select 
                id="timezone-select"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
              >
                <option>UTC (Coordinated Universal Time)</option>
                <option>EST (Eastern Standard Time)</option>
                <option>PST (Pacific Standard Time)</option>
                <option>CET (Central European Time)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Measurement Units</label>
              <div className="flex gap-2" role="group" aria-label="Select measurement units">
                <button 
                  onClick={() => setUnitSystem('metric')}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all focus:ring-2 focus:ring-indigo-500/20 ${unitSystem === 'metric' ? 'bg-indigo-50 text-indigo-600 border border-indigo-200' : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                  aria-pressed={unitSystem === 'metric'}
                >
                  Metric (kg, km)
                </button>
                <button 
                  onClick={() => setUnitSystem('imperial')}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all focus:ring-2 focus:ring-slate-300 ${unitSystem === 'imperial' ? 'bg-indigo-50 text-indigo-600 border border-indigo-200' : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                  aria-pressed={unitSystem === 'imperial'}
                >
                  Imperial (lb, mi)
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="bg-slate-900 rounded-3xl p-8 text-white" aria-labelledby="data-heading">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div className="max-w-md">
            <h3 id="data-heading" className="text-lg font-bold mb-2">Data Management</h3>
            <p className="text-slate-400 text-sm">Generate a CSV report of all active and completed shipments in your current network.</p>
          </div>
          <button 
            onClick={handleExportData}
            disabled={isExporting}
            className={`flex items-center justify-center gap-3 px-6 py-3 bg-white text-slate-900 text-sm font-bold rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900 ${isExporting ? 'opacity-70 cursor-wait' : 'hover:bg-slate-100'}`}
          >
            {isExporting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Preparing...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                Export Data (.CSV)
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
};

const ToggleItem = ({ label, description, enabled, onClick }: any) => (
  <div className="flex items-center justify-between">
    <div className="pr-4">
      <p className="text-sm font-bold text-slate-900">{label}</p>
      <p className="text-xs text-slate-500">{description}</p>
    </div>
    <button 
      onClick={onClick}
      role="switch"
      aria-checked={enabled}
      aria-label={`Toggle ${label}`}
      className={`w-12 h-6 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${enabled ? 'bg-indigo-600' : 'bg-slate-200'}`}
    >
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${enabled ? 'left-7' : 'left-1'}`} />
    </button>
  </div>
);

export default SettingsView;
