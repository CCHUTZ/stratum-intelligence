import { SITE_VARIANT } from '@/config/variant';

export type StratumProfile = 'metals' | 'logistics' | 'media' | 'family_office' | 'hedge_fund';

const PROFILES = [
  {
    id: 'metals',
    icon: '💎',
    label: 'Precious Metals',
    desc: 'Gold, diamonds, commodities intelligence'
  },
  {
    id: 'logistics',
    icon: '🚢',
    label: 'Supply Chain',
    desc: 'Ports, routes, disruption monitoring'
  },
  {
    id: 'media',
    icon: '📰',
    label: 'Investigative Media',
    desc: 'Story-behind-the-story intelligence'
  },
  {
    id: 'family_office',
    icon: '🏛️',
    label: 'Family Office',
    desc: 'Long-term civilizational risk'
  },
  {
    id: 'hedge_fund',
    icon: '📈',
    label: 'Hedge Fund',
    desc: 'Geopolitical alpha signals'
  },
] as const;

const STORAGE_KEY = 'stratum-active-profile';

export function getActiveProfile(): StratumProfile | null {
  if (SITE_VARIANT !== 'stratum') return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && isValidProfile(stored)) {
      return stored as StratumProfile;
    }
  } catch {
    return null;
  }
  return null;
}

export function setActiveProfile(profile: StratumProfile): void {
  localStorage.setItem(STORAGE_KEY, profile);
}

export function clearActiveProfile(): void {
  localStorage.removeItem(STORAGE_KEY);
}

function isValidProfile(value: string): boolean {
  return ['metals', 'logistics', 'media', 'family_office', 'hedge_fund'].includes(value);
}

export function renderProfileSelector(onSelect: (profile: StratumProfile) => void): HTMLElement {
  const overlay = document.createElement('div');
  overlay.id = 'stratum-profile-selector';
  overlay.style.cssText = `
    position:fixed;inset:0;background:#050d1a;z-index:9999;
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    font-family:'SF Mono',Monaco,monospace;
  `;

  overlay.innerHTML = `
    <div style="text-align:center;margin-bottom:40px;">
      <div style="font-size:28px;font-weight:bold;color:#4a9eff;letter-spacing:.2em">STRATUM</div>
      <div style="font-size:12px;color:#8899bb;margin-top:4px;letter-spacing:.1em">
        INTELLIGENCE BY VYOMKAL
      </div>
    </div>
    <div style="color:#e0e8ff;font-size:12px;margin-bottom:20px;letter-spacing:.05em">
      SELECT YOUR INTELLIGENCE PROFILE
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;width:360px;max-height:70vh;overflow-y:auto">
      ${PROFILES.map(p => `
        <button data-profile="${p.id}"
          style="background:#0a1628;border:1px solid #1a3a6e;color:#e0e8ff;
                 padding:14px 20px;border-radius:4px;cursor:pointer;text-align:left;
                 display:flex;align-items:center;gap:12px;transition:all .15s;
                 font-family:monospace;font-size:12px">
          <span style="font-size:1.4em;flex-shrink:0">${p.icon}</span>
          <div style="flex:1">
            <div style="font-size:12px;font-weight:bold;color:#4a9eff;
                        text-transform:uppercase;letter-spacing:.05em">${p.label}</div>
            <div style="font-size:10px;color:#8899bb;margin-top:2px">${p.desc}</div>
          </div>
        </button>
      `).join('')}
    </div>
    <div style="margin-top:24px;">
      <button id="stratumSkipProfile"
        style="background:none;border:none;color:#8899bb;font-family:monospace;
               font-size:10px;cursor:pointer;text-decoration:underline;
               transition:color .15s">
        Skip — use full dashboard
      </button>
    </div>
  `;

  // Hover effects
  overlay.querySelectorAll('[data-profile]').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      (btn as HTMLElement).style.borderColor = '#4a9eff';
      (btn as HTMLElement).style.background = '#0d1f38';
    });
    btn.addEventListener('mouseleave', () => {
      (btn as HTMLElement).style.borderColor = '#1a3a6e';
      (btn as HTMLElement).style.background = '#0a1628';
    });
    btn.addEventListener('click', () => {
      const profile = (btn as HTMLElement).dataset.profile as StratumProfile;
      setActiveProfile(profile);
      overlay.remove();
      onSelect(profile);
    });
  });

  const skipBtn = overlay.querySelector('#stratumSkipProfile');
  if (skipBtn) {
    skipBtn.addEventListener('mouseenter', () => {
      (skipBtn as HTMLElement).style.color = '#4a9eff';
    });
    skipBtn.addEventListener('mouseleave', () => {
      (skipBtn as HTMLElement).style.color = '#8899bb';
    });
    skipBtn.addEventListener('click', () => {
      overlay.remove();
    });
  }

  return overlay;
}
