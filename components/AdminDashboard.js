import { useState } from 'react';
import NoticeManager from './admin/NoticeManager';
import EventManager from './admin/EventManager';
import UserManager from './admin/UserManager';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('notices');

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="flex border-b mb-6">
        <button className={`py-2 px-4 ${activeTab === 'notices' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-600'}`} onClick={() => setActiveTab('notices')}>Notices</button>
        <button className={`py-2 px-4 ${activeTab === 'events' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-600'}`} onClick={() => setActiveTab('events')}>Events</button>
        <button className={`py-2 px-4 ${activeTab === 'users' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-600'}`} onClick={() => setActiveTab('users')}>User Management</button>
      </div>
      {activeTab === 'notices' && <NoticeManager />}
      {activeTab === 'events' && <EventManager />}
      {activeTab === 'users' && <UserManager />}
    </div>
  );
}
