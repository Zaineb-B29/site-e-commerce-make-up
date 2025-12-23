import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Admin } from '../Entities/Admin.Entities';
import { Client } from '../Entities/Client.Entities';
import { Observable } from 'rxjs';
import { Produit } from '../Entities/Produit.Entities';
import { Contact } from '../Entities/Contact.Entities';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Reservation } from '../Entities/Reservation.Entities';

@Injectable({
  providedIn: 'root'
})
export class CrudService {

  // Your URLs for API
  loginUserUrl = 'http://localhost:8081/api/admin/login';
  apiUrl = 'http://localhost:8081/api';
  helper = new JwtHelperService();

  constructor(private http: HttpClient) {}

  // Admin login
  loginAdmin(admin: Admin) {
    return this.http.post<any>(this.loginUserUrl, admin);
  }

  // Add new admin
  addadmin(admin: Admin) {
    return this.http.post<any>(this.apiUrl + "/admin", admin);
  }

  // Get list of admins
  getAdmin(): Observable<Admin[]> {
    return this.http.get<Admin[]>(this.apiUrl + "/admin");
  }

  // Delete admin by id
  onDeleteAdmin(id: number): Observable<void> {
    const url = `${this.apiUrl + "/admin"}/${id}`;
    return this.http.delete<void>(url);
  }

  // Update admin info
  updateAdmin(id: number, admin: Admin): Observable<any> {
    const url = `${this.apiUrl + "/admin"}/${id}`;
    return this.http.put<any>(url, admin);
  }

  // Get admin by ID
  findAdmintById(id: number): Observable<Admin> {
    const url = `${this.apiUrl + "/admin"}/${id}`;
    return this.http.get<Admin>(url);
  }

  // Get list of clients
  getClient(): Observable<Client[]> {
    return this.http.get<Client[]>(this.apiUrl + "/client");
  }

  // Delete client by id
  onDeleteClient(id: number): Observable<void> {
    const url = `${this.apiUrl + "/client"}/${id}`;
    return this.http.delete<void>(url);
  }

  // Add product
  addProduit(produit: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.apiUrl + "/produit", produit); 
  }

  // Get list of products
  getProduit(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.apiUrl + "/produit");
  }

  // Get list of contacts
  getContact(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.apiUrl + "/contact");
  }

  // Delete contact by id
  deleteContact(id: number): Observable<any> {
    const url = `${this.apiUrl}/contact/${id}`;
    return this.http.delete<any>(url);
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    let token = localStorage.getItem("myToken");
    return token !== null;
  }

  // Get logged-in user details from the token
  userDetails() {
    let token: any = localStorage.getItem('myToken');
    let decodeToken = this.helper.decodeToken(token);
    return decodeToken.data;
  }

  // Get all reservations
  getReservation(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(this.apiUrl + "/reservation");
  }

  // Get logged-in user information
  getUserInfo() {
    var token = localStorage.getItem("myToken");
    const helper = new JwtHelperService();

    const decodedToken = helper.decodeToken(token);
    const expirationDate = helper.getTokenExpirationDate(token);
    const isExpired = helper.isTokenExpired(token);
    return decodedToken?.data;
  }


}
