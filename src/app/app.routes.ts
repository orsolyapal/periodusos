/*
* File: app.routes.ts
* Author: Pál Orsolya
* Copyright: 2026, Pál Orsolya
* Group: II-E
* Date: 2026-12-01
* Github: https://github.com/orsolyapal/
* Licenc: MIT
*/

import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { ElementComponent } from './element-component/element-component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'home', component: HomeComponent},
    {path: 'about', component: AboutComponent},
    {path: 'element', component: ElementComponent}
];
