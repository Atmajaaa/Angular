import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Services } from './pages/services/services';
import { Home } from './pages/home/home';
import { Cloud } from './pages/cloud/cloud';
import { Cyber } from './pages/cyber/cyber';
import { Data } from './pages/data/data';
import { Devops } from './pages/devops/devops';

export const routes: Routes = [
     {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'service',component:Services},
    {path:'cloud',component:Cloud},
    {path:'cyber',component:Cyber},
    {path:'data',component:Data},
    {path:'devops',component:Devops},
    
    
];
