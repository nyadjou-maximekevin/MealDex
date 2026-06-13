import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ChefListComponent } from './chef-list/chef-list.component';
import { ChefDetailComponent } from './chef-detail/chef-detail.component';
import { ChefFormComponent } from './chef-form/chef-form.component';
import { ChefAddComponent } from './chef-add/chef-add.component';
import { ChefEditComponent } from './chef-edit/chef-edit.component';

import { NiveauPipe } from '../core/pipes/niveau.pipe';
import { FiltreChefsPipe } from '../core/pipes/filtre-chefs.pipe';
import { TriExperiencePipe } from '../core/pipes/tri-experience.pipe';
import { SharedModule } from '../shared/shared.module';

import { authGuard } from '../core/guards/auth.guard';

const chefsRoutes: Routes = [
  { path: 'chefs', component: ChefListComponent, canActivate: [authGuard] },
  { path: 'chef/add', component: ChefAddComponent, canActivate: [authGuard] },
  { path: 'chef/:id/edit', component: ChefEditComponent, canActivate: [authGuard] },
  { path: 'chef/:id', component: ChefDetailComponent, canActivate: [authGuard] },
];

@NgModule({
  declarations: [
    ChefListComponent,
    ChefDetailComponent,
    ChefFormComponent,
    ChefAddComponent,
    ChefEditComponent,
    NiveauPipe,
    FiltreChefsPipe,
    TriExperiencePipe,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(chefsRoutes),
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
  ]
})
export class ChefsModule { }
