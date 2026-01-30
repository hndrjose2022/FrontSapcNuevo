import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainRoutingModule } from './main/main.routing';

const routes: Routes = [{ path: '', redirectTo: 'login', pathMatch: 'full' }];

@NgModule({
  imports: [
    MainRoutingModule,
    RouterModule.forRoot(routes, {useHash: true})],
  
  exports: [RouterModule]
})
export class AppRoutingModule { }
