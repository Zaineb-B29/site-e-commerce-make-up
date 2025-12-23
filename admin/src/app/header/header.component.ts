import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  userDetails:any
  constructor(private servive:CrudService,private router:Router){
    this.userDetails = this.servive.userDetails();
  }
  logout(){
    localStorage.clear()
    this.router.navigate([''])
  }

}