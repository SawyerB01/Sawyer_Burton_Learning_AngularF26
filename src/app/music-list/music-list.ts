import { Component, inject } from '@angular/core';
import { MusicListItem } from '../music-list-item/music-list-item';
import { ContentEvent } from '../music-list-item/music-list-item';
import { Music } from '../services/music'; 
import { APP_CONFIG } from '../../models/app-config';
import { TitleCasePipe, UpperCasePipe, SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Saved } from '../services/saved';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  imports: [MusicListItem, TitleCasePipe, UpperCasePipe, SlicePipe, RouterLink, MatProgressBarModule],
  selector: 'app-music-list',
  styleUrl: './music-list.css',
  templateUrl: './music-list.html',
  
})
export class MusicList{
  musicService = inject(Music);
  savedService = inject(Saved);
  private config = inject(APP_CONFIG);
  
readonly apiBaseUrl = this.config.apiBaseUrl;


handleItemClick(event: ContentEvent){{
  this.musicService.removeMusic(event.id);
}}

}



