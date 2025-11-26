import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  getCurrentUserRole(): string {
    const appSession = JSON.parse(sessionStorage.getItem('AppSession') || '{}');
    return appSession.userTypeId ?? '';
  }

  isLoggedIn(): boolean {
    const appSession = JSON.parse(sessionStorage.getItem('AppSession') || '{}');
    return !!appSession && !!appSession.userId; // Assuming userId is always present when logged in
  }


  // getCurrentUserRole(): string {
  //   const appSession = JSON.parse(sessionStorage.getItem('AppSession') || '[]');

  //   const roleType = appSession.userTypeId ?? '';

  //   return roleType
  // }
}
