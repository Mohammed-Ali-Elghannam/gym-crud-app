import { Routes } from '@angular/router';

export const routes: Routes = [
        {
                path:"",
                redirectTo:"user-form",
                pathMatch:"full"
        },
        {
                path:"user-form",
                loadComponent: ()=> import("./Components/user-form/user-form").then((c)=> c.UserForm)
        },
        {
                path:"update-user/:id",
                loadComponent: ()=> import("./Components/user-form/user-form").then((c)=> c.UserForm)
        },
        {
                path:"users-list",
                loadComponent: ()=> import("./Components/users-list/users-list").then((c)=> c.UsersList)
        },
        {
                path:"user-details/:id",
                loadComponent: ()=> import("./Components/user-details/user-details").then((c)=> c.UserDetails)
        },
        {
                path:"**",
                redirectTo:"user-form",
                pathMatch:"full"
        },
];
