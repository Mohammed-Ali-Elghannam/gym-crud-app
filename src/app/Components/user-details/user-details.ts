import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../../core/Services/api';
import { MatIconModule } from '@angular/material/icon';
import { User } from '../../core/Models/user.model';
import { MatButtonModule } from '@angular/material/button';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';



@Component({
  selector: 'app-user-details',
  imports: [MatCardModule, MatIconModule, MatButtonModule, RouterLink],
  templateUrl: './user-details.html',
  styleUrl: './user-details.scss'
})
export class UserDetails implements OnInit {

  user!: User | undefined;
  userId!: number;
  users: User[] = [];
  //readonly dialog = inject(MatDialog);


  constructor(
    private activatedRoute: ActivatedRoute,
    private _apiService: ApiService,
    private router: Router,
    private toaster: ToastrService,
    private dialog: MatDialog,


  ) { }
  ngOnInit(): void {
    this.activatedRoute.params.subscribe({
      next: (res: any) => {
        this.userId = res['id'];
        this.getUserById(this.userId.toString());
      }
    });
  }

  getUserById(userId: string) {
    const usersData = localStorage.getItem('TraineesData');

    if (!usersData) {
      console.error('No trainees data in localStorage');
      return;
    }

    this.users = JSON.parse(usersData);

    this.user = this.users.find((u: User) => u.id === userId);
    console.log('userdate',this.user);

    if (!this.user) {
      console.error('User not found with id:', userId);
    }
  }

  // getUserById(id: number) {
  //   this._apiService.getSpecUser(id).subscribe({
  //     next: (res:any) => {
  //       this.user = res;
  //       console.log("data for update", res)
  //     },
  //     error: (err) => console.error(err)
  //   });

  // }

  onEdit(id: string) {
    this.router.navigate(['update-user', id]);
  };

  // onDelete(id: any) {
  //   if (confirm("Are you sure to delete ?")) {
  //     this._apiService.deleteUser(id).subscribe({
  //       next: (res) => {
  //         this.toaster.success('User deleted successfully!', 'Success');
  //         console.log(res);
  //         this.router.navigate(['users-list']);
  //       }
  //     });
  //   }
  // };

  // openDialog() {
  //   const dialogRef = this.dialog.open(ConfirmDialog);

  //   dialogRef.afterClosed().subscribe(result => {
  //     console.log(`Dialog result: ${result}`);
  //   });
  // };

  onDelete(id: any) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '350px',
      data: {
        title: 'Delete User',
        message: 'Are you sure you want to delete this user?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'confirm') {
        this.users = this.users.filter((user: User) => user.id !== id);
        localStorage.setItem('TraineesData', JSON.stringify(this.users));
        this.toaster.success('User deleted successfully!', 'Success');
        this.router.navigate(['users-list']);
        // this._apiService.deleteUser(id).subscribe({
        //   next: (res) => {
        //     this.toaster.success('User deleted successfully!', 'Success');
        //     this.router.navigate(['users-list']);
        //   },
        //   error: () => this.toaster.error('Failed to delete user', 'Error')
        // });
      }
    });
  }

}
