import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Observable, map, BehaviorSubject } from 'rxjs';
import { Menu } from '../models/menu.model';
import { environment } from 'src/environments/environment';
import { AuthService } from './auth.service';

export interface MenuViewModel extends Menu {
  svgIconSafe: SafeHtml;
  children?: MenuViewModel[]; 
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private apiUrl = environment.apiUrl;

  private menuList: MenuViewModel[] = []; // Globally Store at service.
  private menuReady$ = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    private sanitizer: DomSanitizer,
    private authService: AuthService
  ) { }

  onMenuReady(): Observable<boolean> {
    return this.menuReady$.asObservable();
  }

  initMenu(): void {
  this.getMenus().subscribe({
    next: menus => {
      const sortedMenus = menus.sort((a, b) => a.orderNo - b.orderNo);
      this.setMenuList(sortedMenus); // triggers .next(true)
    },
    error: err => {
      console.error('Failed to load menus on init:', err);
      this.menuReady$.next(false);
    }
  });
}

  getMenus(): Observable<MenuViewModel[]> {
    //debugger;
    const currentRole = this.authService.getCurrentUserRole();

    return this.http.get<MenuViewModel[]>(`${this.apiUrl}/Menu`).pipe(
      map(menus =>
        menus
          .filter(m =>
            m.isActive &&
            // m.isVisible &&
            m.roleAccess?.includes(currentRole)
          )
          .map(menu => ({
            ...menu,
            svgIconSafe: this.sanitizer.bypassSecurityTrustHtml(menu.svgIcon),
          }))
      )
    );
  }

  // setMenuList(menus: MenuViewModel[]) {
  //   this.menuList = menus;
  //   this.menuReady$.next(true);
  // }

  setMenuList(flatMenus: MenuViewModel[]) {
    //debugger;
    const menuMap = new Map<number, MenuViewModel>();
    const nestedMenus: MenuViewModel[] = [];

    // Initialize children and fill map
    flatMenus.forEach(menu => {
      menu.children = [];
      menuMap.set(menu.menuId, menu);
    });

    // Nest children
    flatMenus.forEach(menu => {
      if (menu.parentMenuId) {
        const parent = menuMap.get(menu.parentMenuId);
        if (parent) {
          parent.children!.push(menu);
        }
      } else {
        nestedMenus.push(menu);
      }
    });

  // Optional: Sort children and top-level by orderNo
  const sortMenus = (menus: MenuViewModel[]) => {
    menus.sort((a, b) => a.orderNo - b.orderNo);
    menus.forEach(m => {
      if (m.children) {
        sortMenus(m.children);
      }
    });
  };

  sortMenus(nestedMenus);

  this.menuList = nestedMenus;
  this.menuReady$.next(true);
}


  getMenuList(): MenuViewModel[] {
    return this.menuList;
  }


  getMenuByRoute(route: string): MenuViewModel | undefined {
    return this.menuList.find(m => m.routePath === route);
  }

  getCurrentMenuId(currRoute: string, ): number {
    
    const matchedMenu = this.getMenuByRoute(currRoute);
    let menuId = 0; //currRoute
    if (matchedMenu) {
      menuId = matchedMenu.menuId;
    } else {
      console.warn('No Menu found for route:', currRoute);
    }
    return menuId;
  }

  clearMenuList(): void {
    this.menuList = [];
    localStorage.removeItem('app_menus');

    // Reset ready flag
    this.menuReady$.next(false);
  }
}
