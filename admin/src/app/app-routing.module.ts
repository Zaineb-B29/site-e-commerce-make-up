import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AjouterAdminComponent } from './ajouter-admin/ajouter-admin.component';
import { LoginComponent } from './login/login.component';
import { ListeAdminComponent} from './liste-admin/liste-admin.component';
import { ListeClientComponent} from './liste-client/liste-client.component';
import { AjouterProduitComponent } from './ajouter-produit/ajouter-produit.component';
import { ListeContactComponent} from './liste-contact/liste-contact.component';
import { ListeProduitComponent} from './liste-produit/liste-produit.component';
import { ListeReservationComponent} from './liste-reservation/liste-reservation.component';
import { ModifierAdminComponent} from './modifier-admin/modifier-admin.component';
import { AuthGuard } from './service/Auth.service';
import { HomeComponent } from './home/home.component';


const routes: Routes = [
  {path:'ajouter-admin',component:AjouterAdminComponent,canActivate:[AuthGuard]},
  {path:'',component:LoginComponent},
  {path:'liste-admin',component:ListeAdminComponent,canActivate:[AuthGuard]},
  {path:'liste-client',component:ListeClientComponent,canActivate:[AuthGuard]},
  {path:'ajouter-produit',component:AjouterProduitComponent,canActivate:[AuthGuard]},
  {path:'liste-contact',component:ListeContactComponent,canActivate:[AuthGuard]},
  {path:'liste-produit',component:ListeProduitComponent,canActivate:[AuthGuard]},
  {path:'liste-reservation',component:ListeReservationComponent,canActivate:[AuthGuard]},
  {path:'modifier-admin/:id',component:ModifierAdminComponent,canActivate:[AuthGuard]},
  {path:'home',component:HomeComponent,canActivate:[AuthGuard]},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
