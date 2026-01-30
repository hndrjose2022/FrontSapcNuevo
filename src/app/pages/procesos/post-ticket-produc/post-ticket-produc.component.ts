import { Component, ChangeDetectionStrategy, OnInit  } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

import { RegistroCardData } from '../../../interfaces/RegistroCardData.interface';
import { FolderRow } from '../../../interfaces/folder.interface';

import { TiketsService } from 'src/app/services/tikets/tikets.service';
import { BasicosService } from 'src/app/services/basico/basicos.service';


interface Producto {
  codigo: string;     // código de barras
  nombre: string;
  precio: number;
}

interface LineaFactura {
  IdTicket: number;
  CantidadPcs: number;
  talla: string;
  Num_Ticket: number;
  color: string;
  Tot_Tickets: number;
  
  DesTicket?: number;
  Fecha?: string;
  Hora?: string;
  HoraReposo?: string;
  Area?: number;
  Celda?: number;
  usuario?: number;
  estado?: number;
  equipo_trabajo?: number;
}



@Component({
  selector: 'app-post-ticket-produc',
  templateUrl: './post-ticket-produc.component.html',
  styleUrls: ['./post-ticket-produc.component.css']
})
export class PostTicketProducComponent implements OnInit {
  user: any = [];
  usuario: number = 0;
  AreaUser: number = 0;
  Tuser: any;
  Accuser: any;


  constructor( private fb: FormBuilder, private svtickets: TiketsService, private svequipo: BasicosService ) { 
    var json: any= localStorage.getItem('usuario')

    this.user =  JSON.parse(json)
    console.log(this.user)
    this.usuario = this.user['Id_usuario'];
    this.AreaUser = this.user['departamento_usuario'];
    this.Tuser = this.user['tipo_usuario'];
    this.Accuser = this.user['accion'];
  }

  // Catálogo simulado (lo normal sería traerlo de API)
  catalogo: Producto[] = [
    { codigo: '7501031311309', nombre: 'Coca Cola 600ml', precio: 18.5 },
    { codigo: '7501055300129', nombre: 'Sabritas Original 45g', precio: 16.0 },
    { codigo: '1234567890123', nombre: 'Pan Bimbo Blanco', precio: 40.0 },
    { codigo: '9780201379624', nombre: 'Libro Ejemplo', precio: 150.0 },
  ];

  fecha = new Date();
  minuto:string = ''
  // Estados
  EstadoSel: any[] = [];
  EstadoSeltem: any[] = [];
  valEstado: number = 0;
  // Áreas
  areaSel: any[] = [];
  valrArea: number = 0;
  // Equipos
  equipos: any[] = [];  
  equiposTemp: any[] = [];
  valEquipo: number = 0;
  // Datos obtenidos del ticket
  Data: any = [];
  // Lista (carrito)
  lineas: LineaFactura[] = [];
  // UI
  barcodeInput = '';
  mensaje = '';
  // Config
  impuestoRate = 0.15; // 15%

  ngOnInit(): void {
    this.cargarArea(this.AreaUser);
    this.cargarEquipos(this.AreaUser);
    this.cargarEstado(this.AreaUser);
    setTimeout(() => {
      this.validarListasDesplegables();
    }, 50);
  }

  validarListasDesplegables(): void {
    // Aquí puedes agregar la lógica para validar las listas desplegables
    $('#departamento').on('change', ()=>{
      //console.log($("#asistencia option:selected").val());
      let val = Number($("#departamento option:selected").val());
      console.log(val);
      this.valrArea = val;
      this.equipos = this.equiposTemp;
      this.EstadoSel = this.EstadoSeltem;
      this.equipos = this.equipos.filter(a => a.area === val);
      this.EstadoSel = this.EstadoSel.filter(a => a.areas === val);
    });

    $('#equipo').on('change', ()=>{
      let val = Number($("#equipo option:selected").val());
      console.log(val);
      this.valEquipo = val;
    });

    $('#estado').on('change', ()=>{
      let val = Number($("#estado option:selected").val());
      console.log(val);
      this.valEstado = val;
    });

  }
  cargarArea(area: number) {
    this.svequipo.cargarAreas().subscribe((msg:any)=> {
      if (area != 7){
        this.areaSel = msg.registros.filter(a => a.IdArea === area);
      }else{
        this.areaSel = msg.registros;
      }
    });
  }

  // ---------- Acciones ----------
  cargarEquipos(area: number) {
    if(area == 7) {
      this.svequipo.cargarEqipo().subscribe((msg:any)=> {
        this.equipos = msg.registros
        this.equiposTemp = this.equipos;
      });
    } else {
      console.log(area);
      this.svequipo.cargarEqipoxArea(area).subscribe((msg:any)=>{
        this.equipos = msg.registros;
        this.equiposTemp = this.equipos;
      })
    }
  }

  cargarEstado(area: number) {
    this.svequipo.cargarEstados().subscribe((msg:any)=> {
      if (area != 7){
        this.EstadoSel = msg.registros.filter(a => a.areas === area);
        this.EstadoSeltem = this.EstadoSel;
      }else{
        this.EstadoSel = msg.registros;
        this.EstadoSeltem = this.EstadoSel;
      }
    });
  }


  onScanEnter(): void {
    const code = this.barcodeInput.trim();
    if (!code) return;

    this.svtickets.obtenerunTicket(Number(code), "False").subscribe((msg: any) => {
        this.Data = (msg.registros);

        if(msg.ok){
           console.log(this.Data);

           this.agregarLinea(this.Data[0]);
            this.mostrarMensaje(`Agregado: ${this.Data[0].Tiket}`, false);
            this.barcodeInput = '';
            // Opcional: beep al agregar
            this.beep();
        }      
    });
  }

  buscarProducto(codigo: string): Producto | undefined {
    return this.catalogo.find(p => p.codigo === codigo);
  }

  agregarLinea(p:any): void {
    var mes = this.fecha.getMonth()+1; //obteniendo mes
    var dia = this.fecha.getDate(); //obteniendo dia
    var ano = this.fecha.getFullYear(); //obteniendo año
    this.minuto = this.fecha.getMinutes().toString().padStart(2, '0'); // this.fecha.getMinutes();

    const idx = this.lineas.findIndex(l => l.IdTicket == p.Tiket);

    if (idx >= 0) {
      const line = this.lineas[idx];
      console.log(`El ticket ${p.Tiket} ya está en la lista`);
    } else {
      this.lineas = [
        ...this.lineas,
        {
          IdTicket: p.Tiket,
          talla: p.Talla || '',
          CantidadPcs: p.cantTicket,
          color: p.Color || '',
          Num_Ticket: p.Num_Ticket || 0,
          Tot_Tickets: p.Tot_Tickets || 0,
          DesTicket: p.DesTicket || 0,
          Fecha: `${ano}-${mes.toString().padStart(2, '0')}-${dia.toString().padStart(2, '0')}`,
          Hora: `${this.fecha.getHours().toString().padStart(2, '0')}:${this.minuto}`,
          HoraReposo: p.Hora_Reposo || '00:00',
          Area: this.valrArea,
          usuario: this.usuario,
          estado: this.valEstado,
          equipo_trabajo: this.valEquipo,
        },
      ];
    }
    // Ordenar por nombre (o por código, tú eliges)
    //this.lineas = [...this.lineas].sort((a, b) => a.nombre.localeCompare(b.nombre));
  }

    // cambiarCantidad(codigo: string, cantidadStr: string): void {
    //   const cantidad = Math.max(1, Math.floor(Number(cantidadStr || 1)));
    //   this.lineas = this.lineas.map(l => {
    //     if (l.codigo !== codigo) return l;
    //     return { ...l, cantidad, subtotal: cantidad * l.precio };
    //   });
    // }

  eliminarLinea(codigo: number): void {
    this.lineas = this.lineas.filter(l => l.IdTicket !== codigo);
  }

  limpiar(): void {
    this.lineas = [];
    this.mostrarMensaje('Lista de Tickets limpia', false);
  }

  // ---------- Totales ----------
  // get subtotalFactura(): number {
  //   return this.lineas.reduce((acc, l) => acc + l.subtotal, 0);
  // }

  // get impuesto(): number {
  //   return this.subtotalFactura * this.impuestoRate;
  // }

  // get total(): number {
  //   return this.subtotalFactura + this.impuesto;
  // }

  // ---------- Mensajes ----------
  private mostrarMensaje(txt: string, esError: boolean): void {
    this.mensaje = txt;
    // Podrías manejar color con una variable adicional; aquí simple.
    if (esError) {
      console.warn(txt);
    }
    setTimeout(() => (this.mensaje = ''), 1800);
  }

  // Beep simple (opcional)
  private beep(): void {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => {
        osc.stop();
        ctx.close();
      }, 80);
    } catch {
      // sin audio, no pasa nada
    }
  }

  trackByCodigo = (_: number, item: LineaFactura) => item.IdTicket;


  SalvarDatos() {


    console.log(this.lineas);
    var i = 0;
    var id = setInterval(() => {
      console.log(this.lineas[i]);
      //this.svtickets.postearTikect(this.lineas[i]).subscribe((msg: any) => {

      // });
      if (i < this.lineas.length) {
        clearInterval(id);
        i++;
      }
    }, 1000);
  }
}

