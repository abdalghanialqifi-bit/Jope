// Backend-ready access seam. Today every lesson is open. When accounts and payment exist,
// implement this against your session/entitlements and the pages will gate automatically.
export type AccessLevel = 'public' | 'access' | 'full';

export function canView(_required: AccessLevel = 'public', _user?: { plan?: string } | null): boolean {
  return true;
}
