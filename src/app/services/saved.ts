import { Injectable, signal, effect } from '@angular/core';

@Injectable({
providedIn: 'root'
})

export class Saved {
    private readonly storageKey = 'savedMusic';
  private readonly THEME_KEY = 'music.theme';
    theme = signal<'light' | 'dark'>('light');


    private savedIds = signal<String[]>([]);
    readonly saved = this.savedIds.asReadonly();


    constructor() {
try {
    const savedFromStorage = localStorage.getItem(this.storageKey);
    if (savedFromStorage) {
      const parsed = JSON.parse(savedFromStorage);
      if (Array.isArray(parsed)) {
        this.savedIds.set(parsed);
      }
    }
  } catch (e) {
    console.error('Failed to load saved music from localStorage', e);
  }

  effect(() => {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.savedIds()));
    } catch (e) {
      console.error('Failed to save music ids to localStorage', e);
    }
  });
    try {
      const stored = localStorage.getItem(this.THEME_KEY);
      if(stored === 'light' || stored === 'dark') {
        this.theme.set(stored);
      }
    } catch (e) {
      console.error('Failed to load theme', e);
    }

    effect(() => {
      try {
        localStorage.setItem(this.THEME_KEY, this.theme());
      } catch (e) {
        console.error('Failed to save theme', e)
      }
    });
    }

    toggle(id: string) {
      this.savedIds.update (ids => 
        ids.includes(id) ? ids.filter(x => x !== id): [...ids, id]
      );
    }
    isSaved(id: string): boolean {
      return this.savedIds().includes(id);
    }
     toggleTheme() {
      this.theme.update(t => t === 'light' ? 'dark' : 'light');
    }
}
