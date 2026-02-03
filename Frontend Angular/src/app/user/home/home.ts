import { Component } from '@angular/core';
import { Category } from '../../Core/services/category';
import { pipe } from 'rxjs';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private _category:Category){}

    mainCategories!: any;

ngOnInit() {
  this._category.getMainCategories().subscribe(res => {
    this.mainCategories = res.data;
  });
}

getMainCategories(){
  return this._category.getMainCategories().subscribe(res => {
    this.mainCategories = res.data;
    console.log(this.mainCategories);
    
  });
}
}
