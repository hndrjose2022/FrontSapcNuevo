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
export class EmpleadoService {
  constructor(public http: HttpClient, public router: Router) {}

  getFullEmpleados( Fin: number) {
    const url = environment.wsUrl + `/empleados/jugadores/${Fin}` ;
    return this.http.get( url);
  }

  paginacion( ref: string ){
    const url = environment.wsUrl + `/empleados/refecencia/${ref}`;
    return this.http.get(url);
  }

  UnJugador(id:number){
    const url = environment.wsUrl + `/empleados/unjugador/${id}`;
    return this.http.get( url);
  }

  ModEmpleado(valor:any){
    const url = environment.wsUrl + `/empleados/putJugador`;
    return this.http.put(url, valor);
  }

  UltmoID(){
    const url = environment.wsUrl + `/empleados/getUltmId`;
    return this.http.get(url);
  }

  addjugador(valor:any){
    const url = environment.wsUrl + `/empleados/addJugador`;
    return this.http.post(url, valor);
  }

  buscarEmpleado(valor:string){
    const url = environment.wsUrl + `/empleados/buscarJugador`;
    return this.http.post(url, {valor});
  }

  jugadorXEquipo(equipo:number){
    const url = environment.wsUrl + `/empleados/jugadorXEquipo/${equipo}`;
    return this.http.get(url);
  }
}