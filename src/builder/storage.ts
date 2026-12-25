import { supabase } from '../lib/supabase';
import { emptyResume, type ResumeData, type ResumeRecord } from './types';

function asRecord(row: {
  id: string;
  title: string;
  template_id: string;
  data: ResumeData | null;
  updated_at: string;
}): ResumeRecord {
  const empty = emptyResume();
  const raw = row.data ?? empty;
  return {
    id: row.id,
    title: row.title,
    templateId: row.template_id,
    data: {
      ...empty,
      ...raw,
      personal: { ...empty.personal, ...(raw.personal ?? {}) },
    },
    updatedAt: row.updated_at,
  };
}

export async function listResumes() {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase
    .from('resumes')
    .select('id, title, template_id, data, updated_at')
    .order('updated_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map(asRecord);
}

export async function getResume(id: string) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase
    .from('resumes')
    .select('id, title, template_id, data, updated_at')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data ? asRecord(data) : null;
}

export async function createResume(input: { title: string; templateId: string; data: ResumeData }) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) throw new Error('Please sign in first.');
  const { data, error } = await supabase
    .from('resumes')
    .insert({
      user_id: userData.user.id,
      title: input.title,
      template_id: input.templateId,
      data: input.data,
    })
    .select('id, title, template_id, data, updated_at')
    .single();
  if (error) throw error;
  return asRecord(data);
}

export async function saveResume(record: ResumeRecord) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase
    .from('resumes')
    .update({
      title: record.title,
      template_id: record.templateId,
      data: record.data,
      updated_at: new Date().toISOString(),
    })
    .eq('id', record.id);
  if (error) throw error;
}

export async function deleteResume(id: string) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('resumes').delete().eq('id', id);
  if (error) throw error;
}
