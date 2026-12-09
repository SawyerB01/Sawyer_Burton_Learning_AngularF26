import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MusicList } from './music-list/music-list';
import { EditGuardService } from './services/edit-guard';
import { editGuard } from './services/edit.guard';
import { LoadingService } from './services/loading';
import { ErrorService } from './services/error';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { map } from 'rxjs/operators';



@Component({
  imports: [RouterOutlet, MusicList, MatToolbarModule, MatButtonModule, RouterLink, MatSidenavModule, MatListModule, MatIconModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
private breakpointObserver = inject(BreakpointObserver);

  isHandset = toSignal(
this.breakpointObserver.observe(Breakpoints.Handset)
      .pipe(map(result => result.matches)),
    { initialValue: false }
    );

    
  guardService = inject(EditGuardService);
  loadingService = inject(LoadingService);
  errorService = inject(ErrorService);
}