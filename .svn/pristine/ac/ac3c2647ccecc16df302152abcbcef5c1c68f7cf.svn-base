import { Component, OnInit, OnDestroy, ViewChild, ElementRef, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MenuService, MenuViewModel } from 'src/app/services/menu.service';
import { SessionTimeoutService } from 'src/app/services/session-timeout.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { NotificationService } from '../../services/notification.service';
import { formatDistanceToNow } from 'date-fns';

@Component({
  selector: 'app-master',
  templateUrl: './master.component.html',
  styleUrls: ['./master.component.css']
})
export class MasterComponent implements OnInit, OnDestroy {
  menus: MenuViewModel[] = [];

  constructor(
    private menuService: MenuService,
    private toastr: ToastrService,
    private router: Router,
    private sessionTimeOut: SessionTimeoutService,
    private http: HttpClient,
    private notificationService: NotificationService,
  ) { }

  private destroy$ = new Subject<void>();

  private session = JSON.parse(sessionStorage.getItem('AppSession') || '[]');

  apiUrl = environment.apiUrl;

  user_Name = this.session.name;

  grievances_count: number = 0;

  // checkForGrievanceNotification(): void {
  //   const toast = document.querySelector('.toast-notification') as HTMLElement | null;
  //   const bellDot = document.querySelector('.bellDot') as HTMLElement | null;
  //   const bellIcon = document.querySelector('.fa-bell') as HTMLElement | null;

  //   if (!toast || !bellDot || !bellIcon) {
  //     console.warn('Toast or bell elements not found.');
  //     return;
  //   }

  //   const hasSeenToast = sessionStorage.getItem('grievanceToastSeen');

  //   this.http.get(`${this.apiUrl}/app/grievance/notifications/assigned-count-check/${this.session.userId}`)
  //     .subscribe((res: any) => {
  //       const hasNew = res.data.hasNewGrievance;
  //       this.grievances_count = hasNew;

  //       if (hasNew && hasSeenToast !== 'true') {
  //         toast.style.display = 'block';
  //         bellDot.style.display = 'block';
  //       } else if (hasNew) {
  //         toast.style.display = 'none';
  //         bellDot.style.display = 'block';
  //       } else {
  //         toast.style.display = 'none';
  //         bellDot.style.display = 'none';
  //       }
  //     });

  //   // Remove previous click handler to avoid duplicates
  //   bellIcon.replaceWith(bellIcon.cloneNode(true));
  //   const newBellIcon = document.querySelector('.fa-bell') as HTMLElement;

  //   newBellIcon?.addEventListener('click', () => {
  //     if (toast.style.display === 'none') {
  //       toast.style.display = 'block';
  //       // bellDot.style.display = 'block';
  //     } else {
  //       toast.style.display = 'none';
  //     }
  //   });
  // }


  // markGrievanceAsRead(): void {
  //   const toast = document.getElementById('notificationToast') as HTMLElement;
  //   const bellDot = document.getElementById('bellDot') as HTMLElement;

  //   toast.style.display = 'none';
  //   bellDot.style.display = 'none';

  //   // Set the toast as seen for this session
  //   sessionStorage.setItem('grievanceToastSeen', 'true');
  // }

  ngOnInit(): void {
    // debugger;
    this.menuService.onMenuReady()
      .pipe(takeUntil(this.destroy$))
      .subscribe((ready) => {
        if (ready) {
          this.menus = this.menuService.getMenuList()
            .sort((a, b) => a.orderNo - b.orderNo);
            console.log('Menu List from Service:', this.menus);
          // console.log('MENU MASTER: ', this.menus);
        }
      });

    // this.checkForGrievanceNotification();
    // console.log('session', sessionStorage);

    this.getGrievanceNotificationBell();


    // Subscribe to child triggers
    // this.notificationService.refreshNotifications$
    //   .subscribe(() => {
    //     this.checkForGrievanceNotification();
    //   });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }


  // loadMenuFromDb(): void {
  //   this.menuService.getMenus()
  //     .subscribe({
  //       next: data => {
  //         this.menus = data.sort((a, b) => a.orderNo - b.orderNo)

  //         // Store globally in service
  //         this.menuService.setMenuList(this.menus);
  //       },
  //       error: error => {
  //         console.error(error);
  //       }
  //     });
  // }

  // ngOnInit(): void {
  // if (this.menuService.getMenuList().length === 0) {
  //   this.menuService.getMenus().subscribe({
  //     next: data => {
  //       this.menus = data.sort((a, b) => a.orderNo - b.orderNo);
  //       this.menuService.setMenuList(this.menus);
  //       // console.log('menus at master if: ', this.menus);
  //     },
  //     error: error => {
  //       console.error(error);
  //     }
  //   });
  // } else {
  //   this.menus = this.menuService.getMenuList();
  //   // console.log('menus at master else: ', this.menus);
  // }
  // }

  handleOnLogout(): any {
    localStorage.clear();
    sessionStorage.clear();
    this.menuService.clearMenuList();
    this.sessionTimeOut.stopWatching();
    this.toastr.success('You have been logged out.');
    this.router.navigate(['/login']);
  }

  // Notifications work
  // notifications = [
  //   { message: "🆕 New Grievance Ticket Created!", time: "Just now" },
  //   { message: "📌 You have a ticket to assign!", time: "5 minutes ago" },
  //   { message: "📬 Ticket assigned to you", time: "10 minutes ago" }
  // ];

  notifications: any[] = [];
  notificationUnreadCount = 0;
  showNotificationPanel = false;
  hasNotifications = false;

  getGrievanceNotificationBell(): void {
    const { userId, userTypeId } = this.session;

    this.notificationService.getUserNotifications(userId, userTypeId).subscribe({
      next: (res) => {
        this.notifications = (res.data ?? res).map((n: any) => ({
          ...n,
          timeAgo: this.getTimeAgo(n.createdOn)
        }));

        this.getGrievanceNotificationsCount();

        if (this.notificationUnreadCount > 0) {
          this.showNotificationPanel = true;
        }
      },
      error: (err) => console.error('Failed to fetch notifications', err)
    });
  }

  getGrievanceNotificationsCount(): void {
    this.notificationUnreadCount = this.notifications
      .filter((n: { isRead: boolean }) => !n.isRead).length;
  }

  getTimeAgo(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((+now - +date) / 1000);

    if (seconds < 60) return `${seconds} seconds ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    return `${days} days ago`;
  }


  toggleNotificationPanel() {
    this.showNotificationPanel = !this.showNotificationPanel;
    // console.log(this.showNotificationPanel);
  }

  @ViewChild('notificationPanel') notificationPanel!: ElementRef;

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: MouseEvent) {
    const clickedInside = this.notificationPanel?.nativeElement.contains(event.target);
    const bellClicked = (event.target as HTMLElement).closest('.notification-bell');

    if (!clickedInside && !bellClicked) {
      this.showNotificationPanel = false;
    }
  }

  clearNotifications() {
    const { userId, userTypeId } = this.session;

    this.notificationService.markAllAsRead(userId, userTypeId).subscribe(() => {
      this.notifications = this.notifications.map(n => ({
        ...n,
        isRead: true
      }));

      this.getGrievanceNotificationsCount();

    });
  }


  handleNotificationClick(note: any): void {
  if (!note.isRead) {
    this.notificationService.markAsRead(note.id).subscribe({
      next: () => {
        note.isRead = true;
        this.getGrievanceNotificationsCount();

        if (note.redirectUrl) {
          this.router.navigateByUrl('home/' + note.redirectUrl);
          this.showNotificationPanel = false;
        }
      },
      error: (err) => console.error('Failed to mark as read', err)
    });
  }
}

}



