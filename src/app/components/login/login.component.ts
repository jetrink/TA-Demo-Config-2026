import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

// import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
// import { AuthService } from '../_services/index';
// import { AuthenticationService } from '../_services/index';
// import { AuthGuard } from '../_guards/auth.guard';
// import { UserEntry } from '../_interface/user-entry';
// import { Observable, throwError } from 'rxjs';
// import { catchError, retry } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  // message: string;
  // model: any = {};
  // loading = false;
  // returnUrl!: string;

  // // userEntry!: UserEntry[];
  // @ViewChild('f') form: any;

  constructor(
  //   public authService: AuthenticationService,
  //   //private authenticationService: AuthenticationService,
  //   private route: ActivatedRoute,
  //   private authGuard: AuthGuard,
  //   public router: Router
  ) {
    // this.message = this.getMessage();
  }

  ngOnInit() {
    //this.authService.logout();
    //this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '';
  }

  getMessage() {
    // return 'Logged ' + (this.authService.isUserLoggedIn ? 'in' : 'out');
  }

  ngAfterViewInit() {}

  // savlogin() {
  //   console.log('Login page username: ' + this.model.username);
  //   console.log('Login page password: ' + this.model.password);

  //   this.authService
  //     .login(this.model.username, this.model.password)
  //     .subscribe((data) => {
  //       console.log('Is Login Success: ' + data);

  //       if (data) {
  //         console.log('Is Login Router navigate: ');
  //         this.router.navigate(['/expenses']);
  //       } else {
  //         console.log('Is Login Router skipped: ');
  //         //console.error('An error occurred', error)
  //         this.form.reset();
  //         this.loading = false;
  //         alert('Wrong username and password. Try again');
  //       }
  //     });
  // }

    // login() {
  //   this.message = 'Trying to log in ...';

  //   this.loading = true;

  //   console.log("login.components login() started");
  //   console.log("login.components login() this.model.username:" + this.model.username);
  //   console.log("login.components login() this.model.password:" + this.model.password);

  //   this.authService.login(this.model.username, this.model.password)
  //   .subscribe(
  //     data => {
  //       if (this.authService.isUserLoggedIn) {
  //         console.log('login', data);
  //         console.log(this.returnUrl);
  //         this.authGuard.redirect();
  //       }
  //       else {
  //         this.form.reset();
  //         this.loading = false;
  //         alert('Wrong username and password. Try again');
  //       }

  //     },
  //     error => {
  //       this.form.reset();
  //       this.loading = false;
  //       alert('Wrong username and password. Try again');
  //     });
  // }

  // savlogin() {
  //   this.message = 'Trying to log in ...';

  //   this.loading = true;

  //   console.log("login.components login() started");
  //   console.log("login.components login() this.model.username:" + this.model.username);
  //   console.log("login.components login() this.model.password:" + this.model.password);

  //   this.authService.login(this.model.username, this.model.password)
  //     .subscribe({
  //       // The next value pushed in the stream
  //       next: () => {
  //         if (this.authService.isUserLoggedIn) {
  //           console.log('authService Login next: called.');
  //           //console.log(this.returnUrl);
  //           this.authGuard.redirect();
  //         }
  //         else {
  //           this.form.reset();
  //           this.loading = false;
  //           alert('Wrong username and password. Try again');
  //         }
  //       },
  //       // An Error Occurred in the stream
  //       error: (err:any) => {
  //         console.log('authService Login error has occurred ', JSON.stringify(err));
  //         this.form.reset();
  //         this.loading = false;
  //         alert('Wrong username and password. Try again');
  //       }
  //   });

  //   // RXJS subscribe scaffolding
  //   // this.dosomthing.function('something').subscribe({
  //   //   // The next value pushed in the stream
  //   //   next: (value: number) => {
  //   //      console.log(`${value} in the stream`);
  //   //   },
  //   //   // Observable is done emitting values, callback when complete
  //   //   complete: () => console.log('The stream has completed.'),
  //   //   // An Error Occurred in the stream
  //   //   error: (err:any) => {
  //   //      console.log('There was an error in the stream', JSON.stringify(err));
  //   //   }
  //   // });

  //   // this.authService.login(this.model.username, this.model.password)
  //   // .subscribe(
  //   //   data => {
  //   //     console.log('login', data);
  //   //     console.log(this.returnUrl);
  //   //     this.authGuard.redirect();
  //   //   },
  //   //   Error => {
  //   //     console.log(this.form);
  //   //     this.form.reset();
  //   //     this.loading = false;
  //   //     alert('Wrong username and password. Try again');
  //   //   });


  //   // this.authService
  //   //   .login(this.model.username, this.model.password)
  //   //   .subscribe(
  //   //     (data:UserEntry) => {
  //   //       console.log('login', data);
  //   //       console.log(this.returnUrl);
  //   //       this.authGuard.redirect();
  //   //     },
  //   //     (error:any) => {
  //   //       console.log(this.form);
  //   //       this.form.reset();
  //   //       this.loading = false;
  //   //       alert('Wrong username and password. Try again');
  //   //     }
  //   //   );

  //   // this.authService.login(this.model.username, this.model.password).subscribe({
  //   //   next: (data) => {
  //   //     this.authGuard.redirect();
  //   //   },
  //   //   error: (error) => {
  //   //     console.error('An error occurred', error);
  //   //     this.form.reset();
  //   //     this.loading = false;
  //   //     alert('Wrong username and password. Try again');
  //   //   },
  //   // });

  //   //   this.authService.login(this.model.username, this.model.password).subscribe(() => {
  //   //     this.message = this.getMessage();
  //   //     if (this.authService.isUserLoggedIn) {
  //   //       // Usually you would use the redirect URL from the auth service.
  //   //       // However to keep the example simple, we will always redirect to `/home`.
  //   //       const redirectUrl = '';
  //   //       //console.log(this.returnUrl);
  //   //       //this.authGuard.redirect();

  //   //       // Set our navigation extras object
  //   //       // that passes on our global query params and fragment
  //   //       const navigationExtras: NavigationExtras = {
  //   //         queryParamsHandling: 'preserve',
  //   //         preserveFragment: true
  //   //       };

  //   //       // Redirect the user
  //   //       //this.router.navigate([redirectUrl], navigationExtras);
  //   //       this.router.navigate(['']);
  //   //     }
  //   //     else {
  //   //       //this.form.reset();
  //   //       this.loading = false;
  //   //       alert('Wrong username and password. Try again');
  //   //     }
  //   //   });
  // }

  // logout() {
  //   this.authService.logout();
  //   this.message = this.getMessage();
  // }

  // // login() {
  // //   this.loading = true;

  // //   console.log('Login page username: ' + this.model.username);
  // //   console.log('Login page password: ' + this.model.password);

  // //   // this.authenticationService
  // //   //   .login(this.model.username, this.model.password)
  // //   //   .subscribe((data: UserEntry[]) => (this.userEntry = data));

  // //   this.authenticationService.login(this.model.username, this.model.password).subscribe(
  // //     {
  // //       next: x => {
  // //         console.log('The next vowel is: ', x)
  // //         console.log(this.returnUrl);
  // //         this.authGuard.redirect();
  // //       },
  // //       error: err => {
  // //         console.error('An error occurred', err)
  // //         this.form.reset();
  // //         this.loading = false;
  // //         alert('Wrong username and password. Try again');
  // //       },
  // //       complete: () => {
  // //         console.log('There are no more vowels.')
  // //       }
  // //     });
  // //     // {
  // //     //   next: (result: any) => {
  // //     //     console.log("next result: " + result);
  // //     //   },
  // //     //   error: (err: any) => {
  // //     //     console.log("err: " + err);
  // //     //     console.log(this.form);
  // //     //     this.form.reset();
  // //     //     this.loading = false;
  // //     //     alert('Wrong username and password. Try again');
  // //     //   },
  // //     //   complete: (data: any) => {
  // //     //     console.log('complete login', data);
  // //     //     console.log(this.returnUrl);
  // //     //     this.authGuard.redirect();
  // //     //   }
  // //     // }
  // //   //);

  // //   // .subscribe(
  // //   //   data => {
  // //   //     console.log('login', data);
  // //   //     console.log(this.returnUrl);
  // //   //     this.authGuard.redirect();
  // //   //   },
  // //   //   error => {
  // //   //     console.log(this.form);
  // //   //     this.form.reset();
  // //   //     this.loading = false;
  // //   //     alert('Wrong username and password. Try again');
  // //   //   });
  // // }

}
