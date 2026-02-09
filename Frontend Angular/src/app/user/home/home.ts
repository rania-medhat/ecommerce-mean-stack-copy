import { Component } from '@angular/core';
import { Category } from '../../Core/services/category';
import { pipe } from 'rxjs';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ICategory } from '../../Core/models/category';

@Component({
  selector: 'app-home',
  imports: [RouterLink,RouterLinkActive,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private _category:Category){}

    // mainCategories!: any;
mainCategories: ICategory[] = [];

ngOnInit() {
  this._category.getMainCategories().subscribe(res => {
    this.mainCategories = res.data as ICategory[];
  });
}

getMainCategories(){
  return this._category.getMainCategories().subscribe(res => {
    this.mainCategories = res.data as ICategory[];
    console.log(this.mainCategories);

  });
}
}
