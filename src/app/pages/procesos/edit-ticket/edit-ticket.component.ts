import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import * as $ from "jquery";


// Models
import { CargaModalService } from '../../../services/modals/carga-modal.service';

import { TiketsService } from 'src/app/services/tikets/tikets.service';
import { BasicosService } from 'src/app/services/basico/basicos.service';


@Component({
  selector: 'app-edit-ticket',
  templateUrl: './edit-ticket.component.html',
  styleUrls: ['./edit-ticket.component.css']
})
export class EditTicketComponent implements OnInit {

    public formsSubmit = false;

  public nuvData: any = this.fb.group({
    cantidad: ['', Validators.required],
    observacion: ['', Validators.required],
    area: ['', Validators.required],
    user: ['', Validators.required],
    registro: ['', Validators.required]
  });

  constructor(private fb: FormBuilder   , private ticketservice: TiketsService, private basicos: BasicosService,
    private svmodalCargas: CargaModalService) { }

    Ticket: number = 0;
    idregistro: number = 0;
    data: any = [];
    dataconsl: any= [];
    dataenvio : any = [];
    error: boolean = true;
    mensaje:any = [] ;
    origen = "False";
    arrAreas: any = [];
    banderaModal: boolean = true;
    state = true;
    loader = false;

  ngOnInit(): void {
    this.basicos.cargarAreas().subscribe((msg: any ) => {this.arrAreas = msg.registros
    });
    this.leerinputbuscar();
    $('.habilitar').prop('disabled', true);
  }

  showLoader() {
    this.loader = true;
  }


  hideLoader() {
    this.loader = false;
  }

  leerinputbuscar(){

    var buscar = document.getElementById('#buscar');
    document.addEventListener("keyup", event => {
      var valor = $('#buscar');
      var max = $('#buscar').attr('maxlength');
      var maxlength = String(valor.val());
      if( maxlength.length === 9 ) {
        //console.log(valor.val());
        
        // this.obtenerDataStatus(Number(valor.val()));
        this.ticketservice.obtenerunTicket(Number(valor.val()), this.origen).subscribe((msg: any) => {this.idregistro = (msg.registros[0].DesTicket)
          this.showLoader();
          this.ticketservice.obtenervariosTicket(this.idregistro).subscribe((msg: any) => {this.data = Object.values(msg.registros);
            //console.log(this.data);
            
            this.ticketservice.getobsXTicket(this.idregistro).subscribe((msg:any)=>{ 
              
              if(msg.ok) {
                this.dataconsl= msg.registros;
                $('.habilitar').prop('disabled', false);
              }
              setTimeout(()=>{
                 this.hideLoader();  
              },100);
            });
          this.banderaModal =true ;

          this.Ticket = this.data[0].Tiket - 1;
          //console.log(this.data[0]);
          });
          valor.val('');
        }, (err) => {
          console.log(err.error.err);
          valor.val('');
          return
        });
      }
    });
  }

  buscarxTikets() {
    this.ticketservice.getTicketMod(Number($('#ticket').val())).subscribe((msg: any) => {
      this.data = msg.registros;
      //console.log(msg.registros);
    });
  }

  procesarData() {
    console.log(this.data);
    // this.ticketservice.modificarTicket(this.data).subscribe( msg => console.log(msg));
  }

  obtenerDataStatus( id: number ): void {
    console.log("Ejecucion Realizada");
    console.log(id);
  }

  EnviaData() {
    let dataenvio:any = [];
    let Checked:any = null;
    // let CheckBoxs = document.querySelector('.uncheck');
    let CheckBoxs = $('.uncheck');
    let countscheck = $('.uncheck').length;
    let i = 0;
    let valor: any = false;
    let bandera = 0

      for (let i = 0; i < countscheck; i++) {
        valor = $(`#${i}`).is(":checked");
        if ( valor ) {
          const value = $(`#${i}`).attr("value");
          //console.log(value);
            if( this.data[i].Tiket = value ) {
              bandera += 1 
              dataenvio = this.data[i]
              //console.log(this.data[i]);
            } else {
              console.log("false");
            }
        } 
      }
      if(bandera <= 0) {
        alert("Debe de Seleccionar el Ticket con numeracion mas alta porfavor");
      } else if( bandera <= 1  ) {
        console.log("Correcto");
        // console.log(dataenvio);
        // console.log(this.nuvData.value);
        this.nuvData.registro = this.idregistro 
        this.ticketservice.modificarTicket(dataenvio, this.nuvData.value).subscribe((msg: any) => {
          setTimeout(() => {
            this.ticketservice.obtenervariosTicket(this.idregistro).subscribe((msg: any) => {this.data = Object.values(msg.registros);
              console.log(this.data);
            });
          },1500)
        });
      } else {
        alert("Solo debe de Seleccionar un Ticket");
      }
  }

  distrubuirData() {
      // console.log(this.data);
      const check = $('.allchk').is(":checked");
      const countscheck = $('#registros-lista tr').length;
        for (let i = 0; i < countscheck; i++) {
          const valor = $(`#${i}`).is(":checked");
          if ( valor ) {
            const value = $(`#${i}`).attr("value");
              if( this.data[i].IdRegisto = value ) {
                console.log("encontrado");
               // this.ticketservice.quebrarTickets(this.data[i], this.folderorder.value.folder).subscribe(msg => console.log(msg));
              }
          }
        }
  }

  campoNoValido( campo: string ): boolean {
    if(this.nuvData.get(campo).invalid && this.formsSubmit ) {
      return true;
    }else {
      return false;
    }
  }

  mostrar() {
    this.banderaModal =true
    this.svmodalCargas.abrirmodalModT(this.banderaModal, this.dataconsl)
  }
}
