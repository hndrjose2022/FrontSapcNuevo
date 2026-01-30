import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

// Servicios
import { IngresoDataService } from '../../../services/IngresoData/ingreso-data.service';
import { BasicosService } from '../../../services/basico/basicos.service';
// Interfaces
import { pesoCamisas } from '../../../interfaces/pesos.interface';


@Component({
  selector: 'app-opc-estilos',
  templateUrl: './opc-estilos.component.html',
  styleUrls: ['./opc-estilos.component.css']
})
export class OpcEstilosComponent implements OnInit {
    public colores: any = this.fb.group({
    color: ['', Validators.required],
    idbasecolor: ['', Validators.required],
    peso: ['', Validators.required],
    Id: ['', Validators.required]
  });

  public bases: any = this.fb.group({
    nombase: ['', Validators.required],
    Idbase: ['', Validators.required],
  });

  public camisas: any = this.fb.group({
    descripcion: ['', Validators.required],
    Id: ['', Validators.required],
  });

  public tallas: any = this.fb.group({
    talla: ['', Validators.required],
    idcliente: ['', Validators.required],
    Id: ['', Validators.required]
  });

  public peso: any = this.fb.group({
    Talla: ['', Validators.required],
    Peso: ['', Validators.required],
    Denominacion: ['', Validators.required],
    idEstiloCamisa: ['', Validators.required],
    idCliente: ['', Validators.required],
    idBase: ['', Validators.required],
    Id: ['', Validators.required]
  });

  public likebuscar: any = this.fb.group({
    valor: ['', Validators.required],
    Idcolor: ['', Validators.required],
    Idtalla: ['', Validators.required],
    idcliente: ['', Validators.required]
  })

  cont: number = 0;
  banderaSelect: boolean = false;
  colors:any = [];
  talls:any = [];
  base:any = [];
  shirth: any = [];  // [(ngModel)]="data[0].TipoCamisa"
  t_shirt: any = [];
  cliente:any = [];
  activeTab:any = '#tab1'
  activetbody:any;
  id:any = 0;
  option = ""
  pesos:any = [];
  itemPesos: any = [];
  campo:any = 0;
  valor:any = 0;

  color_color:any;
  color_idbasecolor:any;
  color_id:any;
  arrcolor: any =[];
  data: any = [];
  tallaXC:any = [];
  tallas2:any = [];
  searchTerm = '';

  constructor(private fb: FormBuilder,public ingresoDataService: IngresoDataService,
                  public basicosService: BasicosService ) { }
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
    this.cargarcolores();
    this.cargartalla();
    this.cargarbase();
    this.cargarcamisas();
    this.cargarCliente();
    this.cargarpesos();

    this.OnSelect();

    this.filtered;
  }

  refresh() {
    window.location.reload();
  }

  // ------------------------------------ CARGA DE DATOS ---------------------------------
  cargarcolores() {
    this.basicosService.cargarColores().subscribe((msg: any) => { 
      this.colors = msg.registros;
    });
  }
  cargarCliente() {
    this.basicosService.cargarClientes().subscribe((msg: any) => { 
      this.cliente = msg.registros;
    });
  }
  cargarbase() {
    this.basicosService.cargarbase().subscribe((msg: any) => { 
      this.base = msg.registros;
    });
  }
  cargarbaseXcolor() {
    this.basicosService.cargarbase().subscribe((msg: any) => { 
      this.base = msg.registros;
    });
  }
  cargartalla() {
    this.basicosService.cargarTallas().subscribe((msg: any) => { 
      this.talls = msg.registros;
    });
  }
  cargarcamisas() {
    this.basicosService.cargarCamisas().subscribe((msg: any) => { 
      this.shirth = msg.registros;
      this.t_shirt = msg.registros;
    });
  }
  cargarpesos() {
    this.basicosService.cargarpesos(this.campo, this.valor).subscribe((msg: any) => { 
      //console.log(msg.registros);
      this.pesos = msg.registros;
    });
  }

  // ------------------------------------ FILTRADO DE DATOS ---------------------------------
  // --- Acciones ---
  onSearch(term: string) {
    this.searchTerm = term;
    console.log(this.searchTerm);
    
  }

  // --- Derivados ---
  get filtered(): pesoCamisas[] {
    const term = this.searchTerm.trim().toLowerCase();
      
      if (!term) return this.pesos;
      return this.pesos.filter(row =>
        Object.values(row).join(' ').toLowerCase().includes(term)
      );
  }


  // -------------------VALIDACIONES DE LOS DATOS ---------------------------
  elegircamisa(color: any) {
    console.log(this.likebuscar.value.Idtalla)
    let campo = 'Estilo_Camisa'
    let valor = '0';
    if(this.likebuscar.value.Idcolor > 0) {
      console.log("camisas");
      valor = this.likebuscar.value.Idcolor;
      campo = 'Estilo_Camisa'
    } else if (this.likebuscar.value.Idtalla != '') {
      console.log("tallas");
      valor = this.likebuscar.value.Idtalla;
      campo = 'Talla'
    } else if (this.likebuscar.value.idcliente > 0) {
      valor = this.likebuscar.value.idcliente;
      campo = 'cliente'
    }
    setTimeout(()=>{
      this.basicosService.cargarpesos( campo, valor ).subscribe( (msg: any) => {
        if(msg.ok) {
          this.pesos = Object.values(msg.registros);
        }
      }, (err)=> {
        console.log("A ocurrido un error");
        console.log(err);
      }); 
    },200);
  }
  validarfilacamisas(valor: any, id: number) {
    setTimeout(() =>{
     $('input.Id').val(id);
     $('input.descripcion').val(valor);
       this.id = (id);  
   },100)
   this.banderaSelect = false;
  }
  validarfilaTbodytalla(valor: any, idcliente:string, cliente:string, id: number) {
    this.cargarCliente();
    setTimeout(() =>{
     $('input.Id').val(id);
     $('input.talla').val(valor);
     $('input.idcliente').val(idcliente);
     // $('input.nomcliente').val(cliente);
       this.id = (id);  
       this.option = cliente
        },100)
   this.banderaSelect = false;
  }
  validarTabs(e: any) {
    console.log(e.target);
  }
  validar(e: any) {
    console.log(e.target);
    $(e.target).hide();
    this.banderaSelect = true;
  }
  validarselect(e: any) {
    console.log(e.target);
    // this.banderaSelect = false;
  }
  validarfilaTbodycolor(valor: any, idbase:any, base:any, id: number, peso:any) {
    this.cargarbase();
    $('select.formSelect').hide();
    $('input.nombrebase').show();
    setTimeout(() =>{
      $('input.color').val(valor);
      $('input.idbasecolor').val(idbase);
      this.option = base;
      //$('input.nombrebase').val(base);
      $('input.peso').val(peso);
      $('input.Id').val(id);  
      this.id = $('input.Id').val();
    },100)
    this.banderaSelect = false;
  }
  validarfilaTbodybase(valor: any, id: number) {
     setTimeout(() =>{
      $('input.nombase').val(valor);
        this.id = (id);  
    },100)
    this.banderaSelect = false;
  }
  // ------------------- VALIDACION DE CAJA SELECT DE CLIENTES ---------------------------
  OnSelect() {
    $(`#idCliente`).on('change',()=>{
      console.log("Funcionando");
      var idCliente: number = Number($(`#idCliente`).val());
      this.basicosService.cargarTallasClientes(idCliente).subscribe((msg: any) => {
         this.tallaXC = msg.registros;
      });
    });
  }
  // -------------------------------------------------------------------------------------
  validarfilapesos(talla: any, peso: string, denominacion: string, idCamisa:number, camisa: string, 
                   idcliente:number, cliente: string, idbase:number, Descripcion: string, id: number) {

    this.cargarCliente();
    setTimeout(() =>{ 
     $('input.Id').val(id);
     this.itemPesos[0] = talla; 
     $('input.Talla').val(talla);
     this.itemPesos[1] = peso;
     this.itemPesos[2] = denominacion;
     $('input.Denominacion').val(denominacion);

     this.itemPesos[3] = idCamisa;
     $('input.idEstiloCamisa').val(idCamisa);
     this.itemPesos[4] = camisa;
    
     this.itemPesos[5] = idcliente;
     $('input.idCliente').val(idcliente);
     this.itemPesos[6] = cliente;
    
     this.itemPesos[7] = idbase;
     $('input.idBase').val(idbase);
     this.itemPesos[8] = Descripcion;

     this.id = (id);  

   },100)
   this.banderaSelect = false;
  }
  // -------------------MANIPULACION DEL FORMULARIO ---------------------------
  selectValue(e: any) {
    $('input.Denominacion').val(e.target.value);
  }
  evenSelect(dato:any) {
    var valor:any = $(`select.${dato}`).val()
    var idCliente: number = Number($(`select.${dato}`).val())
    $(`input.${dato}`).val(valor);
  }
  adArray(valor: any) {
    let bandera = true;
    $(`.${valor}`).val("");
    $(`.${valor}`).focus();
    for(let i=0; i<= this.tallas2.length ; i++) {
      if( this.tallas2[i] === valor ){
        this.tallas2.splice(i, 1);
        bandera = false
      }
    }
    if(bandera) {
      this.tallas2.push(valor);
    }
  }
  // ------------------- LIMPIAR CAMPOS ---------------------------
  eliminarTallas(id: number) {
    this.basicosService.delttallas(id).subscribe(msg => {console.log(msg)
      this.limpiartalla();  
      this.cargartalla();  
    ;})
  }
  limpiartalla() {
    $('input.Id').val('');
    $('input.talla').val('');
    $('input.idcliente').val('');
    $('input.nomcliente').val('');
    this.id = 0;
  }
  limpiarColores() {
    $('input.color').val('');
    $('input.idbasecolor').val('');
    $('input.nombrebase').val('');
    $('input.peso').val('');
    $('input.Id').val('');  
    this.id = 0;
  }
  eliminarColores(id: number) {
    this.basicosService.deltcolores(id).subscribe(msg => {console.log(msg)
      this.limpiarColores();  
      this.cargarcolores();  
    ;})
  }
  eliminarBase(id: number) {
    this.basicosService.deltBase(id).subscribe(msg => {console.log(msg)
      this.limpiarbase();  
      this.cargarbase();  
    ;})
  }
  limpiarbase() {
    $('input.nombase').val('');
    this.id = 0;
  }
  eliminarpesos(id: number) {
    this.basicosService.deltpesos(id).subscribe(msg => {console.log(msg)
      this.limpiarpesos();  
      this.cargarpesos();  
    ;})
  }

  limpiarpesos() {
    $('input.Id').val('');
    $('input.Talla').val('');
    $('input.Peso').val('');
    $('input.Denominacion').val('')
    $('input.idEstiloCamisa').val('');
    $('input.idCliente').val('');
    $('input.idBase').val('');
    this.id = 0;
  }
  eliminarCamisa(id: number) {
    this.basicosService.deltCamisas(id).subscribe(msg => {console.log(msg)
      this.limpiarcamisas();  
      this.cargarcamisas();  
    ;})
  }
  limpiarcamisas() {
    $('input.Id').val('');
    $('input.descripcion').val('');
    this.id = 0;
  }
  limpiar() {
    // this.limpiarColores();
    // this.limpiarbase();
    // this.limpiarcamisas();
    // this.limpiartalla();
  }

  // ------------------- SERVICIOS DE ACTUALIZACION Y CREACION DE DATOS ---------------------------
  salvarDatos(opcn:number ) {
    switch (opcn) {
      case 1:
        if ( this.id > 0 ) {
          console.log("Modificar Datos de Colores");
          this.colores.value.color = $('input.color').val();
          this.colores.value.idbasecolor = $('input.idbasecolor').val();
          this.colores.value.peso = $('input.peso').val();
          this.colores.value.Id = this.id;     
            this.basicosService.modColore(this.colores.value, this.id).subscribe( (msg:any) => {
            console.log(msg.ok);
          });
        }else {
          console.log("Salvar Datos de Colores");
          this.basicosService.salvarColore(this.colores.value).subscribe( (msg:any) => {
            console.log(msg.ok);
          });
        }
        this.limpiarColores();
        this.cargarcolores();
      break;
      case 2:
        if ( this.id > 0 ) {
          this.bases.value.nombase = $('input.nombase').val();
    
          this.bases.value.Idbase = this.id;
          console.log(this.bases.value);
          this.basicosService.modBasecolor(this.bases.value, this.id).subscribe((msg: any) => {console.log(msg.ok);});
          this.limpiarbase();
          this.cargarbaseXcolor();
        } else {
          console.log("Salvar Datos de Bases");
          this.basicosService.salvarBase(this.bases.value).subscribe( (msg:any)=> {console.log(msg.ok);})
          this.limpiarbase();
          this.cargarbaseXcolor();
        }
      break;
      case 3:
        if(this.id> 0) {
          this.camisas.value.descripcion = $('input.descripcion').val();
    
          this.camisas.value.Id = this.id;
          console.log(this.camisas.value);
          this.basicosService.salvarCamisas(this.camisas.value, this.id).subscribe((msg: any) => {console.log(msg.ok);});
          this.limpiarcamisas();
          this.cargarcamisas();
        } else {
          console.log("Salvar Datos de Camisas");
          this.basicosService.IncertarCamisas(this.camisas.value).subscribe( (msg:any)=> {console.log(msg.ok);})
          this.limpiarcamisas();
          this.cargarcamisas();
        }
        console.log("Salvar Datos de Camisas");
      break;
      case 4:
        if ( this.id> 0 ) {
          this.tallas.value.Id = this.id;
          this.tallas.value.talla = $('input.talla').val();
          this.tallas.value.idcliente = $('input.idcliente').val();
          console.log(this.tallas.value);
          this.basicosService.modtallas(this.tallas.value, this.id).subscribe((msg:any)=> {console.log(msg.ok);})
        } else {
          console.log("Salvar Datos de Tallas");
          this.basicosService.salvartalla(this.tallas.value).subscribe((msg:any)=> {console.log(msg.ok);});
        }
        this.limpiartalla();
        this.cargartalla();
      break;
      case 5:
        console.log(this.tallas2 +  ` Id Seleccionado: ` + this.id);
         if ( this.id > 0 ) {
           const count = this.tallas2.length
           for( let i= 0; i <= count ; i++ ){
             const checklist = $(`#box${i}`).is(":checked");
             if ( checklist ) {
                this.peso.value.Peso = $(`#cant${i}`).val();
                this.peso.value.Talla = $(`#box${i}`).val();
                this.peso.value.Denominacion = $('input.Denominacion').val();
                this.peso.value.idEstiloCamisa = $('input.idEstiloCamisa').val();
                this.peso.value.idCliente = $('input.idCliente').val();
                this.peso.value.idBase = $('input.idBase').val();
                this.basicosService.salvarpesos(this.peso.value, this.id).subscribe((msg:any) => {
                  if(msg.ok){
                    alert("El Registro Fue Ingresado Satisfactoriamente");
                   }else {
                    alert(" Hubo un Problema con la Comunicacion del Servidor ")
                   }
                });
            }
          }
        }else {
          const count = $('.box input').length;
          for( let i= 0; i <=count ; i++ ){
            const checklist = $(`#box${i}`).is(":checked");
            console.log("Chebox: " + checklist);
            if ( checklist ) {
                this.peso.value.Peso = $(`#cant${i}`).val();
                this.peso.value.Talla = $(`#box${i}`).val();
                this.peso.value.Denominacion = $('input.Denominacion').val();
                this.peso.value.idEstiloCamisa = $('input.idEstiloCamisa').val();
                this.peso.value.idCliente = $('input.idCliente').val();
                this.peso.value.idBase = $('input.idBase').val();

                console.log(this.peso.value);
                this.basicosService.Incertarpesos(this.peso.value).subscribe((msg:any)=> {
                   if(msg.ok){
                    alert("El Registro Fue Ingresado Satisfactoriamente");
                   }else {
                    alert(" Hubo un Problema con la Comunicacion del Servidor ")
                   }
                });
            }
          // this.cargarpesos();
          // this.limpiarpesos();
          // setTimeout(() =>{
          //   this.refresh();
          // },100)
        }
      break;
    }
  }
}
}
