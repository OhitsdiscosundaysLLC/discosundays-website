import 'server-only';
import { dbConfigured } from './db';
import { getSetting } from './settings';

export type FormsSettings = {
  recipients?: Partial<Record<'contact' | 'review' | 'epk' | 'remote-mixing', string>>;
  autoReply?: boolean;
  messages?: Partial<Record<'en' | 'es', { ok?: string }>>;
};

/** Form settings saved in the admin; empty (built-in defaults) when the database is not configured or unreachable. */
export async function formsSettings(): Promise<FormsSettings> {
  if (!dbConfigured()) return {};
  try { return (await getSetting<FormsSettings>('forms.settings')) || {}; } catch { return {}; }
}
