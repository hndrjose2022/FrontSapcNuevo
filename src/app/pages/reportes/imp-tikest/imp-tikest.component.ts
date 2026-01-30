import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

// Models
import { CargaModalService } from '../../../services/modals/carga-modal.service';

import { TiketsService } from '../../../services/tikets/tikets.service';

@Component({
  selector: 'app-imp-tikest',
  templateUrl: './imp-tikest.component.html',
  styleUrls: ['./imp-tikest.component.css']
})
export class ImpTikestComponent implements OnInit {

  constructor(private ticketservice: TiketsService, private fb: FormBuilder, private svmodalCargas: CargaModalService) { }
  public nuvData: any = this.fb.group({
    folder: ['', Validators.required]
  });


  Bandera: boolean = true;
  Bandera1: boolean = true;
  Bandera2: boolean = true;
  impTicket: boolean = false;
  page_size: number = 2;
  page_number: number = 1;
  data: any = [];
  fecha: any;
  origen = "False"
  banderaModal: boolean = false;
  loader = false;

  ngOnInit(): void {
    
  }


  showLoader() {
    this.loader = true;
  }

  hideLoader() {
    this.loader = false;
  }

  cargarFolder() {
    this.Bandera = true;
    this.Bandera1 = true;
    this.Bandera2 = true;
    this.impTicket = false;

    $('.Ticket').prop("checked", false);
    $('.Lote').prop("checked", false);
    this.data = [];
  }

  cargarTicket() {
    this.Bandera1 = false;
    this.Bandera = false;
    this.Bandera2 = true;
    this.impTicket = false;

    $('.Folder').prop("checked", false);
    $('.Lote').prop("checked", false);
    this.data = [];
  }

  cargarLote() {
    this.Bandera2 = false;
    this.Bandera1 = true;
    this.Bandera = false;
    this.impTicket = false;

    $('.Ticket').prop("checked", false);
    $('.Folder').prop("checked", false);
    this.data = [];
  }

  pageIndex = 0;
  pageSizeOptions = [5, 10, 20];
  showFirstLastButtons = true;

  obtenerTickets(){
      this.showLoader();
        this.ticketservice.impVariosTicket(this.nuvData.value.folder).subscribe((msg: any) => {
          this.data = (msg.registros);
          
           this.hideLoader();
           console.log(this.data);
          //this.fecha = msg.registros.split("T")
        }, (err) => {
          this.hideLoader();
          alert(err.error.err);
          $('.cuerpo-ticket').empty();
          return
        });
  }

  
  obtenerUnTicket() {
    //this.svmodalCargas.cargarLoader();
    this.showLoader();
    this.ticketservice.obtenerunTicket(this.nuvData.value.folder, this.origen).subscribe((msg: any) => {
    if(msg.ok){
      this.hideLoader();
      this.data = msg.registros;
      console.log(this.data);
    }
    }, (err) => {
      alert(err.error.err);
      $('.cuerpo-ticket').empty();
      this.hideLoader();
      return
    });
  }

  obtenerXLotes() {
    console.log("Consultando X Lotes");
    this.hideLoader();
    this.ticketservice.impXLote(this.nuvData.value.folder).subscribe((msg: any) => {
      this.hideLoader();
      this.data = (msg.registros)
    }, (err) => {
      this.hideLoader();
      alert(err.error.err);
      $('.cuerpo-ticket').empty();
      return
    });
  }

}
