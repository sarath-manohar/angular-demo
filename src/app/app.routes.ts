import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

export const routes: Routes = [
    {
        path:"",component:AppComponent,title:"app-component"
    },
    {
        path:"login",component:LoginComponent,title:"login-component"
    },
    {
        path:"dashboard",component:DashboardComponent,title:"dashboard-component"
    },
];
