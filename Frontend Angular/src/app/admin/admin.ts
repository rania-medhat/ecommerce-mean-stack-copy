import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Shared/header/header';
import { Footer } from './Shared/footer/footer';

@Component({
  selector: 'app-admin',
  imports: [RouterOutlet,Header,Footer],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {

}
