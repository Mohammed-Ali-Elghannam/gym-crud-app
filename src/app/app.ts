import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './Components/nav-bar/nav-bar';
import { ApiService } from './core/Services/api';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  ngOnInit(): void {
   this.getUsers()
  }
  protected title = 'crud-fitness-app';
  apiService = inject(ApiService);


  getUsers(){
    const usersData = localStorage.getItem('TraineesData');
    if (usersData !== null) {
      return;
    }
    this.apiService.getUsers().subscribe({
      next: (res: any) => {
        localStorage.setItem('TraineesData', JSON.stringify(res.enquiry));
      },
      error: (err: any) => {
        console.error('API error:', err);
      }
    })
  }
}
