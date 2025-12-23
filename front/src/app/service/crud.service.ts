import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Client } from '../Entities/Client.Entities';
import { Contact } from '../Entities/Contact.Entites';
import { Produit } from '../Entities/Produit.Entities';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Reservation } from '../Entities/Reservation.Entities';

@Injectable({
  providedIn: 'root'
})
export class CrudService {
  loginUserUrl = 'http://localhost:8081/api/client/login';
  apiUrl = 'http://localhost:8081/api';
  

  constructor(private http: HttpClient) {}
    loginClient(client: Client) {
      return this.http.post<any>(this.loginUserUrl, client);
    } 
  
    isLoggedIn(){
      let token = localStorage.getItem("myToken");
      if (token) {
        return true ;
      } else {
        return false;
      }
    }

    addClient(client: Client): Observable<any> {
      return this.http.post<any>(`${this.apiUrl}/client`, client);
    }

    getClient(): Observable<Client[]> {
      return this.http.get<Client[]>(`${this.apiUrl}/client`);
    }

    addContact(contact: Contact): Observable<any> {
      console.log("Données envoyées au backend :", contact);
      return this.http.post<any>(`${this.apiUrl}/contact`, contact);
    }
    getContact(): Observable<Contact[]> {
      return this.http.get<Contact[]>(`${this.apiUrl}/contact`);
    }
    getProduit(): Observable<Produit[]> {
      return this.http.get<Produit[]>(this.apiUrl + "/produit");
    }

    reserverFromApi(rq:any){
      return this.http.post<any>( "http://localhost:8081/api/reservation" ,rq);
    }
    getUserInfo(){
      var token = localStorage.getItem("myToken");
      const helper = new JwtHelperService();

      const decodedToken = helper.decodeToken(token);
    
      const expirationDate = helper.getTokenExpirationDate(token);
      const isExpired = helper.isTokenExpired(token);
      //var decoded:any = jwt_decode(token);
      var decoded:any
      return decodedToken?.data
    }
 
    getAllReservationbyClientId(){
      return this.http.get<any>( "http://localhost:8081/api/reservation/get-all-by-id-Client/"+this.getUserInfo()?.id );
    }

    getReservation(): Observable<Reservation[]> {
      return this.http.get<Reservation[]>(this.apiUrl + "/reservation")
    }
  }
