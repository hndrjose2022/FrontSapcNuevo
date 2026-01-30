import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import * as $ from "jquery";
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';

// Models
import { CargaModalService } from '../../../services/modals/carga-modal.service';

// Services
import { BasicosService } from '../../../services/basico/basicos.service';
import { IngresoDataService } from '../../../services/IngresoData/ingreso-data.service';


@Component({
  selector: 'app-edit-reg',
  templateUrl: './edit-reg.component.html',
  styleUrls: ['./edit-reg.component.css']
})
export class EditRegComponent implements OnInit {

    public ingresos: any = this.fb.group({
    IdRegisto: ['', Validators.required],
    dispo: ['', Validators.required],
    estilos: ['', Validators.required],
    lote: ['', Validators.required],
    po: ['', Validators.required],
    color: ['', Validators.required],
    talla: ['', Validators.required],
    cantPzs: ['', Validators.required],
    Nombre: ['', Validators.required],
    IdProgramas: ['', Validators.required],
    IdPrg: ['', Validators.required],
    Idprocesos: ['', Validators.required],
    Idprc: ['', Validators.required],
    FacturaOrden: ['', Validators.required],
    Revision: ['', Validators.required],
    Phanton: ['', Validators.required],
    GraphicColor: ['', Validators.required],
    FechRecibo: ['', Validators.required],
    planta: ['', Validators.required],
    Observacion: ['', Validators.required]
  });

    constructor(private fb: FormBuilder, private actroute: ActivatedRoute, private svIngresos: IngresoDataService,
              private svProceso: BasicosService, private svPrograma: BasicosService) { 
        this.actroute.queryParams.subscribe(
            params => {
              this.IdRegisto =  params['id'];
            }
        )
        this.svIngresos.getIngresosxId(this.IdRegisto).subscribe((msg: any) => {
          this.data = msg.registros;
           //this.fechaRecibo = this.datePipe.transform(this.data[0].FechRecibo, 'dd/MM/yyyy');
            setTimeout(() => { 
            this.svProceso.cargarProcesos().subscribe((msg: any) => {this.procesos = msg.registros});
            this.svPrograma.cargarProgramas().subscribe((msg: any) => {this.programas = msg.registros});
           }, 400)
        });
      }

  datePipe = new DatePipe('en-US');
  fechaRecibo: any;
  procesos: any = [];
  programas: any = [];
  igenero: number = 0;
  banderaSelect: boolean = false;
  optRadios = [ {'hombre': 1}, {'mujer': 2}, {'nino': 3}]
  genero: number = 0;
  tallas: any = [];
  tallas2: any = [];
  data: any = [];
  camisas: any = [];
  IdRegisto: number = 0;

  ngOnInit(): void {
    
  }

  refresh(): void { 
    window.location.reload(); 
  }

  validar() {
    this.banderaSelect = true;
  }

  enviarData() {
    this.ingresos.value.IdRegisto = this.IdRegisto;
    console.log(this.ingresos.value);
    this.svIngresos.putIngresos(this.ingresos.value).subscribe(msg => {
      console.log(msg);
      setTimeout(() => {
        this.refresh()
      },400)
    });
  }

}
