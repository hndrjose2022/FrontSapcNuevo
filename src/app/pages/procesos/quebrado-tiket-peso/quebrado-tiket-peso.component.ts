import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import * as $ from 'jquery';

// Models
import { CargaModalService } from '../../../services/modals/carga-modal.service';
// Services
import { TiketsService } from '../../../services/tikets/tikets.service';
import { BasicosService } from '../../../services/basico/basicos.service';
// Interfaces
import { FacturaRow } from '../../../interfaces/faturaRow.interface';

@Component({
  selector: 'app-quebrado-tiket-peso',
  templateUrl: './quebrado-tiket-peso.component.html',
  styleUrls: ['./quebrado-tiket-peso.component.css']
})
export class QuebradoTiketPesoComponent implements OnInit {

  // Datos de ejemplo
  data: FacturaRow[] = [
    { idColor: 16057, IdRegisto: 1, Dispo: 'BJQRNE', PO: '1262409', Estilo: 'PC147YN6', Color: 'Shadow', Talla: 'XL', Lote: '720423', Nombre: 'ELCATEX', FechRecibo: '09/10/2025', PesoUnitario:0.8, CantPCS:600, pesoGlobal: 480, PesoXTicket: 100, cantXTickets: 0, totTickets: 0, entero:0, residual:0 },
    { idColor: 16058, IdRegisto: 2, Dispo: 'BJQRNE', PO: '1262409', Estilo: 'PC147YN6', Color: 'Black', Talla: 'L', Lote: '720423', Nombre: 'ELCATEX', FechRecibo: '09/10/2025', PesoUnitario:1, CantPCS:1200, pesoGlobal: 1200, PesoXTicket: 100, cantXTickets: 0, totTickets: 0, entero:0, residual:0 },
    { idColor: 16059, IdRegisto: 3, Dispo: 'BJQRMD', PO: '1262409', Estilo: 'PC147LSN6', Color: 'Grey', Talla: 'S', Lote: '720422', Nombre: 'ELCATEX', FechRecibo: '09/10/2025', PesoUnitario:0.8, CantPCS:320, pesoGlobal: 256, PesoXTicket: 100, cantXTickets: 0, totTickets: 0, entero:0, residual:0 }
  ];

  public folderorder: any = this.fb.group({
    folder: ['', Validators.required],
    Idcliente: ['', Validators.required],
    fechaRegistro: ['']
  });

  public formsSubmit = false;
  totalTickets = 0;
  fecha = new Date();
  dia =  this.fecha.getDate();
  mesActual = this.fecha.getMonth() + 1; 
  anoActual = this.fecha.getFullYear();
  fecha3 = this.dia + '/' + this.mesActual + '/' + this.anoActual;

    idregistro: any = [];
    rows: FacturaRow[] = [];
    Clientes: any = [];
    arrAreas: any = [];
    arrEstdos: any = [];
    mensaje:any = [] ;
    cliente: number = 1;
    File : any;
    status = 'No'
    areaelegida = '';
    error: boolean = true;
    folder: any = 0;
    bandera:boolean = true;
    observacion:any = '';
    banderaModal: boolean = false;
    loader = false;

  constructor( private fb: FormBuilder, private ticketservice: TiketsService,
      private basicoservice: BasicosService, private svmodalCargas: CargaModalService) {
    this.recalcularTodo();
  }
  ngOnInit(): void {
    this.cargarCliente();
    this.obtenerFolder();
  }
  showLoader() {
    this.loader = true;
  }

  hideLoader() {
    this.loader = false;
  }

  // ##################################  CARGAR REGISTROS   ###################################
  obtenerDataStatus() {
    let fecha2 = '';
    this.formsSubmit = true;
    if (this.folderorder.value.fechaRegistro != '') {
      let fecha = this.folderorder.value.fechaRegistro.split('-')
      let ano = fecha[0];
      let mes = fecha[1];
      let dia = fecha[2];    
      fecha2 = String(ano + '-' + mes + '-' + dia);
    } else {
      fecha2 = 'No';
    }
    console.log('Fecha: ', fecha2,  'Formulario:', this.folderorder.value);
    console.log(this.folderorder.value);
    if (  this.folderorder.value.folder > 0 ) {
      //console.log(this.status);
      this.showLoader();
      this.ticketservice.obtenerDataxWip( this.status, fecha2, this.folderorder.value.Idcliente ).subscribe( (msg: any)=> {
        this.rows = Object.values(msg.registros);
        console.log(this.rows);
        this.hideLoader();
      }, (err) => {
        this.error = err.error.err;
        this.rows = [];
        this.hideLoader();
        console.log(this.error);
      });
    }
  }

  obtenerFolder() {
      this.ticketservice.obtenerFolder( ).subscribe((msg: any)=> {
        this.folder = msg.registros;
      });
  }

  cargarCliente() {
    this.basicoservice.cargarClientes().subscribe( (msg: any) => {
      this.Clientes = msg.registros;
    });
  }

  // ##################################   QUEBRAR  REGISTROS   ###################################

  /** Calcula tickets de una fila con la fórmula elegida */
  private calcularTickets(pesoxticket: number, pesoXcamisa: number): number {
    return pesoXcamisa > 0 ? Math.ceil(pesoxticket / pesoXcamisa) : 0;
  }

  /** Evento cuando se cambia Cant Pcs en una fila */
  onCantPcsChange(row: FacturaRow, value: string) {
    const num = Number(value);
    row.PesoXTicket = !isNaN(num) && num > 0 ? num : 1;
    this.recalcularTodo();
  }

  recalcularTodo() {
    this.recalculateEverything();
  }

  recalculateEverything() {
    this.recalculateAllRows();
    this.recalculateAccumulated();
    this.recalculateTotals();
  }
  /** Recalcula todas las filas (totTickets) y el total general */
  recalculateTotals() {
    this.totalTickets = parseFloat(this.rows.reduce((sum, r) => sum + r.totTickets, 0).toFixed(2));
  }

  recalculateRow(row: FacturaRow) {
    row.cantXTickets = this.calcularTickets(row.PesoXTicket, row.PesoUnitario);
  }

  /** Calcula las filas (Global Peso / Cant Pcs x Tiket) == Total Ticfkets */
  recalculateAccumulated() {
    setTimeout(() => { 
      this.rows.forEach(row => this.calculaXseparado(row));
    }, 50);
  }

  calculaXseparado(row: FacturaRow) {
    //this.rows.reduce((sum, r) => r.totTickets = (r.pesoGlobal / r.PesoXTicket), 2);
    row.totTickets = (row.pesoGlobal / row.PesoXTicket)
    let totticketRedondeado = parseFloat(row.totTickets.toFixed(2));
    row.totTickets = (totticketRedondeado);

    let reordenar = row.totTickets.toFixed(2);
    let separar = reordenar.toString().split('.');
    let enter = Number(separar[0]);
    let decimal = separar[1] ? String('0.' + separar[1]) : 0;
    
    let valorEntero = Number( row.cantXTickets * 1 )
    let valordecimal = Number( decimal ) * row.cantXTickets;

    row.entero = parseFloat(valorEntero.toFixed(2));
    row.residual = parseFloat(valordecimal.toFixed(2));
    // console.log('ENTERO:', valorEntero);
    // console.log('DECIMAL:', valordecimal);
    //return  separar[0];
  }

  recalculateAllRows() {
    this.rows.forEach(row => this.recalculateRow(row));
  }

  // ##################################  SALVAR REGISTROS   ###################################
  salvarData() {
    this.showLoader();
    var comentario = String($('#comentario').val());
    console.log('Datos a salvar:', this.rows);
    this.ticketservice.postticketstoPeso(this.rows, comentario, this.folderorder.value.folder).subscribe( (resp: any) => {
      this.hideLoader();
    } );
  }
}
