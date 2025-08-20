import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export default function EventManager() {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchEvents(); }, []);

  async function fetchEvents() {
    const { data, error } = await supabase.from('events').select('*').order('event_date', { ascending: true });
    if (!error) setEvents(data || []);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (editingId) {
      const { error } = await supabase.from('events').update({ title, description, event_date: eventDate }).eq('id', editingId);
      if (!error) { setEditingId(null); setTitle(''); setDescription(''); setEventDate(''); fetchEvents(); }
    } else {
      const { error } = await supabase.from('events').insert([{ title, description, event_date: eventDate }]);
      if (!error) { setTitle(''); setDescription(''); setEventDate(''); fetchEvents(); }
    }
  }

  async function deleteEvent(id) {
    const { error } = await supabase.from('events').delete().eq('id', id);
    if (!error) fetchEvents();
  }

  function startEdit(ev) {
    setEditingId(ev.id);
    setTitle(ev.title);
    setDescription(ev.description);
    setEventDate(ev.event_date);
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Manage Events</h2>
      <form onSubmit={handleSubmit} className="mb-8 p-4 bg-white rounded shadow">
        <h3 className="text-lg font-medium mb-3">{editingId ? 'Edit Event' : 'Add New Event'}</h3>
        <div className="mb-3">
          <label className="block text-gray-700 mb-1">Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-3">
          <label className="block text-gray-700 mb-1">Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows="3" className="w-full px-3 py-2 border rounded"></textarea>
        </div>
        <div className="mb-3">
          <label className="block text-gray-700 mb-1">Event Date</label>
          <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required className="w-full px-3 py-2 border rounded" />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          {editingId ? 'Update Event' : 'Add Event'}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setTitle(''); setDescription(''); setEventDate(''); }}
                  className="ml-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">Cancel</button>
        )}
      </form>

      <div>
        <h3 className="text-lg font-medium mb-3">Existing Events</h3>
        <div className="space-y-4">
          {events.map(ev => (
            <div key={ev.id} className="p-4 bg-white rounded shadow">
              <h4 className="font-semibold">{ev.title}</h4>
              <p className="text-gray-700 mt-1">{ev.description}</p>
              <p className="text-sm text-gray-500 mt-2">{new Date(ev.event_date).toDateString()}</p>
              <div className="mt-2">
                <button onClick={() => startEdit(ev)} className="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                <button onClick={() => deleteEvent(ev.id)} className="text-red-600 hover:text-red-800">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
