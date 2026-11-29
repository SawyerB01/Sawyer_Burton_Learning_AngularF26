import { Injectable, signal, effect } from '@angular/core';

@Injectable({
providedIn: 'root'
})

export class Saved {
    private readonly storageKey = 'savedMusic';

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
    }

    toggle(id: string) {
        this.savedIds.update(ids =>
            ids.includes(id) ? ids.filter(x => x !==id) : [...ids, id]
        );
    }

    isSaved(id: string): boolean {
        return this.savedIds().includes(id);
    }
}
