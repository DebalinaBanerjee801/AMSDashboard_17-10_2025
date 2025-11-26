import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MenuPermission } from '../models/menu-permission.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserPermissionService {
  private apiUrl = environment.apiUrl;
  private permissions$ = new BehaviorSubject<MenuPermission[]>([]);

  constructor(private http: HttpClient) {}

  onInInitPermissions(userType: number, userId: number): void {
    this.loadPermissions(userType, userId);
  }

  loadPermissions(userTypeId: number, userId: number): void {
    this.http.get<MenuPermission[]>(`${this.apiUrl}/user/permission/${userTypeId}/${userId}`)
      .subscribe((data) => {
        this.permissions$.next(data);
        // console.log('Menu Permissions',data);
      });
  }

  // getPermissions(): Observable<MenuPermission[]> {
  //   return this.permissions$.asObservable();
  // }

  getPermissionForMenu(menuId: number): MenuPermission | undefined {
    return this.permissions$.getValue().find(p => p.menuId === menuId);
  }

  // #Region
  canEdit(menuId: number): boolean {
    return this.getPermissionForMenu(menuId)?.canEdit ?? false;
  }

  canDelete(menuId: number): boolean {
    return this.getPermissionForMenu(menuId)?.canDelete ?? false;
  }

  canView(menuId: number): boolean {
    return this.getPermissionForMenu(menuId)?.canView ?? false;
  }

  // #End Region
}
