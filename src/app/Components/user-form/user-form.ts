import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';
import { MatAnchor } from "@angular/material/button";
import { ApiService } from '../../core/Services/api';
import { HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../core/Models/user.model';
import { ToastrService } from 'ngx-toastr';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-user-form',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatIconModule,
    FormsModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule,
    MatAnchor,

  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss'
})
export class UserForm implements OnInit {


  favoriteSeason!: string;
  options: string[] = ['Yes', 'No'];
  genders: string[] = ['Male', 'Female'];
  packages: string[] = ["Monthly", "Quarterly", "Half-Yearly", "Yearly"];
  importantList: string[] = [
    "Toxic Fat Reduction",
    "Energy and Endurance",
    "Building Lean Muscle ",
    "Healthier Digestive System",
    "Sugar Craving Body",
    "Fitness"
  ];

  userForm!: FormGroup;
  updatedId!: string;
  isUpdated: boolean = false;
  selectedFileName: string = '';
  base64Image: string = '';
  users: User[] = [];


  constructor(
    private fb: FormBuilder,
    private _apiService: ApiService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.getUsers();

    this.userForm = this.fb.group({
      image: [""],
      firstName: [""],
      lastName: [""],
      email: [""],
      phone: [""],
      weight: [""],
      height: "",
      bmi: [""],
      bmiResult: [""],
      gender: [""],
      requireTrineer: [""],
      package: [""],
      important: [""],
      enquiryDate: [""],
      beenGymBefore: [""]

    });

    this.userForm.controls['height'].valueChanges.subscribe(res => {
      this.calculateBmi(res);

    });

    this.activatedRoute.params.subscribe({
      next: (res: any) => {
        this.updatedId = res['id'];

        if (this.updatedId) {

          this.isUpdated = true;
          const user = this.users.find(u => u.id === this.updatedId);
          if(user){
            this.fillFormToUpdate(user);
          }
          
          // this._apiService.getSpecUser(this.updatedId).subscribe({
          //   next: (res) => {
          //     this.isUpdated = true;
          //     console.log("data for update", res)
          //     this.fillFormToUpdate(res);
          //   }
          // });
        }
      }
    });
  }

  getUsers() {
    const usersData = localStorage.getItem('TraineesData');
    if (usersData !== null) {
      this.users = JSON.parse(usersData);
      return;
    }
  };

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    this.selectedFileName = file.name;

    const reader = new FileReader();
    reader.onload = () => {
      this.base64Image = reader.result as string;
      this.userForm.patchValue({ image: this.base64Image });
    };
    reader.readAsDataURL(file);
  }

  calculateBmi(heightval: number) {
    const weight: number = this.userForm.value.weight;
    const height: number = heightval;
    if(!weight || !height ){
      const bmi: number =  0;
      return;
    }
    const bmi: number = +(weight / (height * height)).toFixed(2);
    this.userForm.controls['bmi'].patchValue(bmi);

   
      switch (true) {
      case bmi < 18.5:
        this.userForm.controls['bmiResult'].patchValue('Under-Weight');
        break;

      case (bmi >= 18.5 && bmi < 25):
        this.userForm.controls['bmiResult'].patchValue('Normal');
        break;

      case (bmi >= 25 && bmi < 30):
        this.userForm.controls['bmiResult'].patchValue('Over-Weight');
        break;

      default:
        this.userForm.controls['bmiResult'].patchValue('Obese');
        break;
    }
    

  };

  onSubmit() {
    // this._apiService.addUser(this.userForm.value).subscribe({
    //   next: res => {
    //     console.log(res);
    //     this.toastr.success('User added successfully!', 'Success');
    //     this.userForm.reset();
    //   }
    // })
    const newUser = { ...this.userForm.value, id: this.generateId() };
    this.users.push(newUser);
    localStorage.setItem('TraineesData', JSON.stringify(this.users));
    this.toastr.success('User added successfully!', 'Success');
    this.userForm.reset();
  };

  generateId(): string {
    return crypto.randomUUID();
  }

  onUpdate() {
    const updateduser = this.userForm.value;
    const userIndex = this.users.findIndex(user => user.id === this.updatedId);
    if (userIndex === -1) {
      this.toastr.error('Error User Not Found', 'ERROR')
      console.error('user not found');
      return;
    }

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updateduser
    }
    this.toastr.success('User Updated Successfully', 'SUCCESS');
    this.userForm.reset();
    this.router.navigate(['users-list']);
    localStorage.setItem('TraineesData', JSON.stringify(this.users));
    // this._apiService.updateUser(this.userForm.value, this.updatedId).subscribe({
    //   next: (res) => {
    //     console.log("data after update", res);
    //     this.toastr.success('User updated successfully!', 'Success');
    //     this.userForm.reset();
    //     this.router.navigate(['users-list']);
    //   }
    // })
  }

  onCancelUpdate(){
    this.router.navigate(['users-list']);
    this.userForm.reset();
  }

  fillFormToUpdate(user: User) {
    this.userForm.setValue({
      image: user.image || '',
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      weight: user.weight,
      height: user.height,
      bmi: user.bmi,
      bmiResult: user.bmiResult,
      gender: user.gender,
      package: user.package,
      requireTrineer: user.requireTrineer,
      important: user.important,
      enquiryDate: user.enquiryDate,
      beenGymBefore: user.beenGymBefore,

    })
  }

}
