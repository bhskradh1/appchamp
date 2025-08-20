import { supabaseServer } from '../../lib/supabaseServer';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { data, error } = await supabaseServer
      .from('events')
      .select('*')
      .order('event_date', { ascending: true });
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  const { user, error: authError } = await supabaseServer.auth.api.getUser(token);
  if (authError || !user) return res.status(401).json({ error: 'Unauthorized' });

  const { data: profile } = await supabaseServer
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();
  if (!profile || profile.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

  if (req.method === 'POST') {
    const { title, description, event_date } = req.body;
    const { data, error } = await supabaseServer
      .from('events')
      .insert([{ title, description, event_date, created_by: user.id }]);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data);
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
