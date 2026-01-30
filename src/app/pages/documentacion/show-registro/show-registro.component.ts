import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

// Models
import { CargaModalService } from '../../../services/modals/carga-modal.service';

// Services
import { BasicosService } from '../../../services/basico/basicos.service';
import { IngresoDataService } from '../../../services/IngresoData/ingreso-data.service';

@Component({
  selector: 'app-show-registro',
  templateUrl: './show-registro.component.html',
  styleUrls: ['./show-registro.component.css']
})
export class ShowRegistroComponent implements OnInit {
  public flujo = ({
    IdRegistro: [],
    DescArea: {}
  });

  public formsSubmit = false;

  public registro: any = this.fb.group({
    IdRegisto: ['', Validators.required],
    dispo: ['', Validators.required],
    IdCliente: ['', Validators.required],
    IdProgramas: ['', Validators.required],
    FacturaOrden: ['', Validators.required],
    Lote: ['', Validators.required],
    Estilo: ['', Validators.required],
    PO: ['', Validators.required],
    color: ['', Validators.required],
    Talla: ['', Validators.required],
    Idprocesos: ['', Validators.required],
    urgente: ['', Validators.required],
    FechRecibo: ['', Validators.required],
    Descripcion: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private svIngresos: IngresoDataService, private svCliente: BasicosService,
              private svProgramas: BasicosService, private svColores: BasicosService, private svtallas: BasicosService,
              private svProcesos: BasicosService) { }

    idregistro: any = [];
    status = 'N'
    data: any = [];
    Data2 :any = [];
    countData: any = 0;
    cliente: number = 1;
    Clientes: any = [];
    programas: any = [];
    colores: any = [];
    talls: any = [];
    procesos: any = [];
    File : any;
    arrAreas: any = [];
    arrEstdos: any = [];
    areaelegida = '';
    error: boolean = true;
    mensaje:any = [] ;
    palabra = '';
    Inicio: number = 0;
    cantnum:number = 50; 
    Fin:number= 50;
    Pages:number = 1;
    PageTotal:Number = 1;

    searchTerm = '';
    pageSize = 30;
    pageIndex = 0; // 0-based


  ngOnInit(): void {
    this.oculartarFormulario();
    this.obtenerDataIngresos();
    this.cargarCliente();
    this.cargarprograma();
    this.cargarcolores();
    this.cargartalla();
    this.cargarproceso();
  }

  // #########################  Mostrar y Ocultar Formulario #######################################
  oculartarFormulario() {
    $(document).ready(function() {
      $("#btnToggle").click(function() {
        $("#formContainer").slideToggle(300);
        
        // Cambiar texto e icono del botón
        const icon = $(this).find("i");
        if ($("#formContainer").is(":visible")) {
          $(this).html('<i class="fa-solid fa-chevron-up"></i> Ocultar Formulario');
        } else {
          $(this).html('<i class="fa-solid fa-chevron-down"></i> Mostrar Formulario');
        }
      });
    });
  }


  
  refresh(): void { 
    window.location.reload(); 
  }

  cargarCliente() {
    this.svCliente.cargarClientes().subscribe( (msg: any) => {
      this.Clientes = msg.registros;
    });
  }
  cargarprograma() {
    this.svProgramas.cargarProgramas().subscribe( (msg: any) => {
      this.programas = msg.registros;
    });
  }
  cargarcolores() {
    this.svColores.cargarColores().subscribe((msg: any) => { 
      this.colores = msg.registros;
    });
  }
  cargartalla() {
    this.svtallas.cargarTallas().subscribe((msg: any) => { 
      this.talls = msg.registros;
    });
  }

  cargarproceso() {
    this.svProcesos.cargarProcesos().subscribe((msg: any) => { 
      this.procesos = msg.registros;
    });
  }

  obtenerDataIngresos() {
    this.svIngresos.getIngresos(0, 100000).subscribe( (msg: any)=> {
      
      this.Data2 = msg.registros;
      //this.PageTotal = msg.PagesAray;
      console.log("Los Registros son " + msg.registros.length)
      // setTimeout(() => {
      //   this.data =  this.Data2.slice(0, 50);
      //   this.PageTotal = Math.ceil( this.Data2.length / 50 );
      //   setTimeout(()=>{
      //     this.evaluarFilas();
      //   },1500)
      // },1000)
    }, (err) => {
        this.error = err.error.err;
    });
       this.svIngresos.getcountIngresos().subscribe( (msg: any) =>  {this.countData = msg.registros;
    });
      // console.log("recibiendo Data");
  }

  // #########################  Otener los Regristros y Manipularlos ########################

  evaluarFilas() {
    const countscheck = $('#registros-lista tr').length;
      for (let i = 0; i < countscheck; i++) {
        let valcliente = $(`td#cliente${i}>input`).val();
        let valprograma = $(`td#programa${i}>input`).val();
        let valproceso = $(`td#procesos${i}>input`).val();
        // console.log(val);
        if( Number(valcliente) === 0 ) {
          $(`tbody>tr#${i}`).addClass('activate');
          $(`tbody>tr#${i}>td>input`).addClass('activate');
        }
        if( Number(valprograma) === 0 ) {
          $(`tbody>tr#${i}`).addClass('activate');
          $(`tbody>tr#${i}>td>input`).addClass('activate');
        }
        if( Number(valproceso) === 0 ) {
          $(`tbody>tr#${i}`).addClass('activate');
          $(`tbody>tr#${i}>td>input`).addClass('activate');
        }
      }
  }
  buscarLike( valor: any ) {
    this.palabra = valor.target.value.split(" ");
    console.log(this.palabra[0]);
    console.log(this.palabra[1]);
 
    if( this.palabra === '' ) {
      this.obtenerDataIngresos();
    } else {
      this.svIngresos.getLikeIngresos(this.palabra[0], this.palabra[1]).subscribe((msg:any) => {
        this.data = Object.values(msg.registros);
        setTimeout(() => {
          this.evaluarFilas();
        },500)
      });
    }
  }
  // paginacion( referencia: any ){
  //   if ( referencia === 'mas' ){
  //     if( this.PageTotal != 1 ){
  //         this.Inicio += Number(this.cantnum);
  //         this.Fin += this.cantnum;
  //         //this.PageTotal -= 1;
  //         this.Pages  += 1;

  //         console.log(`Referencia de Num. Reg entre los Parametros ${this.Inicio}  ${this.Fin}`);
  //     } else {
  //       console.log("Maximo de Registros Mostrados");
  //     }
  //   }
  //   if ( referencia === 'menos' ){
  //     if( this.Inicio == 0 ){
  //       console.log("Inicio de la PAgina");
  //     } else{
  //       this.Inicio -= this.cantnum;
  //       this.Fin -= this.cantnum;
  //       //this.PageTotal += 1;
  //       this.Pages  -= 1;
  //     }
  //   }
  //   this.data = this.Data2.slice(this.Inicio, this.Fin);
  //   // console.log(this.Data2);
  // } 


  // --- Acciones ---
  
  
  onSearch(term: string) {
    this.searchTerm = term;
    this.pageIndex = 0; // reset a primera página
  }

  // --- Derivados --- 
  get filtered(): any[] {
      const term = this.searchTerm.trim().toLowerCase();
      
    if (!term) return this.Data2;
      return this.Data2.filter(row =>
        Object.values(row).join(' ').toLowerCase().includes(term)
      );
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
  }

  get page(): any[] {
    console.log("Listo");
    const start = this.pageIndex * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }
  next() {
    if (this.pageIndex < this.totalPages - 1) this.pageIndex++;
  }

  prev() {
    if (this.pageIndex > 0) this.pageIndex--;
  }


  AllChecked() {
    const check = $('.allchk').is(":checked");
    const countscheck = $('#registros-lista tr').length;
    if (check) {
      console.log("Seleccionar Todos los Registros " +  countscheck);
      for (let i = 0; i < countscheck; i++) {
        //console.log(i);
        $(`#reg${i}`).prop("checked", true);
      }
    } else {
      for (let i = 0; i < countscheck; i++) {
        $(`#reg${i}`).prop("checked", false);
        }
    }
  }


  // #########################  Capturar el Excel y obtener los Regristros Ingresados ########################
  capturarArchivo( file: Event ) {
    this.File = ( <HTMLInputElement>file.target )?.files?.[0];
    // console.log(this.File);
  }
  eliminarFila( id: number ) {
    if (confirm("Desea borrar el Registro?") == true) {
        this.svIngresos.borrarData(id).subscribe( msg => console.log(msg));
        setTimeout(() => {this.obtenerDataIngresos();},500);
    } else {
        alert("Registro no Borrado!");
    }
  }
  SalvarRegistros() {
    // this.registro.value.dispo = $('input.idbasecolor').val();
    var idRegistros= new Array;
    const countscheck = $('#registros-lista tr').length;
    for (let i = 0; i < countscheck; i++) {
        const valor = $(`td#list-grid${i}>input`).is(":checked");
        if ( valor ) {
          const value = $(`td#list-grid${i}>input`).attr("value");
          idRegistros.push(value);
        }
    }
    let campo = ''
    if(this.registro.value.dispo != 0){
        campo += 'dispo= ' + "'" + this.registro.value.dispo + "'" + ',';
    }
    if(this.registro.value.IdCliente != 0){
      campo += ' IdCliente= ' + this.registro.value.IdCliente + ',';
    }
    if(this.registro.value.IdProgramas != 0){
      campo += ' IdProgramas= ' + this.registro.value.IdProgramas + ',';
    }
    if(this.registro.value.FacturaOrden != 0){
      campo += ' FacturaOrden= ' + "'" + this.registro.value.FacturaOrden + "'" + ',';
    }
    if(this.registro.value.Lote != 0){
      campo += ' Lote= ' + this.registro.value.Lote + ',';
    }
    if(this.registro.value.Estilo != 0){
      campo += ' Estilo= ' + "'" + this.registro.value.Estilo + "'" + ',';
    }
    if(this.registro.value.PO != 0){
      campo += ' PO= ' + "'" + this.registro.value.PO + "'" + ',';
    }
    if(this.registro.value.color != 0){
      campo += ' Color= ' + "'" + this.registro.value.color + "'" + ',';
    }
    if(this.registro.value.Talla != 0){
      campo += ' Talla= ' + "'" + this.registro.value.Talla + "'" + ',';
    }
    if(this.registro.value.Idprocesos != 0){
      campo += ' Idprocesos= ' + this.registro.value.Idprocesos + ',';
    }
    if(this.registro.value.GraphicColor != 0){
      campo += ' Urgente= ' + "'" + this.registro.value.urgente + "'" + ',';
    }
    if(this.registro.value.FechRecibo != 0){
      let fecha = this.registro.value.FechRecibo.split('-')
      let ano = fecha[0];
      let mes = fecha[1];
      let dia = fecha[2];
      let fecha2 = String(ano + '-' + mes + '-' + dia);
      campo += ' FechaRecibo= ' + "'" + fecha2 + "'" + ',';
    }
    if(this.registro.value.Descripcion != 0){
      campo += 'Descripcion= ' + "'" + this.registro.value.Descripcion + "'" + ',';
    }
    campo += " statusCashError = 'O'";

    setTimeout(() => {
      // console.log(this.datos);
      for(let i =0; i < idRegistros.length; i++) {
        //console.log(idRegistros[i]);
        //console.log(campo);
        let query = `UPDATE ingresos SET ${campo} WHERE IdRegisto = ${idRegistros[i]}`
        //console.log(query);
        this.svIngresos.putmantingresos(query).subscribe((msg:any) => {console.log(msg.ok);})
        if( i >= idRegistros.length - 1) {
          window.alert("El Proceso de Asignaciones Finalizo");
          //this.refresh();
        }
      }
    },800)
  }

  trackByTicket = (_: number, r: any) => r.Tiket;
}
