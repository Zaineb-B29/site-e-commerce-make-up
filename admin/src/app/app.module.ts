import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';

import { AjouterAdminComponent } from './ajouter-admin/ajouter-admin.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';//
import{HttpClientModule} from '@angular/common/http';
import { ListeAdminComponent } from './liste-admin/liste-admin.component';
import { MenuComponent } from './menu/menu.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { ListeClientComponent } from './liste-client/liste-client.component';
import { AjouterProduitComponent } from './ajouter-produit/ajouter-produit.component';
import { ListeProduitComponent } from './liste-produit/liste-produit.component';
import { ListeContactComponent } from './liste-contact/liste-contact.component';
import { ModifierAdminComponent } from './modifier-admin/modifier-admin.component';
import { HomeComponent } from './home/home.component';
import { ListeReservationComponent } from './liste-reservation/liste-reservation.component';//
@NgModule({
  declarations: [
    AppComponent,
    AjouterAdminComponent,
    LoginComponent,
    ListeAdminComponent,
    MenuComponent,
    HeaderComponent,
    FooterComponent,
    ListeClientComponent,
    AjouterProduitComponent,
    ListeProduitComponent,
    ListeContactComponent,
    ModifierAdminComponent,
    HomeComponent,
    ListeReservationComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }