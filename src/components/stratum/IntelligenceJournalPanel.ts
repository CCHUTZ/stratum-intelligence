import { Panel } from '../Panel';

interface JournalNote {
  id: string;
  text: string;
  timestamp: string;
  profile?: string;
}

const STORAGE_KEY = 'stratum-journal-notes';

function loadNotes(): JournalNote[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function saveNotes(notes: JournalNote[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.slice(0, 100)));
}

export class IntelligenceJournalPanel extends Panel {
  private notes: JournalNote[] = [];

  constructor() {
    super({
      id: 'stratum-journal',
      title: '📓 Intelligence Journal',
      showCount: false,
    });
    this.notes = loadNotes();
    this.render();
  }

  private render(): void {
    const notesHtml = this.notes.slice(0, 15).map(n => `
      <div style="padding:6px 8px;border-bottom:1px solid #1a3a6e;
                  font-family:monospace;font-size:10px;color:#e0e8ff;display:flex;gap:8px;align-items:flex-start">
        <div style="flex:1">
          <div style="color:#8899bb;font-size:9px;margin-bottom:2px">${n.timestamp}</div>
          <div>${this.escapeHtml(n.text)}</div>
        </div>
        <button data-id="${n.id}" class="note-del"
          style="background:none;border:none;color:#ff4444;cursor:pointer;
                 font-size:12px;padding:0 4px;flex-shrink:0;margin-top:2px">×</button>
      </div>
    `).join('');

    const html = `
      <div style="display:flex;flex-direction:column;height:100%;font-family:monospace">
        <div style="padding:8px;flex-shrink:0">
          <textarea id="noteInput" rows="2" placeholder="Add intelligence note..."
            style="width:100%;background:#070f1e;border:1px solid #1a3a6e;
                   color:#e0e8ff;font-family:monospace;font-size:11px;
                   padding:6px;border-radius:3px;resize:none;box-sizing:border-box">
          </textarea>
          <button id="noteSave"
            style="width:100%;margin-top:4px;background:#1a3a6e;border:none;
                   color:#4a9eff;font-family:monospace;font-size:11px;font-weight:bold;
                   padding:8px;border-radius:3px;cursor:pointer;text-transform:uppercase">
            Save Note (⌘↵)
          </button>
        </div>
        <div style="flex:1;overflow-y:auto;border-top:1px solid #1a3a6e">
          ${notesHtml || '<div style="padding:12px;color:#8899bb;font-size:10px;font-family:monospace;font-style:italic">No notes yet. Start documenting intelligence observations.</div>'}
        </div>
      </div>
    `;
    this.setContent(html);
    setTimeout(() => this.attachListeners(), 200);
  }

  private attachListeners(): void {
    const input = this.element?.querySelector('#noteInput') as HTMLTextAreaElement;
    const save = this.element?.querySelector('#noteSave') as HTMLButtonElement;

    if (save) {
      save.addEventListener('click', () => this.saveNote(input));
    }

    if (input) {
      input.addEventListener('keydown', (e: KeyboardEvent) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          this.saveNote(input);
        }
      });
    }

    this.element?.querySelectorAll('.note-del').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLElement).dataset.id;
        if (id) {
          this.notes = this.notes.filter(n => n.id !== id);
          saveNotes(this.notes);
          this.render();
        }
      });
    });
  }

  private saveNote(input: HTMLTextAreaElement | null): void {
    const text = input?.value?.trim();
    if (!text) return;

    this.notes.unshift({
      id: Date.now().toString(),
      text,
      timestamp: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
    });

    saveNotes(this.notes);
    if (input) input.value = '';
    this.render();
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
