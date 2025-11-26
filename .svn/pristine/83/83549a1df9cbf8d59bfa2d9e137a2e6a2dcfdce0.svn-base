import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MenuService } from './menu.service';

@Injectable({
  providedIn: 'root'
})
export class SessionTimeoutService {
  timeoutMinutes = 180;
  timeout: any;
  countdownInterval: any;
  countdownSeconds!: number;
  events = ['mousemove', 'keydown', 'click'];

  // Store bound method
  private boundResetTimeout: any;
  private isWatching = false;

  constructor(
    private router: Router,
    private ngZone: NgZone,
    private toastr: ToastrService,
    private menuService: MenuService,
  ) {
    this.boundResetTimeout = this.resetTimeout.bind(this);
  }

  startWatching(): void {
    if (this.isWatching) return;
    this.isWatching = true;
    this.resetTimeout();
    this.events.forEach(event =>
      window.addEventListener(event, this.boundResetTimeout)
    );
  }

  stopWatching(): void {
    if (!this.isWatching) return;
    this.isWatching = false;
    clearTimeout(this.timeout);
    clearInterval(this.countdownInterval);
    this.events.forEach(event =>
      window.removeEventListener(event, this.boundResetTimeout)
    );
  }

  // resetTimeout(): void {
  //   clearTimeout(this.timeout);
  //   clearInterval(this.countdownInterval);

  //   this.countdownSeconds = this.timeoutMinutes * 60;
  //   // this.startCountdown();

  //   this.timeout = setTimeout(() => {
  //     this.logout();
  //   }, this.countdownSeconds * 1000);
  // }

  resetTimeout(): void {
    clearTimeout(this.timeout);
    clearInterval(this.countdownInterval);

    this.countdownSeconds = this.timeoutMinutes * 60;

    this.timeout = setTimeout(() => {
      this.confirmAndLogout(); // user just sees OK
    }, this.countdownSeconds * 1000);
  }

  startCountdown(): void {
    this.countdownInterval = setInterval(() => {
      this.countdownSeconds--;
      console.log(`Session expires in ${this.countdownSeconds}s`);

      if (this.countdownSeconds <= 0) {
        clearInterval(this.countdownInterval);
      }
    }, 1000);
  }

  confirmAndLogout(): void {
    this.ngZone.run(() => {
      alert('Your session has expired. Click OK to continue.');
      this.logout(); // no cancel option — always logs out
    });
  }

  logout(): void {
    localStorage.clear();
    sessionStorage.clear();
    this.menuService.clearMenuList();
    this.stopWatching();
    this.toastr.warning('Session expired. You have been logged out.');

    this.ngZone.run(() => {
      window.location.href = '/login'; // <-- FULL PAGE RELOAD
    });
  }

}
