import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

import { EmpleadoService } from '../../../services/empleado/empleado.service';
import { BasicosService } from '../../../services/basico/basicos.service';

@Component({
  selector: 'app-list-jugadores',
  templateUrl: './list-jugadores.component.html',
  styleUrls: ['./list-jugadores.component.css']
})
export class ListJugadoresComponent implements OnInit {

  Data:any = [];
  Equipos:any = [];
  constructor(private svEmpleado: EmpleadoService, 
              private svBasico: BasicosService){}
  
  ngOnInit(): void {
    
  }

  CargarData(){
    this.svBasico.getEquipo().subscribe((msg:any)=>{
      this.Equipos = msg.registros;
    });
  }

  CargarLista(){
    this.svEmpleado.jugadorXEquipo(1).subscribe((msg:any)=>{
      console.log(msg.registros);
    })
  }


}
