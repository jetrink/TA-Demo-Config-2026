import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// import { AuthorizeGuard } from './_guards/index';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { SelectDemoComponent } from './components/select-demo/select-demo.component';

const routes: Routes = [
  {
    path: '',
    component: SelectDemoComponent,
    //canActivate: [AuthorizeGuard],
    children: [
      {
        path: '',
        component: HomeComponent,
        //canActivate: [AuthorizeGuard]
      }
    ]
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
