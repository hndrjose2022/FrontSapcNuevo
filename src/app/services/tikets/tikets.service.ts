import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

// Conexoxion
import { environment } from '../../../environments/environments.prod';

// Interfaces
import { infQuebraTickets } from 'src/app/interfaces/infQuebrarTicket.interface';
import { ticket } from '../../interfaces/ticket.interface';
import { ticketDetalle } from '../../interfaces/ticketDetalle.interface';

@Injectable({
  providedIn: 'root'
})
export class TiketsService {

  constructor(public http: HttpClient, public router: Router) { }

  obtenerDataxWip( status: string, fechaReg: any, idcliente: any ) {
    const url = environment.wsUrl + `/tiktes/registroWip` ;
    console.log(url);
    return this.http.post( url, {status, fechaReg, idcliente});
  }

  quebrarTickets(formData?: infQuebraTickets, observacion?:string, folder?: number) {
    const url = environment.wsUrl + `/tiktes/quiebrerTicket` ;
    return this.http.post( url, {formData, folder, observacion} ) ;
  }

  obtRegTxCyfecha(campo: string, valor:string) {
    const url = environment.wsUrl + `/tiktes/obtRegTicketsXValroes` ;
    return this.http.post( url,  {campo, valor} ) ;
  }

  obtRegFullTxCyfecha(campo: string, valor:string) {
    const url = environment.wsUrl + `/tiktes/obtRegFullTicketsXClienteYfecha` ;
    return this.http.post( url,  {campo, valor} ) ;
  }

  postticketstoPeso(data: any, comentario?: string, folder?: number) {
    const url = environment.wsUrl + `/tiktes/postticketstoPeso` ;
    return this.http.post( url, {data, comentario, folder} ) ;
  }
  obtenerunTicket( ticket: number, origns: string ) {
    const url = environment.wsUrl + `/tiktes/obtunTicket/${ticket}`;
    return this.http.post( url,  {origns});

  }
  obtenervariosTicket( tickets: number ) {
    const url = environment.wsUrl + `/tiktes/obtvariosTickets/${tickets}` ;
    return this.http.get( url); // verHoraReposo
  }

  obtenerticektxpost( tickets: number ) {
    const url = environment.wsUrl + `/tiktes/obtvariosTicketsxpost/${tickets}` ;
    return this.http.get( url); // verHoraReposo
  }

  obtenerHoraReposo( tickets: number ) {
    const url = environment.wsUrl + `/tiktes/verHoraReposo/${tickets}` ;
    return this.http.get( url);
  }

  modificarTicket(formData: ticket, data: any) {
    const url = environment.wsUrl + `/tiktes/modiTicket` ;
    return this.http.post( url, {formData, data} );
  }

  obtenerFolder() {
    const url = environment.wsUrl + `/tiktes/obtenerFolder` ;
    return this.http.get( url ) ;
  }

  impVariosTicket(folder: number) {
    const url = environment.wsUrl + `/tiktes/ImpvariosTickets/${folder}` ;
    return this.http.get( url ) ;
  }

  impXLote(folder: number) {
    const url = environment.wsUrl + `/tiktes/ImpXLotes/${folder}` ;
    return this.http.get( url ) ;
  }

  postearTikect(formData: ticket) {
    const url = environment.wsUrl + `/tiktes/postearTickets` ;
    return this.http.post( url, formData ) ;
  }

  postearTickDetalle(formData: ticketDetalle) {
    const url = environment.wsUrl + `/tiktes/postearTicketsDetalle` ;
    return this.http.post( url, formData ) ;
  }

  postearTikectLAvado(formData: ticket) {
    const url = environment.wsUrl + `/tiktes/postearTickets` ;
    return this.http.post( url, formData ) ;
  }

  postearTikectsManual(formData: ticket, Folder: number) {
    const url = environment.wsUrl + `/tiktes/postTicketCrearM` ;
    return this.http.post( url, {formData, Folder} ) ;
  }

  postearTickesXTexArea(formData: any, area: number, user:number, estado:number){
      const url = environment.wsUrl + `/tiktes/postTickectToTexArea`
      return this.http.post( url, {formData, area, user, estado});
  }

  BuscarFolder(campo: string, valor: any) {
    const url = environment.wsUrl + `/tiktes/obnumfolder/${campo}/${valor}` ;
    return this.http.get( url ) ;
  }
  preview( Fin: number ){
    const url = environment.wsUrl + `/tiktes/paginacion/${Fin}`;
    return this.http.get(url);
  }
  paginacion( ref: string ){
    const url = environment.wsUrl + `/tiktes/refecencia/${ref}`;
    return this.http.get(url);
  }
  getTikets() {
    const url = environment.wsUrl + `/tiktes/getallTicket` ;
    return this.http.get( url ) ;
  }

  getTiket(ticket: number) {
    const url = environment.wsUrl + `/tiktes/getTicket/${ticket}` ;
    return this.http.get( url ) ;
  }

  getsumestadosTikets( idRegisto:number, data:any) {
    const url = environment.wsUrl + `/tiktes/getsumEstado/${idRegisto}` ;
    return this.http.post( url, {data} ) ;
  }

  getErrorRegistro( idRegisto: number ) {
    const url = environment.wsUrl + `/tiktes/getCachErroReg/${idRegisto}` ;
    return this.http.get( url ) ;
  }

  DeltTicket( id: number ) {
    const url = environment.wsUrl + `/tiktes/eliminarTickets/${id}`;
    return this.http.delete( url ) ;
  }

  producXdia(data: any) {
    const url = environment.wsUrl + `/tiktes/getsumTickexDia`;
    return this.http.post(url, data);
  }

  producXtikecXdia(data: any) {
    const url = environment.wsUrl + `/tiktes/getTickexDia`;
    return this.http.post(url, data);
  }
  
  getobsXTicket(idreg: number) {
    const url = environment.wsUrl + `/tiktes/getObsXTicket`;
    return this.http.post(url, {idreg});
  }

  getinfoLotesXTicket( ticket: number, data: any ) {
    const url = environment.wsUrl + `/tiktes/getRegistroXTicket`;
    return this.http.post(url, {ticket, data});
  }

  /* +++++++++++++++++++++++++++ CONSULTAS +++++++++++++++++++++++++++++++++++++++++++++ */ 
  getTicketMod( ticket: any ){
   const url = environment.wsUrl + `/consulta/getticketsMod`;
  return this.http.post( url, {ticket} );
  }

}
