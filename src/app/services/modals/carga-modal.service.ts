import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CargaModalService {

  constructor() { }

  private _ocultarModal: boolean = true;
  private _ocultarModalReff: boolean = true;
  private _ocultarModaModT: boolean = true;
  IdEstilo: number = 0;
  data: any = [];
  datacons: any = [];
  iddata: any;
  bandera: boolean = false;

  get ocultarModal() {
    return this._ocultarModal;
  }

  get ocultarModalReff() {
    return this._ocultarModalReff;
  }

  get ocultarModalModT() {
    return this._ocultarModaModT;
  }

  cerrarModal() {
    this._ocultarModal = true;
  }

  cerrarModalReff() {
    this._ocultarModalReff = true;
  }

  cerrarModalModT() {
    this._ocultarModaModT = true;
  }

  abrirModal(data:any, banderin: boolean, IdEstilo: number) {
    this.data = data;
    this.bandera = banderin;
    this.IdEstilo = IdEstilo;
    this._ocultarModal = false;
  }

  abrirmodalReff( banderin: boolean, data: any){
    this.iddata = data;
    this.bandera = banderin;
    this._ocultarModalReff = false;
  }

  abrirmodalModT( banderin: boolean, data: any){
    this.datacons = data;
    this.bandera = banderin;
    this._ocultarModaModT = false;
  }

  cargarLoader(){
    this._ocultarModal = false;
  }

}
