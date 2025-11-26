import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { AuthGuard } from './services/auth.guard';


const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full'},
  { path: 'login', component: LoginComponent },
  { 
    path: 'home', 
    loadChildren : ()=>import('./home/home.module').then((m)=>m.HomeModule),
    canLoad: [AuthGuard],
    canActivate: [AuthGuard]
  },
  { path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{onSameUrlNavigation:"reload",useHash:false})],
  // imports: [RouterModule.forRoot(routes,{onSameUrlNavigation:"reload",useHash:false})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
