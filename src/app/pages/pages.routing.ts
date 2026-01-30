import { NgModule } from '@angular/core';
import { Routes, RouterModule, Router } from '@angular/router';

// Pagina Raiz
import { PagesComponent } from './pages.component';

//`PAGINAS 
import { DashboardComponent } from './dashboard/dashboard.component';
import { AddempleadoComponent } from './empleados/addempleado/addempleado.component';
import { ListJugadoresComponent } from './reportes/list-jugadores/list-jugadores.component';

// --- DOCUMENTACION ---
import { RegIngresosComponent } from './documentacion/reg-ingresos/reg-ingresos.component';
import { EditEstiloComponent } from './documentacion/edit-estilo/edit-estilo.component';
import { EditRegComponent } from './documentacion/edit-reg/edit-reg.component';
import { ShowRegistroComponent } from './documentacion/show-registro/show-registro.component';

// --- PROCESOS ---
import { IngresoRegComponent } from './procesos/ingreso-reg/ingreso-reg.component';
import { QuebradoTicketsComponent } from './procesos/quebrado-tickets/quebrado-tickets.component';
import { QuebradoTiketPesoComponent } from './procesos/quebrado-tiket-peso/quebrado-tiket-peso.component';
import { ImpTikestComponent } from './reportes/imp-tikest/imp-tikest.component';
import { ConsulTiketsComponent } from './procesos/consul-tikets/consul-tikets.component';
import { ShowEstiloComponent } from './documentacion/show-estilo/show-estilo.component';
import { PostTicketComponent } from './procesos/post-ticket/post-ticket.component';
import { PostTicketProducComponent } from './procesos/post-ticket-produc/post-ticket-produc.component';
import { EditTicketComponent } from './procesos/edit-ticket/edit-ticket.component';

//--- BASICOS ---
import { OpcEstilosComponent } from './basicos/opc-estilos/opc-estilos.component';
import { OpcMasComponent } from './basicos/opc-mas/opc-mas.component';


const router: Routes = [
    {
        path: 'dashboard',
        component: PagesComponent,
        children: [
          { path: '', component: DashboardComponent},
          { path: 'ingreso-reg', component: IngresoRegComponent},
          { path: 'quiebre-tikets', component: QuebradoTicketsComponent},
          { path: 'quiebre-tikets-peso', component: QuebradoTiketPesoComponent},
          { path: 'posteo-tikets', component: PostTicketComponent},
          { path: 'posteo-tikets-prod', component: PostTicketProducComponent},
          { path: 'edit-ticket', component: EditTicketComponent},

          { path: 'imp-tikets', component: ImpTikestComponent},
          { path: 'consl-tikets', component: ConsulTiketsComponent},
          { path: 'shw-ingresos', component: ShowRegistroComponent},
          { path: 'edit-reg', component: EditRegComponent},
          { path: 'edit-estilo', component: EditEstiloComponent},

          // OPCIONES BASICAS
          { path: 'opc-estilos', component: OpcEstilosComponent},
          { path: 'opc-mas', component: OpcMasComponent },
          // ESTILOS
          { path: 'shw-estilos', component: ShowEstiloComponent}
        ]
    }
]


@NgModule({
    declarations: [],
    imports: [
      RouterModule.forChild( router )
    ],
    exports: [
      RouterModule
    ]
  })
  export class PagesRoutingModule { }