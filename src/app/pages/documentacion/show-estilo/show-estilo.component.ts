import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";

// Models
import { CargaModalService } from '../../../services/modals/carga-modal.service';


// Services
import { BasicosService } from '../../../services/basico/basicos.service';
import { IngresoDataService } from '../../../services/IngresoData/ingreso-data.service';

@Component({
  selector: 'app-show-estilo',
  templateUrl: './show-estilo.component.html',
  styleUrls: ['./show-estilo.component.css']
})
export class ShowEstiloComponent implements OnInit {

  constructor(private fb: FormBuilder, private svBasicos: BasicosService, private ingreData: IngresoDataService) { }

  public cliente: any = this.fb.group({
    Idcliente: ['', Validators.required]
  });
  Clientes: any = [];
  data: any =[];
  ngOnInit(): void {
    this.cargarCliente();
  }

  cargarCliente() {
    this.svBasicos.cargarClientes().subscribe( (msg: any) => {
      this.Clientes = msg.registros;
    });
  }
  onChange(deviceValue: any): void {
      console.log(deviceValue);
      this.ingreData.cargarEstilosXClientes(deviceValue).subscribe((msg: any ) => {
      this.data = msg.registros;
      //console.log(this.data);
  });

  }
}
