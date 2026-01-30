import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

import { UsuarioService } from '../../services/usuario/usuario.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  public usuario: any = this.fb.group({
    nombre_usuario: ['', Validators.required],
    password: ['', Validators.required]
  })

  constructor(private fb: FormBuilder, private router: Router, private svUser: UsuarioService) { }

  ngOnInit(): void {
  }


  logear() {
   //this.router.navigate(['/dashboard']);
    var user:any = $('#nombre').val()
    var pass:any = $('#password').val()
    console.log(user);
    this.svUser.logUser( user, pass ).subscribe((msg: any) => { 
      if( msg.ok ){
        console.log(msg.ok);
        this.router.navigate(['/dashboard']);
        // alert('Usuario Logeado')
      }
    });
  }

}
