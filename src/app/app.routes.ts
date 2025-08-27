import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { Index } from './pages/index';
import { List } from './pages/list/list';
import { AuthGuard } from './service/auth-guard';

export const routes: Routes = [
    {path : '' , component: Main},
    {path : 'index' , component: Index,canActivate:[AuthGuard]},
    {path : 'list/:typeno',component : List ,canActivate:[AuthGuard]},
    { path: '**', redirectTo: '' ,component:Main}

];
