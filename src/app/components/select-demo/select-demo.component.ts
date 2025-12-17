import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

// import { Demo } from './../../models/demo.model';
// import { DemoDataService } from '../../services/demo-data.service';

@Component({
  selector: 'app-select-demo',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './select-demo.component.html',
  styleUrls: ['./select-demo.component.css']
})
export class SelectDemoComponent implements OnInit {

  // demos!: Demo[ ];
  //currentDemo: Demo = {};
  //currentIndex = -1;
  //demoName = '';
  search!: string;

  constructor(
    // private demoDataService: DemoDataService
  ) {}

  ngOnInit(): void {
    // this.retrieveDemos();
  }

  retrieveDemos(): void {
    // this.demoDataService.getAll().subscribe({
    //   next: (data) => {
    //     this.demos = data;
    //     console.log(data);
    //   },
    //   error: (e) => console.error(e)
    // });
  }

}
