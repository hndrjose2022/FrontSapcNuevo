import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// RAIZ
import { PagesComponent } from './pages.component';

// Modulos
import { PagesRoutingModule } from './pages.routing';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// Componentes Externos
import { ComponentsModule } from '../components/components.module';
// import { HeaderComponent } from '../components/header/header.component';

// Paginas Basicas
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdjuntosComponent } from './documentacion/adjuntos/adjuntos.component';

//Procesos
import { IngresoRegComponent } from './procesos/ingreso-reg/ingreso-reg.component';
import { QuebradoTicketsComponent } from './procesos/quebrado-tickets/quebrado-tickets.component';
// Documentacion
import { RegIngresosComponent } from './documentacion/reg-ingresos/reg-ingresos.component';
//Empleados
import { HeaderComponent } from '../components/header/header.component';
// Modals
import { ModalLoaderComponent } from '../components/modals/modal-loader/modal-loader.component';
//Pipes
import { pipeModule } from '../pipe/pipe.module'; 
import { ImgPipes } from '../pipe/img.pipe';
import { ImgestiloPipe } from '../pipe/imgestilo.pipe';

import { AddempleadoComponent } from './empleados/addempleado/addempleado.component';
import { SidebarComponent } from '../components/sidebar/sidebar.component';
import { ShowRegistroComponent } from './documentacion/show-registro/show-registro.component';
import { EditRegComponent } from './documentacion/edit-reg/edit-reg.component';
import { ShowEstiloComponent } from './documentacion/show-estilo/show-estilo.component';
import { EditEstiloComponent } from './documentacion/edit-estilo/edit-estilo.component';
import { OpcEstilosComponent } from './basicos/opc-estilos/opc-estilos.component';
import { OpcOtrosComponent } from './basicos/opc-otros/opc-otros.component';
import { OpcMasComponent } from './basicos/opc-mas/opc-mas.component';
import { ImpTikestComponent } from './reportes/imp-tikest/imp-tikest.component';
import { ConsulTiketsComponent } from './procesos/consul-tikets/consul-tikets.component';
import { QuebradoTiketPesoComponent } from './procesos/quebrado-tiket-peso/quebrado-tiket-peso.component';
import { PostTicketComponent } from './procesos/post-ticket/post-ticket.component';
import { PostTicketProducComponent } from './procesos/post-ticket-produc/post-ticket-produc.component';
import { EditTicketComponent } from './procesos/edit-ticket/edit-ticket.component';



@NgModule({
  declarations: [
    PagesComponent, // >>> para poder Generar Papigas Externas 
    HeaderComponent,
    SidebarComponent,
    DashboardComponent,
    ImgPipes,
    ImgestiloPipe,
    AddempleadoComponent,
    ModalLoaderComponent,
    IngresoRegComponent,
    QuebradoTicketsComponent,
    RegIngresosComponent,
    ShowRegistroComponent,
    EditRegComponent,
    ShowEstiloComponent,
    EditEstiloComponent,
    OpcEstilosComponent,
    OpcOtrosComponent,
    OpcMasComponent,
    ImpTikestComponent,
    ConsulTiketsComponent,
    QuebradoTiketPesoComponent,
    PostTicketComponent,
    PostTicketProducComponent,
    EditTicketComponent
  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    ComponentsModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    PagesComponent, // >>> para poder Generar Papigas Externas 
    HttpClientModule
  ]
})
export class PagesModule { }
