import { Component, OnInit } from '@angular/core';
import { NgModule } from '@angular/core';
import * as $ from "jquery";
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';

// Servicios
import { IngresoDataService } from '../../../services/IngresoData/ingreso-data.service';
import { BasicosService } from '../../../services/basico/basicos.service';



@Component({
  selector: 'app-edit-estilo',
  templateUrl: './edit-estilo.component.html',
  styleUrls: ['./edit-estilo.component.css']
})
export class EditEstiloComponent implements OnInit {

    public estilo: any = this.fb.group({
    Id: ['', Validators.required],
    estilos: ['', Validators.required],
    imagen: ['', Validators.required],
    IdtipoCamisa: ['', Validators.required],
    tipoCamisa: ['', Validators.required],
    idgenero: ['', Validators.required],
    cliente: ['', Validators.required],
    nombrecliente: ['', Validators.required]
  });

  public cargas: any = this.fb.group({
    Id: ['', Validators.required],
    idBase: ['', Validators.required],
    talla: ['', Validators.required],
    piezas: ['', Validators.required],
    color: ['', Validators.required],
    destino: ['', Validators.required]
  });

  public colorss:any = this.fb.group({
    idcolor: ['', Validators.required]
  });

  imgEstilo = 'PC147N2.png';
  data: any = [];
  tallas: any = [];
  tallas2: any = [];
  camisas: any = [];
  clientes: any = [];
  coloresData: any = [];
  coloresDataxEstilo: any = [];
  colores: any = [];
  colors: any = [];
  idcolor: number = 0;
  resultados:any = [];
  colorBase = 0;
  comprocolors = false;
  carga: any = [];
  cargaData: any = [];
  bases: any = [];
  Idestilo: number = 0;
  igenero: number = 0;
  genero: number = 0;
  registrosCargas: any;

  file: any = " ";
  banderaSelect: boolean = false;
  banderaModal: boolean = false;
  banderaModalreff: boolean = false;
  bdEst: boolean = true;
  optRadios = [ {'hombre': 1}, {'mujer': 2}, {'nino': 3}, {'unisex': 4}]

  constructor(  private fb: FormBuilder,
                public ingresoDataService: IngresoDataService,
                public basicosService: BasicosService, private actroute: ActivatedRoute ) {
                this.actroute.queryParams.subscribe(
                  params => {
                    this.Idestilo =  params['id'];
                  }
                )
                this.ingresoDataService.cargarEstilo(this.Idestilo).subscribe((msg: any) => {
                  this.data = msg.registros;
                  this.imgEstilo = this.data[0].Imagenes;
                  //console.log(this.data);
                  setTimeout(() =>{
                    this.cargarCamisas();
                    this.cargarClientes();
                    this.cargarColores();
                    this.cargarRadio( this.data[0].idgenero );
                    this.cargarCargas( this.data[0].Id );
                    this.cargarColoresXIdEstilo(this.data[0].Id);
                    this.cargarcolresXestilo(this.data[0].Estilo);
                    this.igenero = this.data[0].idgenero;
                      this.basicosService.cargarTallasClientes(this.data[0].IdCliente).subscribe((msg: any) => {
                        this.tallas = msg.registros;
                      });
                      this.basicosService.cargarbase().subscribe((msg: any) => { this.bases = msg.registros});
                  }, 300);
                 }
               );
  }
  ngOnInit(): void {
    
  }

  mostrar( valor: any): void {
    this.igenero = valor;
  }
  // ******************************  CARGAR DATOS BASICOS ******************************//
  cargarCamisas() {
    this.basicosService.cargarCamisas().subscribe((msg: any) => { this.camisas = (msg.registros)
    });
  } 
  cargarClientes() {
    this.basicosService.cargarClientes().subscribe((msg: any) => {this.clientes = msg.registros
    });
  } 
  cargarColores() {
    this.basicosService.cargarColores().subscribe((msg: any) => {this.coloresData = msg.registros
    });
  }
  cargarColoresXIdEstilo( id: number ) {
    this.basicosService.cargarColorXEstilo( id ).subscribe((msg: any) => {this.coloresDataxEstilo = msg.registros
    });
  } 
  cargarCargas( id: number ) {
    this.basicosService.getCargasXEstilo( id, this.idcolor ).subscribe( (msg: any) => {
      if(msg.ok) {
        this.carga = msg.registros;
      }
    }); 
  }
  cargarcolresXestilo(estilo: string) {
     this.ingresoDataService.cargaringresoXEstilo(estilo).subscribe( (msg: any) =>{
      if(msg.ok) {
        this.comprocolors = msg.ok;
        this.colors = msg.registros;
        this.bdEst = false;
      }
    })
  }

  cargarRadio( idgenero: number ): void{
    const contSeclet = $('.opciones :input')
    const contRadio = $('.opciones :input')
    for (let i = 1; i <= contRadio.length; i++) {
       if ($(`#${i}`).attr('value') === String(idgenero)) {
          $(`#${i}`).prop("checked", true);
       }
    }
  }

  onChange(deviceValue: any) {
    this.colorBase = deviceValue;
    this.basicosService.cargarColorXBase(deviceValue).subscribe((msg: any ) => {
    this.colores = msg.registros;
    }, (err) => {
      this.colores.length = 0;
      console.log("No hay colores para Mostrar");
    });
  }

  onChangeColor(color: any) {
    setTimeout(()=>{
      this.basicosService.getCargaEstClr( this.Idestilo, this.colorss.value.idcolor ).subscribe( (msg: any) => {
        if(msg.ok) {
          this.carga = Object.values(msg.registros);
          // console.log(this.carga);
        }
      }, (err)=> {
        console.log("A ocurrido un error");
        console.log(err);
      }); 
    },200)
  }

  // #########################  Capturar el Excel y obtener los Regristros Ingresados ########################
  capturarArchivo( file: Event ) {
    this.file = ( <HTMLInputElement>file.target )?.files?.[0];
    //console.log(this.file);
  }

  // ******************************  FIN CARGAR DATOS BASICOS ******************************//
  // ******************************  FUNCIONES DE CAPRUTA DE DATOS ******************************//
  validar() {
    this.banderaSelect = true;
  }

  AllChecked() {
    const check = $('.allchk').is(":checked");
    const countscheck = $('#registros-lista div').length;

    //console.log(countscheck);
    if (check) {
      for (let i = 0; i < countscheck; i++) {
        $(`#${i}`).prop("checked", true);
        var indx = $(`#${i}`).val();
        //console.log(indx);
        
        this.cargaData.push(indx);
        }
    } else {
      for (let i = 0; i < countscheck; i++) {
        $(`#${i}`).prop("checked", false);
      }
      this.cargaData = [];
    }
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

  adArrayCargas(valor: any) {
    let bandera = true;
    for(let i=0; i<= this.cargaData.length ; i++) {
      if( this.cargaData[i] === valor ){
        this.cargaData.splice(i, 1);
        bandera = false;
      }
    }
    if(bandera) {
      this.cargaData.push(valor);
    }
  }

  limpiarChecbox() {
    const countschecklist = $('.box :input').length;
    setTimeout(() => {
      let f = 0 
      for (f = 0; f < countschecklist - 1; f++) {
        const checklist = $(`#box${f}`).is(":checked");
        $('.cajas').prop("checked", false);
      }
    }, 500);
  }

  eliminarFila( id: number ) {
    if (confirm("Desea borrar el Registro?") == true) {
        this.basicosService.DelCargas(id).subscribe( msg => {
          //console.log(msg)
          this.cargarCargas( this.data[0].Id );
        });
    } else {
        alert("Registro no Borrado!");
    }
  }

  // ******************************  FIN FUNCIONES DE CAPRUTA DE DATOS ******************************//
  // ******************************  FUNCIONES PARA EL ENVIO DE DATOS ******************************//

  procesarData() {
    const countschecklist = $('.box :input').length;
    this.cargas.value.Id = this.Idestilo;
    if (this.cargas.value.color === '') {
      this.cargas.value.color = 99;
    } else {
      this.cargas.value.idBase = 0
    }
    for (let f = 0; f < countschecklist - 1; f++) {
      const checklist = $(`#box${f}`).is(":checked");
      if (checklist) {
        this.cargas.value.talla = $(`#box${f}`).val()
        this.cargas.value.piezas = $(`#cant${f}`).val()
        //console.log(this.cargas.value);
        this.basicosService.postCargas(this.cargas.value).subscribe(msg => {
          //console.log(msg);
          this.cargarCargas(this.data[0].Id);
        });
        // console.log($(`#box${f}`).val());
        // console.log( $(`#cant${f}`).val() );
      } 
    }
  }

  copiarcargas() {
    this.basicosService.copyCargas(this.cargaData).subscribe((msg: any)=>{
      this.eliminarRgCopi(msg.registros);
    });
  }

  eliminarRgCopi(reg: number){
    for(let i=0; i <= reg - 1; i++){ 
      // console.log(this.cargaData[i]);
      this.basicosService.DelHCargas(this.cargaData[i]).subscribe((msg: any)=>{
        // console.log(`Recargando en: ${i}`);
        if( i >= reg - 1){
          console.log("racargando");
          this.cargarCargas( this.data[0].Id );
          this.cargaData = [];
       }
      });
    }
  }

    enviarData() {
    this.estilo.value.Id = this.Idestilo;
    this.estilo.value.idgenero = this.igenero;
    // console.log(this.estilo.value);
    this.ingresoDataService.modfEstilo(this.estilo.value).subscribe(msg => 
      console.log(msg));
    setTimeout(() => {
      if ( this.file.name === undefined ) {
        console.log("no hay archivo para subir");
      } else {
        this.ingresoDataService.actualizarFoto(this.file, this.data[0].Id).subscribe( msg => console.log(msg) );
        console.log("Img Guardada");   
      }
      setTimeout(() => {
        window.location.reload();
      },1000)
    },400)
  }

}
