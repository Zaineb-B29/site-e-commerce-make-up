import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
 userDetails:any
  constructor(private servive:CrudService,private router:Router){
    this.userDetails = this.servive.userDetails();
  }
  logout(){
    localStorage.clear()
    this.router.navigate(['/login'])
  }
}
