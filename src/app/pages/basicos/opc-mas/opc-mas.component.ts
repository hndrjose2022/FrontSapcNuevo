import { Component, OnInit} from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

// Servicios
import { IngresoDataService } from '../../../services/IngresoData/ingreso-data.service';
import { BasicosService } from '../../../services/basico/basicos.service';

@Component({
  selector: 'app-opc-mas',
  templateUrl: './opc-mas.component.html',
  styleUrls: ['./opc-mas.component.css']
})
export class OpcMasComponent {

  constructor( private ingresoDataService: IngresoDataService,
               private basicosService: BasicosService,
               private fb: FormBuilder ) { }  

  public proceso: any = this.fb.group({
    proceso: ['', Validators.required],
    Id: ['', Validators.required]
  });

  public programa: any = this.fb.group({
    Campo1: ['', Validators.required],
    Id: ['', Validators.required]
  });

  public cliente: any = this.fb.group({
    Nombre: ['', Validators.required],
    Direccion: ['', Validators.required],
    IdCliente: ['', Validators.required]
  });

  public area: any = this.fb.group({
    NomArea: ['', Validators.required],
    Id: ['', Validators.required]
  });

  cont: number = 0;
  banderaSelect: boolean = false;
  areas:any = [];
  clientes:any = [];
  base:any = [];
  programas: any = [];  // [(ngModel)]="data[0].TipoCamisa"
  procesos:any = [];
  activeTab:any = '#tab1'
  activetbody:any;
  id:any;
  banderin: boolean = false;
  color_color:any;
  color_idbasecolor:any;
  color_id:any;

  pestanas() {
    $(document).ready(function(){
      $(".tab").click(function(){
        var tab_id = $(this).attr("data-tab");

        $(".tab").removeClass("active");
        $(".tab-content").removeClass("active");

        $(this).addClass("active");
        $("#" + tab_id).addClass("active");
      });
    });
 }

  ngOnInit(): void {
    this.pestanas();
    this.cargarProcesos();
    this.cargarProgramas();
    this.cargarclientes();
    this.cargarAreas();
  }


  validar() {
    this.banderaSelect = true;
  }

  validando($event: KeyboardEvent) {
    this.cont +=1
    console.log(this.cont);
  }

  evenSelect(dato:any) {
    var valor:any = $(`select.${dato}`).val()
    $(`input.${dato}`).val(valor);
  }

  limpiar() {
    this.limpiarProceso();
    this.limpiarPrograma();
    this.limpiarClientes();
    this.limpiarAreas();
  }
  /*##########################PROCESOS################# */ 
  cargarProcesos() {
    this.basicosService.cargarProcesos().subscribe((msg: any) => { 
      this.procesos = msg.registros;
    });
  }

  validarfilaProcesosr(valor: any, id: number) {
    $('select.formSelect').hide();
    $('input.nombrebase').show();
    setTimeout(() =>{
      $('input.proceso').val(valor);
      $('input.Id').val(id);
      this.id = $('input.Id').val();
    },100)
    this.banderaSelect = false;
  }
  eliminarProcesos(id: number) {
    this.basicosService.deltProcesos(id).subscribe(msg => {console.log(msg)
      this.limpiarProceso();  
      this.cargarProcesos();  
    ;})
  }

  limpiarProceso() {
    $('input.proceso').val('');
    $('input.Id').val('');
    this.id = 0;
  }
  /*#####################PROGRAMAS ###########################*/
  cargarProgramas() {
    this.basicosService.cargarProgramas().subscribe((msg: any) => { 
      this.programas = msg.registros;
    });
  }
  validarfilaProgramas(valor: any, id: number) {
    setTimeout(() =>{
      $('input.Campo1').val(valor);
        this.id = (id);  
    },100)
    this.banderaSelect = false;
  }
  eliminarProgramas(id: number) {
    this.basicosService.deltProgramas(id).subscribe(msg => {console.log(msg)
      this.limpiarPrograma();  
      this.cargarProgramas();  
    ;})
  }
  limpiarPrograma() {
    $('input.Campo1').val('');
    this.id = 0;
  }
  /**################## CLIENTES ############################*/

  cargarclientes() {
    this.basicosService.cargarClientes().subscribe((msg: any) => { 
      this.clientes = msg.registros;
    });
  }
  validarfilaClientes(valor: any, direccion:string, idcliente: number) {
    setTimeout(() =>{
    $('input.Nombre').val(valor);
    $('input.IdCliente').val(idcliente);
    $('input.Direccion').val(direccion);
      this.id = (idcliente);  
  },100)
  this.banderaSelect = false;
  }
  eliminarClientes(id: number) {
    this.basicosService.deltClientes(id).subscribe(msg => {console.log(msg)
      this.limpiarClientes();  
      this.cargarclientes();  
    ;})
  }
  limpiarClientes() {
    $('input.IdCliente').val('');
    $('input.Nombre').val('');
    $('input.Direccion').val('');
    this.id = 0;
  }

  /*#####################AREAS ###########################*/
  cargarAreas() {
    this.basicosService.cargarAreas().subscribe((msg: any) => { 
      this.areas = msg.registros;
    });
  }
  validarfilaAreas(valor: any, id: number) {
    setTimeout(() =>{
      $('input.NomArea').val(valor);
        this.id = (id);  
    },100)
    this.banderaSelect = false;
  }
  eliminarArea(id: number) {
    this.basicosService.deltAreas(id).subscribe(msg => {console.log(msg)
      this.limpiarAreas();  
      this.cargarAreas();  
    ;})
  }
  limpiarAreas() {
    $('input.NomArea').val('');
    this.id = 0;
  }


  salvarDatos() {
    console.log(this.activeTab);
    switch (this.activeTab) {
      case '#tab1-1':
        if ( this.id > 0 ) {
          this.basicosService.putProcesos(this.proceso.value, this.id).subscribe((msg:any) => {
            console.log(msg.ok)
            if(msg.ok){
              alert("Registro Modificado")
            }
          });
        } else {
          this.basicosService.postProcesos(this.proceso.value).subscribe((msg:any) => {
            console.log(msg.ok);
            if(msg.ok){
              alert("Registro Exitoso")
            }
          })
        }
        this.cargarProcesos();
        this.limpiarProceso();
      break;
      case '#tab2-2':
        if ( this.id > 0 ) {
          this.basicosService.putProgramas(this.programa.value, this.id).subscribe((msg:any) => {
            console.log(msg.ok);
            if(msg.ok){
              alert("Registro Modificado")
            }
          });
        } else {
          this.basicosService.postProgramas(this.programa.value).subscribe((msg:any) => {
            console.log(msg.ok);
            if(msg.ok){
              alert("Registro Exitoso")
            }
          });
        }
        this.cargarProgramas();
        this.limpiarPrograma();
      break;
      case '#tab3-3':
        if(this.id> 0) {
          this.cliente.value.Nombre =  $('input.Nombre').val();
          this.cliente.value.Direccion =  $('input.Direccion').val();
          this.basicosService.putClientes(this.cliente.value, this.id).subscribe((msg:any) => {
            console.log(msg.ok);
            if(msg.ok){
              alert("Registro Modificado")
            }
          });
        } else {
          this.basicosService.postClientes(this.cliente.value).subscribe((msg:any) => {
            console.log(msg.ok);
            if(msg.ok){
              alert("Registro Exitoso")
            }
          });
        }
        this.cargarclientes();
        this.limpiarClientes();
      break;
      case '#tab4-4':
        if(this.id> 0) {
          this.area.value.NomArea =  $('input.NomArea').val();
          this.basicosService.putAreas(this.area.value, this.id).subscribe((msg:any) => {
            console.log(msg.ok);
            if(msg.ok){
              alert("Registro Modificado")
            }
          });
        } else {
          this.basicosService.postAreas(this.area.value).subscribe((msg:any) => {
            console.log(msg.ok);
            if(msg.ok){
              alert("Registro Exitoso")
            }
          });
        }
        this.cargarAreas();
        this.limpiarAreas();
      break;
    }
  }

}
