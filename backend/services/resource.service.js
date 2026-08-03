import { serviceSupabase } from '../config/supabase.js';

const TABLES = {
  plants: 'plants',
  sensors: 'sensors',
  equipment: 'equipment',
  alerts: 'alerts',
  maintenance: 'maintenance',
  reports: 'reports',
};

export const getTableName = (table) => TABLES[table] || table;

export const listResources = async (table) => {
  const targetTable = getTableName(table);

  if (!serviceSupabase) {
    return { data: [], error: new Error('Supabase is not configured.') };
  }

  const { data, error } = await serviceSupabase.from(targetTable).select('*').order('created_at', { ascending: false });
  return { data, error };
};

export const getResource = async (table, id) => {
  const targetTable = getTableName(table);

  if (!serviceSupabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }

  const { data, error } = await serviceSupabase.from(targetTable).select('*').eq('id', id).single();
  return { data, error };
};

export const createResource = async (table, payload) => {
  const targetTable = getTableName(table);

  if (!serviceSupabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }

  const { data, error } = await serviceSupabase.from(targetTable).insert(payload).select('*').single();
  return { data, error };
};

export const updateResource = async (table, id, payload) => {
  const targetTable = getTableName(table);

  if (!serviceSupabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }

  const { data, error } = await serviceSupabase.from(targetTable).update(payload).eq('id', id).select('*').single();
  return { data, error };
};

export const deleteResource = async (table, id) => {
  const targetTable = getTableName(table);

  if (!serviceSupabase) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }

  const { data, error } = await serviceSupabase.from(targetTable).delete().eq('id', id).select('*').single();
  return { data, error };
};
