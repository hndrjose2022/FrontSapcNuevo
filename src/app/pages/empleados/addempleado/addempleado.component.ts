import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

import { EmpleadoService } from '../../../services/empleado/empleado.service';
import { BasicosService } from '../../../services/basico/basicos.service';

@Component({
  selector: 'app-addempleado',
  templateUrl: './addempleado.component.html',
  styleUrls: ['./addempleado.component.css']
})
export class AddempleadoComponent implements OnInit {

  public ingresos: any = this.fb.group({
    Id_jugador: ['', Validators.required],
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    cedula: ['', Validators.required],
    fecha_nac: ['', Validators.required],
    equipo: ['', Validators.required],
    carnet: ['', Validators.required],
    f_alta: ['', Validators.required],
    f_baja: ['', Validators.required],
    telefono: ['', Validators.required]
  });


  banderaButton = true

  depto: number;
  puesto: number;
  idEmpleado: number = 0;
  Data:any = [];
  Departamento:any = [];
  Puesto:any = [];

  constructor(private svEmpleado: EmpleadoService, private actroute: ActivatedRoute, private fb: FormBuilder, 
              private svBasico: BasicosService){
                this.actroute.queryParams.subscribe(
                  params => {
                    this.idEmpleado =  params['id'];
                    this.ingresos.value.Id_Empleado = this.idEmpleado;
                    this.cargarUnJugador(this.idEmpleado)
                  }
                );
              }

  
  ngOnInit(): void { 
    this.CargarData();
    // this.escucharListaDepto();
    // this.escucharListaPuesto();
   }

  CargarData(){
    this.svBasico.getEquipo().subscribe((msg:any)=>{
      this.Departamento = msg.registros;
    });
  }

  cargarUnJugador( id:number ) {
    this.svEmpleado.UnJugador(id).subscribe((msg:any)=>{
      console.log(msg.registros);
      if(msg.ok){
        this.Data = msg.registros
      }
    });
  }


  escucharListaDepto(){
    $('#depto').on('change', ()=>{
      
      console.log($('#depto').val());
      //console.log(this.ingresos.value);
    });
  }

  escucharListaPuesto(){
    $('#puesto').on('change', ()=>{
      
      console.log($('#puesto').val());
    });
  }

  salvar(){
    var inps= document.getElementsByTagName('input');
    var k:any
    var i = 0
    // for(k in inps){
    //     if(inps[k].value==''){
    //         $(`#${inps[k].id}`).addClass('marca');
    //         //alert("Debe Completar "+inps[k].name);
    //         i++
    //     }
    // }
    setTimeout(()=>{
      if(i > 0) {
        alert('Debede Llenar los Campos Vacios')
      }else {
        this.ingresos.value.Id_Empleado = this.idEmpleado;
        this.ingresos.value.equipo = $('#equipo').val();

        if (this.ingresos.value.fecha_nac) {
          var fecN = this.ingresos.value.fecha_nac.split('-');
          var hoy:any = new Date();
          var edad = hoy.getFullYear() - fecN[0];
          let diferenciaMeses = hoy.getMonth() - fecN[1]
          if (diferenciaMeses < 0 || (diferenciaMeses === 0 && hoy.getDate() < fecN[2])) {
             edad--;
          }
          this.ingresos.value.edad = edad;
        }

        console.log(this.ingresos.value);
        this.svEmpleado.addjugador(this.ingresos.value).subscribe((msg:any)=>{
          console.log(msg.ok);
          if(msg.ok) {
              this.svEmpleado.UltmoID().subscribe((msg:any)=>{
                this.idEmpleado = msg.registros + 1
                console.log(this.idEmpleado);
              });
            	alert('El Registro fue ingresado Correctamente')
          }
        });
      }
    },200);
  }
}
