import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Saved } from '../services/saved';
import { Music } from '../services/music';
import { musicGlossary } from '../../models/File_01';

@Component({
  imports: [RouterLink],
  selector: 'app-music-saved',
  styleUrl: './music-saved.css',
  templateUrl: './music-saved.html',
  standalone: true
})
export class MusicSaved {
  private savedService = inject(Saved);
  private musicSerivce = inject(Music);

  savedItems = computed(() => {
    const ids = this.savedService.saved();
    const all = this.musicSerivce.music();

return ids
      .map(id => all.find(item => item.id === id))
      .filter((item): item is musicGlossary => item !== undefined);
  });
}
