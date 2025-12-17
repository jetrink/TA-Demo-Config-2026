import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { AuthenticationService } from '../_services';

@Component({
  selector: 'app-topnav',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './topnav.component.html',
  styleUrls: ['./topnav.component.css']
})
export class TopnavComponent implements OnInit {

  //user;

  constructor(
      // private service: AuthenticationService
  ) { }

  ngOnInit() {
  }

  ngDoCheck() {
    //this.user = this.service.user;
  }

}
