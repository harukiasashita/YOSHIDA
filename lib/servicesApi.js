import { supabase } from './supabase';
import { DEFAULT_SERVICES } from './servicesStore';

export async function fetchServices() {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  // DBが空ならデフォルトを返す（初回アクセス時）
  return data.length > 0 ? data : DEFAULT_SERVICES;
}

export async function saveServicesToDb(services) {
  const rows = services.map((s, i) => ({
    id: s.id,
    name: s.name,
    price: s.price,
    duration: s.duration,
    description: s.description,
    img: s.img,
    alt: s.alt,
    sort_order: i,
  }));
  const { error } = await supabase
    .from('services')
    .upsert(rows, { onConflict: 'id' });
  if (error) throw error;
}

export async function deleteServiceFromDb(id) {
  const { error } = await supabase
    .from('services')
    .delete()
    .eq('id', id);
  if (error) throw error;
}
