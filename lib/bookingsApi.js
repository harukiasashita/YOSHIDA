import { supabase } from './supabase';

// DB(snake_case) → JS(camelCase)
function toClient(row) {
  return {
    id: row.id,
    service: row.service,
    serviceName: row.service_name,
    servicePrice: row.service_price,
    stylist: row.stylist,
    stylistName: row.stylist_name,
    date: row.date,
    time: row.time,
    customerName: row.customer_name,
    customerPhone: row.customer_phone,
    customerEmail: row.customer_email,
    note: row.note || '',
    status: row.status,
    createdAt: row.created_at,
  };
}

// JS(camelCase) → DB(snake_case)
function toDb(booking) {
  return {
    id: booking.id,
    service: booking.service,
    service_name: booking.serviceName,
    service_price: booking.servicePrice,
    stylist: booking.stylist,
    stylist_name: booking.stylistName,
    date: booking.date,
    time: booking.time,
    customer_name: booking.customerName,
    customer_phone: booking.customerPhone,
    customer_email: booking.customerEmail,
    note: booking.note || '',
    status: booking.status,
    created_at: booking.createdAt,
  };
}

export async function fetchBookings() {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('date', { ascending: true })
    .order('time', { ascending: true });
  if (error) throw error;
  return data.map(toClient);
}

export async function createBooking(booking) {
  const { data, error } = await supabase
    .from('bookings')
    .insert([toDb(booking)])
    .select()
    .single();
  if (error) throw error;
  return toClient(data);
}

export async function updateBookingStatus(id, status) {
  const { error } = await supabase
    .from('bookings')
    .update({ status })
    .eq('id', id);
  if (error) throw error;
}
