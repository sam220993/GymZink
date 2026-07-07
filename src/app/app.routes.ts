import { Routes } from '@angular/router';
import { Registro} from './registro/registro';
import { Login } from './login/login';

export const routes: Routes = [
  { path: 'registro', component: Registro },
  { path: 'login', component: Login },
  // Esta última línea hace que si entras a localhost:4200 sin nada más, te mande directo al registro
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];