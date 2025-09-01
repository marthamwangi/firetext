import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable, of} from 'rxjs';
import {delay, finalize, switchMap, tap} from 'rxjs/operators';


@Injectable({
  providedIn: "root"
})
export class LoadingService {

  private loadingSubject = new BehaviorSubject<boolean>(false);

  loading$: Observable<boolean> = this.loadingSubject.asObservable();

  loadingOn() {
    this.loadingSubject.next(true);
  }

  loadingOff() {
    setTimeout(() => {
      this.loadingSubject.next(false);
    },100);
}
}
