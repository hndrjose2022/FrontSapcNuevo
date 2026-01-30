import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import * as $ from "jquery";

// Models
import { CargaModalService } from '../../../services/modals/carga-modal.service';

// Services
import { TiketsService } from '../../../services/tikets/tikets.service';
import { BasicosService } from '../../../services/basico/basicos.service';
import { IngresoDataService } from '../../../services/IngresoData/ingreso-data.service';


@Component({
  selector: 'app-quebrado-tickets',
  templateUrl: './quebrado-tickets.component.html',
  styleUrls: ['./quebrado-tickets.component.css']
})
export class QuebradoTicketsComponent implements OnInit {

  constructor(private fb: FormBuilder, private ticketservice: TiketsService,
    private basicoservice: BasicosService, private svmodalCargas: CargaModalService ) { }

  public flujo = ({
    IdRegistro: [] ,
    DescArea: {}
  });

  public formsSubmit = false;

  public folderorder: any = this.fb.group({
    folder: ['', Validators.required],
    Idcliente: ['', Validators.required],
    fechaRegistro: ['']
  });

  fecha = new Date();
  dia =  this.fecha.getDate();
  mesActual = this.fecha.getMonth() + 1; 
  anoActual = this.fecha.getFullYear();
  fecha3 = this.dia + '/' + this.mesActual + '/' + this.anoActual;

    idregistro: any = [];
    data: any = [];
    Clientes: any = [];
    arrAreas: any = [];
    arrEstdos: any = [];
    mensaje:any = [] ;
    cliente: number = 1;
    File : any;
    status = 'No'
    areaelegida = '';
    error: boolean = true;
    folder: any = 0;
    bandera:boolean = true;
    observacion:any = '';
    banderaModal: boolean = false;
    loader = false;

  ngOnInit(): void {
    this.obtenerFolder();
    this.cargarCliente();
  }  
  showLoader() {
    this.loader = true;
  }

  hideLoader() {
    this.loader = false;
  }
    // ##################################  CARGAR REGISTROS   ###################################
    obtenerDataStatus() {
    let fecha2 = '';
    this.formsSubmit = true;
    if (this.folderorder.value.fechaRegistro != '') {
      let fecha = this.folderorder.value.fechaRegistro.split('-')
      let ano = fecha[0];
      let mes = fecha[1];
      let dia = fecha[2];    
      fecha2 = String(ano + '-' + mes + '-' + dia);
    } else {
      fecha2 = 'No';
    }
    console.log(this.folderorder.value);
    if (  this.folderorder.value.folder > 0 ) {
      this.showLoader();
      //console.log(this.status);
      this.ticketservice.obtenerDataxWip( this.status, fecha2, this.folderorder.value.Idcliente ).subscribe( (msg: any)=> {
        this.data = Object.values(msg.registros);
        this.hideLoader();
        console.log(this.data);
      }, (err) => {
        this.error = err.error.err;
        this.data = [];
        console.log(this.error);
        this.hideLoader();
      });
    }
  }

  obtenerFolder() {
      this.ticketservice.obtenerFolder( ).subscribe((msg: any)=> {
        this.folder = msg.registros;
      });
  }

  cargarCliente() {
    this.basicoservice.cargarClientes().subscribe( (msg: any) => {
      this.Clientes = msg.registros;
    });
  }

  // #########################  Capturar el Excel y obtener los Regristros Ingresados ########################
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
  campoNoValido( campo: string ): boolean {
    if(this.folderorder.get(campo).invalid && this.formsSubmit ) {
      return true;
    }else {
      return false;
    }
  }

  // ############################### ###################################################### #######################
  // ###############################   Manipular la lista de Registros para su Asignacion #########################
  distrubuirData() {
      this.showLoader();
      const check = $('.allchk').is(":checked");
      const countscheck = $('#registros-lista tr').length;
      var maxcont = 10;
      var esprcont = 0;
      this.observacion = $(`#obervacion`).val();
      var i = 0;

      var id = setInterval(()=>{ 
            
            if(this.bandera) {
              const valor = $(`#${i}`).is(":checked");
              const valuecolor = $(`#color${i}`).is(":checked");
              if(valor) {
                const value = $(`#${i}`).attr("value");
                if(!valuecolor){
                  this.data[i].xcolor = 0  
                }else{
                  this.data[i].xcolor = 1
                }

                console.log(this.data[i])
                if( this.data[i].IdRegisto = value ) {
                    console.log(this.data[i]);
                    this.bandera = true;
                    //console.log()
                    this.ticketservice.quebrarTickets(this.data[i], this.observacion, this.folderorder.value.folder).subscribe((msg: any) => {
                     console.log(msg.ok);
                     this.bandera = msg.ok
                    });
                }
              }
              if(i == countscheck - 1) 
              {
                  clearInterval(id);
                  this.hideLoader();
                  // this.svmodalCargas.cerrarModal();
                  // window.alert("Finalizo el Proceso de quebrado de Tickets");
                  // this.data = [];
                  // var bandera1 = true;
                  // this.ticketservice.comprobacion(bandera1).subscribe((msg: any) => {
                  //   console.log(msg.ok);
                  //   // alert(msg.mensaje);
                  //   this.obtenerDataStatus();
                  // });
              }
              i++;
            }else {
              esprcont ++;
              console.log("Esperando Notificacion");
              if ( esprcont == maxcont ) {
                clearInterval(id);
                this.hideLoader();
                window.alert(" No se Pudo Realizar la Operaciones Solicitadas, Verificar las Acciones pertinentes")
                this.obtenerDataStatus()
              }
            }
      }, 1000); 
  }
}
