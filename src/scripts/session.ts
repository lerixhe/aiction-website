// Progressive enhancement for the marketing header: ask the API for the
// website session once, then swap the fixed-width "Sign in" placeholder for the
// account menu. The page stays fully static when the request fails.
type SessionUser = {
  id?: string;
  email?: string;
  display_name?: string;
  avatar_url?: string;
};

type SessionPayload = {
  authenticated?: boolean;
  user?: SessionUser;
  links?: { account?: string; billing?: string };
  login_url?: string;
};

const areas = Array.from(document.querySelectorAll<HTMLElement>('[data-account]'));

if (areas.length > 0) {
  const closeAll = () => {
    for (const area of areas) {
      const trigger = area.querySelector<HTMLElement>('[data-account-trigger]');
      const menu = area.querySelector<HTMLElement>('[data-account-menu]');
      if (menu) menu.hidden = true;
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }
  };

  const setSignedOut = (loginURL: string) => {
    for (const area of areas) {
      area.dataset.state = 'anonymous';
      const trigger = area.querySelector<HTMLAnchorElement>('[data-account-trigger]');
      const menu = area.querySelector<HTMLElement>('[data-account-menu]');
      if (menu) menu.hidden = true;
      if (trigger) {
        trigger.href = loginURL;
        trigger.setAttribute('aria-expanded', 'false');
      }
    }
  };

  const initialOf = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) return '?';
    return Array.from(trimmed)[0]?.toUpperCase() ?? '?';
  };

  const setSignedIn = (user: SessionUser, accountURL: string) => {
    const name = (user.display_name || user.email || '').trim();
    const initial = initialOf(name);
    for (const area of areas) {
      area.dataset.state = 'authenticated';
      const trigger = area.querySelector<HTMLAnchorElement>('[data-account-trigger]');
      const label = area.querySelector<HTMLElement>('[data-account-label]');
      const avatar = area.querySelector<HTMLElement>('[data-account-avatar]');
      if (!trigger) continue;
      trigger.href = accountURL;
      if (user.email) trigger.title = user.email;
      if (label) label.textContent = name || user.email || 'Account';
      if (avatar) avatar.textContent = initial;
    }
  };

  const loadSession = async () => {
    try {
      const next = window.location.pathname + window.location.search;
      const response = await fetch('/auth/web/session?next=' + encodeURIComponent(next), {
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) return;
      const payload = (await response.json()) as SessionPayload;
      if (payload.authenticated && payload.user) {
        setSignedIn(payload.user, payload.links?.account || '/account');
      } else {
        setSignedOut(payload.login_url || '/login');
      }
    } catch {
      // Offline, static preview, or the API is not routed yet: keep "Sign in".
    }
  };

  for (const area of areas) {
    const trigger = area.querySelector<HTMLAnchorElement>('[data-account-trigger]');
    const menu = area.querySelector<HTMLElement>('[data-account-menu]');
    if (!trigger || !menu) continue;

    trigger.addEventListener('click', (event) => {
      if (area.dataset.state !== 'authenticated') return;
      event.preventDefault();
      const willOpen = menu.hidden;
      closeAll();
      menu.hidden = !willOpen;
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  }

  document.addEventListener('click', (event) => {
    const target = event.target as Node | null;
    if (target && areas.some((area) => area.contains(target))) return;
    closeAll();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAll();
  });

  void loadSession();
}
