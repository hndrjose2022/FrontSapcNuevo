import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

// Conexoxion
import { environment } from '../../../environments/environments.prod'

// Models

@Injectable({
  providedIn: 'root'
})

export class UsuarioService {
    constructor(public http: HttpClient, public router: Router) { }

    logUser( user: string, pass: any ) {
        var url2 = environment.wsUrl + `/usuarios/login` ;
        console.log(url2);
        return this.http.post( url2, {user, pass}).pipe(tap( (msg: any) => { localStorage.setItem('usuario', JSON.stringify(msg.registros)) }));
        //return this.http.post( url2, {user, pass});
    }
}