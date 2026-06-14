import { inject } from '@angular/core';
import { CanMatchFn, Route, Router, UrlSegment } from '@angular/router';
import { AuthService } from '@auth/services/auth.service';
import { firstValueFrom } from 'rxjs';

export const IsAdminGuard: CanMatchFn = async (
    route: Route,
    segments: UrlSegment[]
) => {

    const authService = inject(AuthService);

    const isAuth = await firstValueFrom(authService.checkStatus());

    if (isAuth) {


        const isAdmin = authService.user()?.roles.includes("admin")

        console.log(isAdmin)

    }

    if (authService.isAdmin()) return true;

    return false;
}