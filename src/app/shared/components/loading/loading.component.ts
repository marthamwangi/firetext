import {Component, inject, Input, OnInit} from '@angular/core';
import {RouteConfigLoadEnd, RouteConfigLoadStart, Router} from '@angular/router';
import {tap} from 'rxjs/operators';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {AsyncPipe} from '@angular/common';
import { LoadingService } from './loading.service';

@Component({
    selector: 'app-loading',
    templateUrl: './loading.component.html',
    styleUrls: ['./loading.component.scss'],
    imports: [MatProgressSpinnerModule, AsyncPipe]
})
export class LoadingComponent implements OnInit {
  private router = inject(Router);
  loadingService = inject(LoadingService);
  loading$ = this.loadingService.loading$;
  @Input()
  detectLazyLoading = false;
  
  ngOnInit() {

    if (this.detectLazyLoading) {
      this.router.events
        .pipe(
          tap(event => {
            if (event instanceof RouteConfigLoadStart) {
              this.loadingService.loadingOn();
            } else if (event instanceof RouteConfigLoadEnd) {
                this.loadingService.loadingOff();
            }
          })
        )
        .subscribe();
    }

  }

}
