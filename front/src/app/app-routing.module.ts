import {NgModule} from '@angular/core';
import {RouterModule,Routes} from '@angular/router';
import {AboutComponent} from './about/about.component';
import {ContactComponent} from './contact/contact.component'; 
import {AjouterClientComponent} from './register/register.component'; 
import {LoginComponent} from './login/login.component'; 
import {HomeComponent} from './home/home.component';
import {ProduitComponent} from './produit/produit.component';
import {ReservationComponent} from './reservation/reservation.component';
import { AuthGuard } from './service/Auth.service';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path:'contact',component: ContactComponent }, 
  { path:'register',component: AjouterClientComponent },
  { path:'login',component: LoginComponent }, 
  { path:'about',component: AboutComponent },
  {path:'produit',component:ProduitComponent},
  {path:'home',component:HomeComponent},
  {path:'reservation',component:ReservationComponent,canActivate:[AuthGuard]},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
