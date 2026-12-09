import { Component, input, output, inject} from '@angular/core';
import { musicGlossary } from '../../models/File_01';
import { RouterLink } from '@angular/router';
import {Music} from '../services/music';
import { TitleCasePipe, UpperCasePipe, SlicePipe } from '@angular/common';
import { TruncatePipe } from '../pipes/truncate-pipe';
import { GenreTypePipe } from '../pipes/genre-type-pipe';
import { Highlights } from '../directives/highlights';
import { AppConfirm } from '../directives/app-confirm';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar } from '@angular/material/snack-bar';

export interface ContentEvent {
  id: string;
  action: 'opened' | 'favourited';
}

@Component({
  imports: [
    RouterLink,
    TitleCasePipe,
    UpperCasePipe,
    SlicePipe, 
    TruncatePipe,
    GenreTypePipe,
    AppConfirm,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
  
      ],
  selector: 'app-music-list-item',
  styleUrl: './music-list-item.css',
  templateUrl: './music-list-item.html',

hostDirectives: [
  {
    directive: Highlights,
    inputs: ['appHighlight: highlightColor']
  }
],
})

export class MusicListItem {
  item = input.required<musicGlossary>();

 itemClicked = output<ContentEvent>();

 private musicService = inject(Music);

 private snackBar = inject(MatSnackBar);

onItemClick() {
  this.itemClicked.emit({
    id: this.item().id,
    action: 'opened'
  });
}

onDelete() {
  console.log('Deleting item with id:', this.item().id);
  this.musicService.removeMusic(this.item().id);
  this.snackBar.open('Station deleted', 'Close', { duration: 3000 });
}
}
