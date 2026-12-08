import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase.from('projects').select('*').order('featured', { ascending: false }).order('id', { ascending: true });
      if (error) throw error;
      return res.status(200).json(data);
    }
    if (req.method === 'POST') {
      const { title, description, category, tech_stack, github_url, demo_url, featured, image_url } = req.body;
      const { data, error } = await supabase.from('projects').insert({ title, description, category, tech_stack, github_url, demo_url, featured: !!featured, image_url }).select().single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    if (req.method === 'PUT') {
      const { id, likes } = req.body;
      const { data: current } = await supabase.from('projects').select('likes').eq('id', id).single();
      const newLikes = (current?.likes || 0) + 1;
      const { data, error } = await supabase.from('projects').update({ likes: newLikes }).eq('id', id).select().single();
      if (error) throw error;
      return res.status(200).json(data);
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}
