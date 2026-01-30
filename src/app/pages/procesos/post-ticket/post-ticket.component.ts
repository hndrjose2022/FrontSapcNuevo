import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

// Servicios
import { TiketsService } from '../../../services/tikets/tikets.service';

// Interfaces
import { RegistroCardData } from '../../../interfaces/RegistroCardData.interface';
import { FolderRow } from '../../../interfaces/folder.interface';
import { BasicosService } from 'src/app/services/basico/basicos.service';

@Component({
  selector: 'app-post-ticket',
  templateUrl: './post-ticket.component.html',
  styleUrls: ['./post-ticket.component.css']
})

export class PostTicketComponent implements OnInit {

  // Datos de ejemplo
  data: RegistroCardData[] = [
    { DesTicket:16057, Dispo:'BJQRNE', Lote: '1542152', po: '1262409', Estilo:'PC147YN6', 
      Color:'Shadow', Talla: 'XL', Nombre: 'ELCATEX', CantPCS:600, FechRecibo: '09/10/2025', Tot_Tickets:5, percent: 75}
  ];
    // Datos de ejemplo
  tike: FolderRow[] = [
    { Dispo:'BJQRNE', Lote: '1542152', po: '1262409', Estilo:'PC147YN6', 
     Tiket:15221,  CantPcs:40, Global:480, FechRecibo: '09/10/2025', Tot_Tickets:10, numTikets:5, Estado: 'Abierto', folder:12345 , Nombre: 'ELCATEX' }
  ];
  equipos: any[] = [];  

  public nuvData: any = this.fb.group({
    ticket: ['', Validators.required]
  });

  public postTicket: any = this.fb.group({
    ticket: ['', Validators.required],
    IdRegisto: ['', Validators.required],
    cantPcs: ['', [Validators.min(1), Validators.max(999)]],
    fechapost: ['', Validators.required],
    hora: ['', Validators.required],
    HoraReposo: ['', Validators.required],
    usuario: ['', Validators.required],
    status_orden: ['', Validators.required],
    status_anterior: ['', Validators.required],
    area: ['', Validators.required],
    equipo: ['', Validators.required]
  });

  public postTicketDetalle: any = this.fb.group({
    desticket: ['', Validators.required],
    postPcs: ['', Validators.required],
    discPcs: ['', Validators.required],
    hora: ['', Validators.required],
    fecha: ['', Validators.required],
    Observacion: ['', Validators.required],
    usuario:['', Validators.required]
  });

  badera = false;
  badera2 = false;
  banderaEsp = false;
  banderaLavado = false;
  //data: any = [];
  data2: any = [];
  Ticket: number = 0;
  estado = 0;
  HorasReposo: number = 0;
  fechaReposo: any;
  HoraRepss: any;
  estadoReposo: number = 0;
  activeTab:any = '#tab1';
  activetbody: any;
  fecha = new Date();
  actual: string = ''
  minuto: any;
  user: any = [];
  getestados: any = [];
  showestados: any = [];
  usuario: number = 0;
  AreaUser: number = 0;
  Tuser: any;
  Accuser: any;
  tenido = 6;
  lavado: number = 8;
  secado: number = 9;
  //equipos: any = [];
  area = 2;
  pcsvalor: number = 0;
  globalPCS: any = 0;
  selectequipo: any;
  repuestaLav:boolean = false;
  isOpen = false;



  constructor( private fb: FormBuilder, private svbasico: BasicosService, private svtickets: TiketsService) { }

  ngOnInit(): void {
    this.cargarEquipos(7);
  }

    // --- Acciones ---
  onSearch(valor: any ) {
    this.svtickets.obtenerunTicket(valor.target.value, 'False').subscribe((msg:any)=> {
      if(msg.ok === true) {
        console.log('Buscar en post-ticket:', valor.target.value);
        this.svtickets.obtenervariosTicket(msg.registros[0].DesTicket ).subscribe((msg:any)=> {
           console.log(msg);
        });
      }
    });
  }

  cargarEquipos(area: number) {
    if(area == 7) {
      this.svbasico.cargarEqipo().subscribe((msg:any)=> {
        this.equipos = msg.registros
      });
    } else {
      console.log(area);
      this.svbasico.cargarEqipoxArea(area).subscribe((msg:any)=>{this.equipos = msg.registros;})
    }
  }
  //@Input() registro!: RegistroCardData;
  toggleExtra(): void {
    this.isOpen = !this.isOpen;
  }

}
