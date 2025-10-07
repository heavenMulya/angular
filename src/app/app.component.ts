import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent} from './component/navbar/navbar.component'
import {SidebarComponent} from './component/sidebar/sidebar.component'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,SidebarComponent,NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
   standalone: true,
})

export class AppComponent {
  title = 'Admin Dashboard';
  message = 'Welcome to Angular data binding!';
 
}

