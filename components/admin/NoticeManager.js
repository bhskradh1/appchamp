import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export default function NoticeManager() {
  const [notices, setNotices] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchNotices(); }, []);

  async function fetchNotices() {
    const { data, error } = await supabase.from('notices').select('*').order('created_at', { ascending: false });
    if (!error) setNotices(data || []);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (editingId) {
      const { error } = await supabase.from('notices').update({ title, content }).eq('id', editingId);
      if (!error) {
        setEditingId(null); setTitle(''); setContent(''); fetchNotices();
      }
    } else {
      const { error } = await supabase.from('notices').insert([{ title, content }]);
      if (!error) { setTitle(''); setContent(''); fetchNotices(); }
    }
  }

  async function deleteNotice(id) {
    const { error } = await supabase.from('notices').delete().eq('id', id);
    if (!error) fetchNotices();
  }

  function startEdit(notice) {
    setEditingId(notice.id);
    setTitle(notice.title);
    setContent(notice.content);
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Manage Notices</h2>
      <form onSubmit={handleSubmit} className="mb-8 p-4 bg-white rounded shadow">
        <h3 className="text-lg font-medium mb-3">{editingId ? 'Edit Notice' : 'Add New Notice'}</h3>
        <div className="mb-3">
          <label className="block text-gray-700 mb-1">Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-3">
          <label className="block text-gray-700 mb-1">Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows="4" className="w-full px-3 py-2 border rounded"></textarea>
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          {editingId ? 'Update Notice' : 'Add Notice'}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setTitle(''); setContent(''); }}
                  className="ml-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">Cancel</button>
        )}
      </form>

      <div>
        <h3 className="text-lg font-medium mb-3">Existing Notices</h3>
        <div className="space-y-4">
          {notices.map(notice => (
            <div key={notice.id} className="p-4 bg-white rounded shadow">
              <h4 className="font-semibold">{notice.title}</h4>
              <p className="text-gray-700 mt-1">{notice.content}</p>
              <p className="text-sm text-gray-500 mt-2">{new Date(notice.created_at).toLocaleDateString()}</p>
              <div className="mt-2">
                <button onClick={() => startEdit(notice)} className="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                <button onClick={() => deleteNotice(notice.id)} className="text-red-600 hover:text-red-800">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
