import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

// Conexoxion
import { environment } from '../../../environments/environments.prod'


// Interfaces
import { wipOrder } from '../../interfaces/wiporder.interface';
import { Ingresos } from '../../interfaces/ingresos.interface';
import { Estilos } from '../../interfaces/estilos.interface';

@Injectable({
  providedIn: 'root'
})

export class IngresoDataService {
  constructor(public http: HttpClient, public router: Router) { }

  subirArchivo( file: File , cliente: number ) {
    const formData = new FormData()
    formData.append('name', file);
    const url = environment.wsUrl + `/adjuntos/copiarArchivo/${cliente}`;
    return this.http.post(url, formData);
  }

  obtenerDataxStatus( data: string, idcliente:number , fechaIng: any) {
    const url = environment.wsUrl + `/ingreso/registroSta/${data}/${idcliente}` ;
    return this.http.post( url, {fechaIng});
  }

  cambioDataxStatus( Id:number, estatus:string ) {
    const url = environment.wsUrl + `/ingreso/cambioSta/${Id}` ;
    return this.http.post(url, {estatus});
  }

  borrarData( Id: number ) {
    const url = environment.wsUrl + `/ingreso/borrarIngreso/${Id}` ;
    return this.http.delete( url ) ;
  }

  asignarFujo(id:number, flujoArea: any ) {
    const url = environment.wsUrl + `/ingreso/asignarArea` ;
    return this.http.post( url, {id, flujoArea} ) ;
  }

  insertWipOrder( formData: wipOrder ) {
    const url = environment.wsUrl + `/ingreso/asignarWip` ;
    return this.http.post( url, formData ) ;
  }

  getmaxorderWip( idcliente: number ) { 
    const url = environment.wsUrl + `/ingreso/getordenWip/${idcliente}` ;
    return this.http.get( url ) ;
  }

  getIngresos(inicio:number, fin:number) {
    console.log("Consultando Registros de Ingresos")
    const url = environment.wsUrl + `/ingreso/getIngresos/${inicio}/${fin}` ;
    return this.http.get( url ) ;
  }
  
  getcountIngresos() { 
    const url = environment.wsUrl + `/ingreso/counting` ;
    return this.http.get( url ) ;
  } 

  getLikeIngresos(campo: string, valor: any) { 
    const url = environment.wsUrl + `/ingreso/LikeIngreso/${campo}/${valor}`;
    return this.http.get( url ) ;
  }

  getIngresosxId( Id: number ) { 
    const url = environment.wsUrl + `/ingreso/getIngresosxId/${Id}` ;
    return this.http.get( url ) ;
  }

  putIngresos( data: Ingresos ) { 
    const url = environment.wsUrl + `/ingreso/postIngresos` ;
    return this.http.put( url, data ) ;
  }

  putmantingresos( query: any ) { 
    const url = environment.wsUrl + `/ingreso/putmantingresos` ;
    return this.http.put( url, {query} ) ;
  }

  crearSemanasWip() {
    const url = environment.wsUrl + `/ingreso/crearSemanasWip` ;
    return this.http.get( url ) ;
  }
  
  GetReportXIngreso(fecha:string, cliente:number) {
    const url = environment.wsUrl + `/ingreso/GetReporXIngreso` ;
    return this.http.post( url, {fecha, cliente} ) ;
  }


  // ################################################################################################################################
  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> ESTILOS <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<
  // ################################################################################################################################

  cargarEstilosXClientes( cliente: number ) {
    const url = environment.wsUrl + `/estilos/obtEstilo/${cliente}`;
    return this.http.get( url );
  }

  cargarEstilo( id: number ) {
    const url = environment.wsUrl + `/estilos/obtUnEstilo/${id}`;
    return this.http.get( url );
  }

  cargaringresoXEstilo( estilo: string ) {
    const url = environment.wsUrl + `/ingreso/getcolorIngresos`;
    return this.http.post( url, {estilo} );
  }

  modfEstilo( estilo: Estilos ) {
    const url = environment.wsUrl + `/estilos/modfEstilo`;
    return this.http.put ( url, estilo );
  }

  getcargarXestilo( estilo: Estilos ) {
    const url = environment.wsUrl + `/estilos/getcargarXestilo/${estilo}`;
    return this.http.put ( url, estilo );
  }

  getEstilo( ) {
    const url = environment.wsUrl + `/estilos/getEstilo`;
    return this.http.get ( url );
  }

  countEstilo( ) {
    const url = environment.wsUrl + `/estilos/countEstilo`;
    return this.http.get ( url );
  }

  getLikeEstilo( dato: string ) {
    const url = environment.wsUrl + `/estilos/LikeEstilo/${dato}`;
    return this.http.get ( url );
  }

  getEstiloxNopmbre( estilo: string ) {
    const url = environment.wsUrl + `/estilos/getEstiloXNombre/${estilo}`;
    return this.http.get(url);
  }

  getEstiloxfecha( data:any ) {
    const url = environment.wsUrl + `/estilos/getEstiloXfecha`;
    return this.http.post(url, data);
  }

  subirArchivoEstilo( file: File, bandera: string ) {
    const formData = new FormData()
    formData.append('name', file);
    const url = environment.wsUrl + `/archivo/copiarArchivoEstilos`;
    return this.http.post(url, formData);
  }
  
  eliminarEstilo(id: number) {
    const url = environment.wsUrl + `/estilos/delEstilo/${id}`;
    return this.http.delete(url);
  }

  // ######################################## FUNCIONES DE IMAGNES DE ESTILOS################################################

  actualizarFoto( file: File, id: number ) {
    const formData = new FormData()
    formData.append('name', file);
    const url = environment.wsUrl + `/archivo/copiarImagen/${id}`;
    return this.http.post(url, formData);
  }
  mvFotos( file: File ) {  
    const formData = new FormData()
    formData.append('name', file);
    const url = environment.wsUrl + `/archivo/copiarMultImg`;
    return this.http.post(url, formData);
  }
  showallFotos(){
    const url = environment.wsUrl + `/archivo/allimgTem`
    return this.http.get(url);
  }
  limpiarFotos(){
    const url = environment.wsUrl + `/archivo/limpiarCarpeta`
    return this.http.get(url);
  }

  getfotoEstilo( img: string ) {
    const url = environment.wsUrl + `/archivo/imagenes/${img}`;
    return this.http.get ( url );
  }
}