import { Injectable } from '@angular/core';
import { CanActivate, CanLoad, Route, UrlSegment, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    constructor(private authService: AuthService, private router: Router) { }

    canActivate(): boolean {
        return this.checkAccess();
    }

    canLoad(route: Route, segments: UrlSegment[]): boolean {
        return this.checkAccess();
    }

    private checkAccess(): boolean {
        const isLoggedIn = this.authService.isLoggedIn();

        if (!isLoggedIn) {
            this.router.navigate(['/login']);
            return false;
        }

        return true;
    }
}
