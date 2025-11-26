import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { SessionTimeoutService } from './services/session-timeout.service';
import { MenuService } from './services/menu.service';
import { UserPermissionService } from './services/user-permission.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  constructor(
    private router: Router,
    private sessionTimeoutService: SessionTimeoutService,
    private menuService: MenuService,
    private userMenuPermission:  UserPermissionService,
    
  ) { }

  // private counter: number=0;

  ngOnInit(): void {
    // Called once at app load
    this.manageSession();

    // Also check on every route change
    // this.router.events.subscribe(event => {
    //   if (event instanceof NavigationEnd) {
    //     this.manageSession();
    //   }
    // });

  }

  manageSession(): void {
  const session = sessionStorage.getItem("AppSession");
  
  if (session) {
    try {
      // console.log('Number of Times App is hit: ', ++this.counter);
      const user = JSON.parse(session);
      
      if (user && user.userId && user.userTypeId) {
        this.menuService.initMenu();
        this.userMenuPermission.onInInitPermissions(user.userTypeId, user.userId);
        this.sessionTimeoutService.startWatching();
      } else {
        this.sessionTimeoutService.stopWatching();
      }

    } catch (e) {
      console.error("Invalid session data:", e);
      this.sessionTimeoutService.stopWatching();
    }
  } else {
    this.sessionTimeoutService.stopWatching();
  }
}

}
