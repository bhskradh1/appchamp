import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function UserManager() {
  const [profiles, setProfiles] = useState([]);

  async function fetchProfiles() {
    const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
    if (!error) setProfiles(data || []);
  }

  useEffect(() => { fetchProfiles(); }, []);

  async function approve(id, approved) {
    await supabase.from('profiles').update({ approved }).eq('id', id);
    fetchProfiles();
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">User Management</h2>
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Email (ID)</th>
              <th className="p-2">Role</th>
              <th className="p-2">Approved</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map(p => (
              <tr key={p.id} className="border-t">
                <td className="p-2">{p.full_name || '-'}</td>
                <td className="p-2">{p.id}</td>
                <td className="p-2 text-center">{p.role}</td>
                <td className="p-2 text-center">{p.approved ? 'Yes' : 'No'}</td>
                <td className="p-2 text-center space-x-2">
                  {!p.approved && <button onClick={() => approve(p.id, true)} className="px-2 py-1 bg-green-600 text-white rounded">Approve</button>}
                  {p.approved && <button onClick={() => approve(p.id, false)} className="px-2 py-1 bg-yellow-600 text-white rounded">Revoke</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
