import { Component, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { User } from '../../core/Models/user.model';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from "@angular/common";
import { MatIconButton } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-users-list',
  imports: [
    MatFormFieldModule, MatInputModule, FormsModule, DatePipe,
    ReactiveFormsModule, MatTableModule,
    MatFormFieldModule, MatPaginatorModule,
    MatSortModule,
    MatIconButton,
    RouterLink,
    MatIconModule,
  ],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss'
})
export class UsersList {

  public dataSource!: MatTableDataSource<User>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  public users: User[] = [];
  displayedColumns: string[] = [
    'id', 'firstName', 'lastName', 'email', 'phone',
    'bmiResult', 'gender', 'package', 'enquiryDate', 'actions'
  ];

  constructor(
    private router: Router,
    private toaster: ToastrService,
    private dialog: MatDialog,
  ) {
    this.getUsers()
  }

  getUsers() {
    // this._apiservice.getUsers().subscribe({
    //   next: (res: any) => {
    //     console.log("data", res);
    //     this.users = res.enquiry;
    //     this.dataSource = new MatTableDataSource<User>(this.users);
    //     this.dataSource.paginator = this.paginator;
    //     this.dataSource.sort = this.sort;
    //   }
    // })

    const usersData = localStorage.getItem('TraineesData');
    if (usersData !== null) {
      this.users = JSON.parse(usersData);
      this.dataSource = new MatTableDataSource<User>(this.users);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      return;
    }
  };

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  };

  onEdit(id: string) {
    this.router.navigate(['update-user', id]);
  };

  onDelete(id: string) {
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
        this.dataSource = new MatTableDataSource<User>(this.users);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        // this._apiservice.deleteUser(id).subscribe({
        //   next: (res) => {
        //     this.toaster.success('User deleted successfully!', 'Success');
        //     this.getUsers();
        //   },
        //   error: () => this.toaster.error('Failed to delete user', 'Error')
        // });
      }
    });
  }

}
