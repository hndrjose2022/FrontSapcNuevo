import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

// Conexoxion
import { environment } from '../../../environments/environments.prod'

import { Cargas } from '../../interfaces/cargas.interface';



@Injectable({
  providedIn: 'root'
})
export class BasicosService {

  constructor(public http: HttpClient, public router: Router) { }

  // Clientes ----------------------------------------------------------------
  cargarClientes( ) {
    const url = environment.wsUrl + '/tbasico/getcliente';
    return this.http.get( url );
  }
  putClientes( data: any, id: number ) {
    const url = environment.wsUrl + `/tbasico/putclientes/${id}`;
    return this.http.put( url, data );
  }
  postClientes( data: any ) {
    const url = environment.wsUrl + '/tbasico/postclientes';
    return this.http.post( url, data );
  }
  deltClientes( id: number ) {
    const url = environment.wsUrl + `/tbasico/deltclientes/${id}`;
    return this.http.delete( url );
  }
  // DEPARTAMENTOS ----------------------------------------------------------------
  getDepartamentos(){
    const url = environment.wsUrl + `/basicos/departamento`;
    return this.http.get( url );
  }

  getPuestos(){
    const url = environment.wsUrl + `/basicos/puestos`;
    return this.http.get( url );
  }

  getEquipo(){
    const url = environment.wsUrl + `/basicos/equipos`;
    return this.http.get( url );
  }
  // AREAS ----------------------------------------------------------------
  cargarAreas( ) {
    const url = environment.wsUrl + '/tbasico/getareas';
    return this.http.get( url );
  }
  putAreas( data: any, id: number ) {
    const url = environment.wsUrl + `/tbasico/putareas/${id}`;
    return this.http.put( url, data );
  }
  postAreas( data: any ) {
    const url = environment.wsUrl + '/tbasico/postareas';
    return this.http.post( url, data );
  }
  deltAreas( id: number ) {
    const url = environment.wsUrl + `/tbasico/deltareas/${id}`;
    return this.http.delete( url );
  }
  cargarSAreas( ) {
    const url = environment.wsUrl + '/tbasico/getsareas';
    return this.http.get( url );
  }
  // ESTADOS ----------------------------------------------------------------
  cargarEstados( ) {
    const url = environment.wsUrl + '/tbasico/getestado';
    return this.http.get( url );
  }
  getEstadoXId( valores:any	 ){
    const url = environment.wsUrl + '/tbasico/getestadoXId'
    return this.http.post(url, valores);
  }

  // COLORES ----------------------------------------------------------------
  cargarColores() {
    const url = environment.wsUrl + `/tbasico/getcolor`;
    return this.http.get( url );
  }
  cargarColoresbasico(campo:any, valor:any) {
    const url = environment.wsUrl + `/tbasico/getcolorbasico/${campo}/${valor}`;
    return this.http.get( url );
  }
  cargarColorXEstilo( id: number) {
    const url = environment.wsUrl + `/tbasico/getcolorXEstilo/${id}`;
    return this.http.get( url );
  }
  cargarColorXBase( id: number ) {
    const url = environment.wsUrl + `/tbasico/getcolorXbase/${id}`;
    return this.http.get( url );
  }

  salvarColore( data: any ) {
    const url = environment.wsUrl + `/tbasico/postcolores`;
    return this.http.post( url, data );
  }
  modColore( data: any, id: number) {
    const url = environment.wsUrl + `/tbasico/putcolores/${id}`;
    return this.http.put( url, data );
  }
  deltcolores( id: number ) {
    const url = environment.wsUrl + `/tbasico/deltcolores/${id}`;
    return this.http.delete( url );
  }

  // PROCESOS ----------------------------------------------------------------
  cargarProcesos( ) {
    const url = environment.wsUrl + '/tbasico/getproceso';
    return this.http.get( url );
  }
  putProcesos( data: any, id: number ) {
    const url = environment.wsUrl + `/tbasico/putproceso/${id}`;
    return this.http.put( url, data );
  }
  postProcesos( data: any ) {
    const url = environment.wsUrl + '/tbasico/postproceso';
    return this.http.post( url, data );
  }
  deltProcesos( id: number ) {
    const url = environment.wsUrl + `/tbasico/deltproceso/${id}`;
    return this.http.delete( url );
  }

  // PROGRAMAS ----------------------------------------------------------------
  cargarProgramas( ) {
    const url = environment.wsUrl + '/tbasico/getprogramas';
    return this.http.get( url );
  }
  putProgramas( data: any, id: number ) {
    const url = environment.wsUrl + `/tbasico/putprogramas/${id}`;
    return this.http.put( url, data );
  }
  postProgramas( data: any ) {
    const url = environment.wsUrl + '/tbasico/postprogramas';
    return this.http.post( url, data );
  }
  deltProgramas( id: number ) {
    const url = environment.wsUrl + `/tbasico/deltprogramas/${id}`;
    return this.http.delete( url );
  }

  // TALLAS ----------------------------------------------------------------
  cargarTallas() {
    const url = environment.wsUrl + `/tbasico/gettalla`;
    return this.http.get( url );
  }
  cargartallasLike(valor: string) {
    const url = environment.wsUrl + `/tbasico/gettallasLike/${valor}`;
    return this.http.get( url );
  }
  
  cargarTallasClientes( id: number ) {
    const url = environment.wsUrl + `/tbasico/gettallas/${id}`;
    return this.http.get( url );
  }

  salvartalla( data:any ) {
    const url = environment.wsUrl + '/tbasico/posttalla';
    return this.http.post(url, data);
  }

  modtallas( data:any, id:number ) {
    const url = environment.wsUrl + `/tbasico/puttalla/${id}`;
    return this.http.put( url, data );
  }
  delttallas( id: number ) {
    const url = environment.wsUrl + `/tbasico/delttalla/${id}`;
    return this.http.delete( url );
  }

  // TIPOCAMISAS ----------------------------------------------------------------
  cargarCamisas( ) {
    const url = environment.wsUrl + '/tbasico/getcamisas';
    return this.http.get( url );
  }
  cargarCamisasLike(valor: string) {
    const url = environment.wsUrl + `/tbasico/getcamisaslike/${valor}`;
    return this.http.get( url );
  }
  salvarCamisas( data: any, Id:number ) {
    const url = environment.wsUrl + `/tbasico/putcamisas/${Id}`;
    return this.http.put( url, data );
  }
  IncertarCamisas( data: any ) {
    const url = environment.wsUrl + `/tbasico/postcamisas`;
    return this.http.post( url, data );
  }
  deltCamisas( id: number ) {
    const url = environment.wsUrl + `/tbasico/deltcamisas/${id}`;
    return this.http.delete( url );
  }

  // CARGAS ----------------------------------------------------------------
  postCargas( data: Cargas ) {
    const url = environment.wsUrl + '/tbasico/postcargas';
    return this.http.post( url, data );
  }
  getCargasXEstilo( id: number, idcolor: number ) {
    const url = environment.wsUrl + `/tbasico/getcargasXestilo/${id}/${idcolor}`;
    return this.http.get( url );
  }
  getCargaEstClr( id: number, idcolor: number ) {
    const url = environment.wsUrl + `/tbasico/getcargasXcolor/${id}/${idcolor}`;
    return this.http.get( url );
  }
  DelCargas( id: number ) {
    const url = environment.wsUrl + `/tbasico/delcargas/${id}`;
    return this.http.delete( url );
  }

  postcalCargas(talla:any[], data: any[], colores: any[] ) {
    const url = environment.wsUrl + '/tbasico/postcalcargas';
    return this.http.post( url, {talla, data, colores} );
  }
  copyCargas(data: any[]) {
    const url = environment.wsUrl + '/tbasico/copycargas';
    return this.http.post( url, data);
  }
  
  gethcargasxEstilo(id: number) {
    const url = environment.wsUrl + `/tbasico/gethcargasXEstilo/${id}`;
    return this.http.get( url );
  }
  DelHCargas( id: number ) {
    const url = environment.wsUrl + `/tbasico/delhcargas/${id}`;
    return this.http.delete( url );
  }
  /*#########################################################################################*/ 
  // BASE COLORES ----------------------------------------------------------------
  cargarbase( ) {
    const url = environment.wsUrl + '/tbasico/getbase';
    return this.http.get( url );
  }
  cargarbaselike( valor: string ) {
    const url = environment.wsUrl + `/tbasico/getbaselike/${valor}`;
    return this.http.get( url );
  }
  cargarbaseXcolor( ) {
    const url = environment.wsUrl + '/tbasico/getbase';
    return this.http.get( url );
  }
  salvarBase( data:any ) {
    const url = environment.wsUrl + '/tbasico/postbase';
    return this.http.post(url, data);
  }
  modBasecolor( data:any, id:number ) {
    const url = environment.wsUrl + `/tbasico/putbase/${id}`;
    return this.http.put( url, data );
  }
  deltBase( id: number ) {
    const url = environment.wsUrl + `/tbasico/deltbase/${id}`;
    return this.http.delete( url );
  }
  /*#########################################################################################*/
  // PESOS ----------------------------------------------------------------
  cargarpesos(campo: any, valor: any) {
    const url = environment.wsUrl + `/tbasico/getpesos/${campo}/${valor}`;
    return this.http.get( url );
  }
  salvarpesos( data: any, Id:number ) {
    const url = environment.wsUrl + `/tbasico/putpesos/${Id}`;
    return this.http.put( url, data );
  }
  Incertarpesos( data: any ) {
    const url = environment.wsUrl + `/tbasico/postpesos`;
    return this.http.post( url, data );
  }
  deltpesos( id: number ) {
    const url = environment.wsUrl + `/tbasico/deltpesos/${id}`;
    return this.http.delete( url );
  }
  /*#########################################################################################*/
  // EQUIPOS ----------------------------------------------------------------
  cargarEqipoxArea( area: number) {
    const url = environment.wsUrl + `/tbasico/getequipoTxArea/${area}`;
    return this.http.get( url );
  }
  cargarEqipo( ) {
    const url = environment.wsUrl + '/tbasico/getequipoT';
    return this.http.get( url );
  }

}
