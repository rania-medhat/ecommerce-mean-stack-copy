import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Report } from '../../Core/services/report';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

constructor(private _report:Report){}

report!: any;

ngOnInit() {
  this._report.getReport().subscribe(res => {
    this.report = res.data[0];
  });
}

getReport(){
this._report.getReport('2025-01-01','2025-01-31').subscribe({
next:(res)=>{
  //report
console.log(res.data[0]);
},
error:(err)=>{
  //error
 console.log(err)
},
complete:()=>{
console.log('done');

}
})

}
}
