import { Panel } from '../Panel';
import { getAllScores, getScoreColor, getScoreLabel } from '@/analysis/stratum-scoring';

const FLAG: Record<string, string> = {
  'Mexico': '🇲🇽',
  'Israel': '🇮🇱',
  'India': '🇮🇳',
  'Brazil': '🇧🇷',
  'United States': '🇺🇸',
  'Iran': '🇮🇷',
  'Russia': '🇷🇺',
  'Pakistan': '🇵🇰',
};

export class CivilizationalScoringPanel extends Panel {
  constructor() {
    super({
      id: 'stratum-scoring',
      title: '📊 Civilizational Scoring',
      showCount: false,
    });
    this.render();
  }

  private render(): void {
    const scores = getAllScores();
    const scoreHtml = scores
      .sort((a, b) => b.overall - a.overall)
      .map(s => {
        const color = getScoreColor(s.overall);
        const label = getScoreLabel(s.overall);
        return `
      <div style="display:flex;align-items:center;gap:12px;padding:8px 10px;
                  border-left:3px solid ${color};
                  background:rgba(255,255,255,0.03);border-radius:3px;margin-bottom:4px;cursor:pointer"
           class="score-item" data-region="${s.region}">
        <span style="font-size:1.2em">${FLAG[s.region] ?? ''}</span>
        <span style="flex:1;font-family:monospace;font-size:11px;
                     color:#e0e8ff;text-transform:uppercase;letter-spacing:.05em">
          ${s.region}
        </span>
        <span style="font-family:monospace;font-size:1.3em;
                     font-weight:bold;color:${color}">
          ${s.overall.toFixed(1)}
        </span>
        <span style="font-family:monospace;font-size:9px;
                     color:#4a9eff;text-transform:uppercase;min-width:70px;text-align:right;
                     padding:2px 6px;background:rgba(74,158,255,0.1);border-radius:2px">
          ${label}
        </span>
      </div>
      <div class="lens-breakdown" style="display:none;padding:6px 12px;margin-bottom:4px;
                                        background:rgba(10,22,40,0.8);border:1px solid #1a3a6e;
                                        border-radius:3px;font-family:monospace;font-size:9px">
        ${s.lenses.map(l => `
          <div style="display:flex;align-items:center;gap:8px;padding:4px 0;color:#8899bb">
            <span style="flex:1;text-transform:uppercase;letter-spacing:.03em">${l.lens}</span>
            <span style="color:${getScoreColor(l.score)};font-weight:bold">${l.score.toFixed(1)}</span>
            <div style="width:60px;height:6px;background:#1a3a6e;border-radius:2px;overflow:hidden">
              <div style="height:100%;width:${(l.score / 10) * 100}%;background:${getScoreColor(l.score)}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
      }).join('');

    const html = `
      <div style="padding:12px;display:flex;flex-direction:column;gap:0;font-family:monospace">
        ${scoreHtml || '<div style="padding:12px;color:#8899bb;font-size:10px">Loading scores...</div>'}
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid #1a3a6e;font-size:9px;color:#8899bb">
          <div>🔴 7.5+ Critical | 🟠 6.5-7.4 High | 🟡 5.5-6.4 Moderate</div>
          <div>🟢 4.5-5.4 Elevated | ✓ &lt;4.5 Low</div>
        </div>
      </div>
    `;
    this.setContent(html);
    setTimeout(() => this.attachListeners(), 200);
  }

  private attachListeners(): void {
    this.element?.querySelectorAll('.score-item').forEach(item => {
      item.addEventListener('click', () => {
        const breakdown = item.nextElementSibling as HTMLElement;
        if (breakdown?.classList.contains('lens-breakdown')) {
          const isHidden = breakdown.style.display === 'none';
          breakdown.style.display = isHidden ? 'block' : 'none';
          (item as HTMLElement).style.opacity = isHidden ? '1' : '0.7';
        }
      });
    });
  }
}
