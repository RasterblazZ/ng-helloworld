import { Routes } from '@angular/router';
import { Usuarios } from './usuarios/usuarios';

export const routes: Routes = [
    {
        path: '',
        component: Usuarios
    },
    {
        path: 'home',
        component: Usuarios
    },
    {
        path: 'usuarios',
        component: Usuarios
    }
];
