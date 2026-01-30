import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

// Models
import { CargaModalService } from '../../../services/modals/carga-modal.service';

// Services
import { BasicosService } from '../../../services/basico/basicos.service';
import { IngresoDataService } from '../../../services/IngresoData/ingreso-data.service';

@Component({
  selector: 'app-ingreso-reg',
  templateUrl: './ingreso-reg.component.html',
  styleUrls: ['./ingreso-reg.component.css']
})
export class IngresoRegComponent implements OnInit {

   public flujo = ({
    IdRegistro: [] ,
    DescArea: {}
  });

  public formsSubmit = false;

  public wipOrder: any = this.fb.group({
    IdRegistro: ['', Validators.required],
    OrdenTrab: ['', Validators.required],
    Estado: ['', Validators.required],
    FechaInicio: ['', Validators.required],
    Area: ['', Validators.required],
    Ticket: ['No', Validators.required],
  });

  public fbcliente:  any = this.fb.group({
    Idcliente: ['', Validators.required],
    fechaRegistro: ['']
  });


  idregistro: any = [];
  sareas: any = [];
  status = 'N'
  data: any = [];
  cliente: number = 0;
  orderWip: any;
  File : any;
  arrAreas: any = [];
  Clientes: any = [];
  arrEstdos: any = [];
  areaelegida = '';
  error: boolean = true;
  mensaje:any = [] ;
  datos: any = [];
  bandera = true;
  banderaModal: boolean = false;
  loader = false;

  constructor( private fb: FormBuilder, private svBasicos: BasicosService, private ingservice: IngresoDataService,
    private svmodalCargas: CargaModalService
  ){}

  ngOnInit(): void {
    this.svBasicos.cargarAreas().subscribe((msg: any ) => {this.arrAreas = msg.registros });
    this.svBasicos.cargarEstados().subscribe((msg: any ) => this.arrEstdos = msg.registros);
    this.cargarSAreas();
    this.cargarCliente();
  }
  showLoader() {
    this.loader = true;
  }

  hideLoader() {
    this.loader = false;
  }
  // #########################  CARGAR REGISTROS #######################################

  cargarCliente() {
    this.svBasicos.cargarClientes().subscribe( (msg: any) => {
      this.Clientes = msg.registros;
    });
  }

  cargarSAreas() {
      this.svBasicos.cargarSAreas().subscribe( (msg: any) => {
        this.sareas = msg.registros;
      });
  }

  cargarmaxOrderWip( idcliente: number ) {
    this.ingservice.getmaxorderWip( idcliente ).subscribe((msg:any) => { 
      console.log(msg.ok);
      this.orderWip = msg.registros;
    }, err => {
      console.log(err);
    });
  }

  obtenerDataStatus() {
    let fecha2 = '';
    let dia2 = '';
    this.status = 'N';
    if (this.fbcliente.value.fechaRegistro != '') {
      let fecha = this.fbcliente.value.fechaRegistro.split('-')
      let ano = fecha[0];
      let mes = fecha[1];
      let dia = fecha[2];
      if (dia >= 10) {
        fecha2 = String(ano + '-' + mes + '-' + dia);
      } else {
        dia2 = dia.split('');
        fecha2 = String(ano + '-' + mes + '-' + dia);
      }
    } else {
      fecha2 = 'No';
    }
    this.showLoader();
    this.ingservice.obtenerDataxStatus( this.status, this.fbcliente.value.Idcliente, fecha2 ).subscribe( (msg: any)=> {
      this.data = Object.values(msg.registros);
      this.cargarmaxOrderWip(this.data[0].IdCliente);
      this.hideLoader();
    }, (err:any) => {
      this.error = err.error.err;
      this.data = [];
      console.log(this.error);
      this.hideLoader();
    });
  }

  // #########################  Capturar el Excel y obtener los Regristros Ingresados ########################
  capturarArchivo( file: Event ) {
    this.File = ( <HTMLInputElement>file.target )?.files?.[0];
  }

  subirArchivo() {
    console.log("Iniciando Loader");
    this.showLoader();
    this.cliente = this.fbcliente.value.Idcliente;
    if( this.File === undefined) {
      alert("Debe de elejir un Archivo a Subir");
      return; 
    } else if( this.cliente === 0){
      alert("Debe de seleccionar un Cliente");
      return;
    }
    this.ingservice.subirArchivo(this.File, this.cliente).subscribe( (msg:any) => {
      this.hideLoader();
      console.log(msg.Duplicados);   
      if( msg.Duplicados.length > 0 ) {
          alert(`Se Genero Archivos Duplicados  ${ JSON.stringify(msg.Duplicados) }`)
      } 
      alert(msg.registros)
    });
  }


// ############################### ###################################################### #########################
// ###############################   Manipular la lista de Registros para su Asignacion #########################
  AllChecked() {
    const check = $('.allchk').is(":checked");
    const countscheck = $('#registros-lista tr').length;
    if (check) {
      for (let i = 0; i < countscheck; i++) {
        $(`#${i}`).prop("checked", true);
        }
    } else {
      for (let i = 0; i < countscheck; i++) {
        $(`#${i}`).prop("checked", false);
        }
    }
  }

  adArray(valor: any) {
    let bandera = true;
    for(let i=0; i<= this.datos.length ; i++) {
      if( this.datos[i] === valor ){
        this.datos.splice(i, 1);
        bandera = false
      }
    }
    if(bandera) {
      this.datos.push(valor);
    }
     // console.log(this.datos);
  }
  // ############################### ###################################################### #########################

  // ############################### PROCESAR LA INFORMACION ############################## #########################

ProcesarData() {
  this.showLoader();
  var idRegistros= new Array;
  const countscheck = $('#registros-lista tr').length;

  for (let i = 0; i < countscheck; i++) {
      const valor = $(`#${i}`).is(":checked");

     if ( valor ) {
        const value = $(`#${i}`).attr("value");
        idRegistros.push(value);
     }
  }
  setTimeout(()=>{
    const countschecklist = $('.list-Area input').length;
    const checkallAreas = $('#MarcarTodos').is(":checked");
    var i= 0;
    var b= 0; 
    var id = setInterval(()=>{
      this.flujo.IdRegistro = idRegistros[i];
      this.flujo.DescArea = JSON.stringify(this.datos);
      this.formsSubmit = true;
      this.wipOrder.value.IdRegistro = idRegistros[i];
      console.log(this.wipOrder.value);

      if(this.bandera){
        this.bandera = false
        this.ingservice.insertWipOrder(this.wipOrder.value).subscribe( (msg:any) => {
          this.status = 'A';
          if(msg.ok){
            console.log(idRegistros[i]);
            this.ingservice.cambioDataxStatus( idRegistros[i], this.status ).subscribe( (msg: any) => {
              if(msg.ok){
                this.bandera = true;
                console.log("Modificado");
                this.ingservice.asignarFujo(idRegistros[i], this.flujo.DescArea).subscribe( msg => msg );
                i++
              }
            });
          }
        });
        if( i == idRegistros.length -1 ) {
          clearInterval(id);
          this.hideLoader();
          window.alert("El Proceso de Asignaciones Finalizo");
          setTimeout(()=>{ 
            this.obtenerDataStatus(); 
           },500);
        }
      }else {
        if(b==5) {
          clearInterval(id);
          this.hideLoader();
          window.alert("El Proceso de Asignacion no fue finalizado");
          setTimeout(()=>{
            this.obtenerDataStatus(); 
          },500);
        }
        b++;
      }
    },820);
  },1000);
}

}
