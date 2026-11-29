import { Routes, ActivatedRouteSnapshot } from "@angular/router";
import { inject } from "@angular/core";

import { MusicList } from "./music-list/music-list";

import { editGuard } from "./services/edit.guard";



export const routes: Routes = [
    { path: 'music', component: MusicList },


    { 
        path: 'music/add',
         loadComponent:() => import('./music-form/music-form').then(m => m.MusicForm),
        canActivate: [editGuard]
    },


    {
        path: 'music/edit/:id',
        loadComponent: () => import('./music-form/music-form').then(m => m.MusicForm),
        canActivate: [editGuard]
    },

 {
  path: 'music/saved',
  loadComponent: () => import('./music-saved/music-saved').then(m => m.MusicSaved)
},    
    {
path: 'music/:id',
        loadComponent: () => import('./music-detail/music-detail').then(m => m.MusicDetail)
    },
    { path: '', redirectTo: 'music', pathMatch: 'full'},

];
