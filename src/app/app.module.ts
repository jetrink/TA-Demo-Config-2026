import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { TopnavComponent } from './components/topnav/topnav.component';

// import { Routes, RouterModule } from '@angular/router';
// import { FormsModule, ReactiveFormsModule  } from '@angular/forms';
// import { HttpClientModule } from '@angular/common/http';
// import { MyDatePickerModule } from 'mydatepicker';
// import {NgbModule} from '@ng-bootstrap/ng-bootstrap';

// import { HomeModule } from './components/home/home.module';
// import { MyCommonModule } from './components/common/common.module';
// import { AppRoutingModule } from './app-routing.module';
// import { AppRouting } from './app-routing.module';

// import { AuthGuard } from './_guards/auth.guard';
// import { CanDeactivateGuard } from './_guards/can-deactivate.guard';

// import { AppComponent } from './app.component';
// import { LoginComponent } from './components/login/login.component';

// import { SelectDemoComponent } from './components/select-demo/select-demo.component';
// import { RegisterComponent } from './register/register.component';
// import { AddTutorialComponent } from './components/add-tutorial/add-tutorial.component';
// import { TutorialDetailsComponent } from './components/tutorial-details/tutorial-details.component';
// import { TutorialsListComponent } from './components/tutorials-list/tutorials-list.component';

// import { DemoNameFilter } from './components/select-demo/select-demo.pipe';

// import { environment } from '../environments/environment';

@NgModule({
  declarations: [
    AppComponent,
    // DemoNameFilter,
    // LoginComponent,
    // SelectDemoComponent,
    // TopNavComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    TopnavComponent
    // AppRouting,    
    // FormsModule,
    // HttpClientModule,
    // HomeModule,
    // MyCommonModule,
    // RouterModule
    // NgbModule
    // MyDatePickerModule,
  ],
  providers: [
    //AuthGuard,
    //CanDeactivateGuard,
    //AuthenticationService,
    //DemoDataService,
    //DialogService,
    //{ provide: 'api', useValue: environment.api }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
