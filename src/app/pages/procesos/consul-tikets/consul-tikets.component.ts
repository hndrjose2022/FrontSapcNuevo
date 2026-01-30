import { Component, OnInit } from '@angular/core';
import * as $ from "jquery";

// Models
import { CargaModalService } from '../../../services/modals/carga-modal.service';

// Services
import { TiketsService } from '../../../services/tikets/tikets.service';

// Interfaces
import { FolderRow } from '../../../interfaces/folder.interface';

@Component({
  selector: 'app-consul-tikets',
  templateUrl: './consul-tikets.component.html',
  styleUrls: ['./consul-tikets.component.css']
})
export class ConsulTiketsComponent implements OnInit {

  // --- Datos demo (simula backend) ---
  private estados = ['Blancks', 'Proceso', 'Cerrado'];
  private estilos = ['PC147YN6', 'PC145N6', 'PC147LSN6', 'PC147TTN2'];
  private dispos  = ['BJQRMG', 'BJQRNE', 'BJQRMD', 'BJQRMX'];
  data:any[] = [];
    // data: FolderRow[] = Array.from({ length: 200 }).map((_, i) => ({
    //   Folder: 600 + Math.floor(i / 10),
    //   Ticket: 66000 + i,
    //   Tot_Tickets: (i % 10) + 1,
    //   CantPcs: 40 + (i % 10) * 8,
    //   Global: 200 + (i % 15) * 10,
    //   Dispo: this.dispos[i % this.dispos.length],
    //   PO: 1262400 + (i % 50),
    //   Lote: 720400 + (i % 30),
    //   Estilo: this.estilos[i % this.estilos.length],
    //   Nombre: 'ELCATEX',
    //   FechaRecibo: '07/11/2025',
    //   Estado: this.estados[i % this.estados.length],
    // }));
  // --- Estado de UI ---
  searchTerm = '';
  pageSize = 30;
  pageIndex = 0; // 0-based
  
  constructor(private svtiket: TiketsService, private svModal: CargaModalService) { }

  ngOnInit(): void {
    this.obtenerTickets();
  }

  obtenerTickets(){
      this.svModal.cargarLoader();
        this.svtiket.getTikets().subscribe((msg: any) => {
          this.data = (msg.registros); 
           this.svModal.cerrarModal();
           //console.log(this.data);
          //this.fecha = msg.registros.split("T")
        }, (err) => {
          alert(err.error.err);
          $('.cuerpo-ticket').empty();
          return
        });
  }

  // --- Acciones ---
  onSearch(term: string) {
    this.searchTerm = term;
    this.pageIndex = 0; // reset a primera página
  }

  // --- Derivados --- 
  get filtered(): FolderRow[] {
      const term = this.searchTerm.trim().toLowerCase();
      
    if (!term) return this.data;
      return this.data.filter(row =>
        Object.values(row).join(' ').toLowerCase().includes(term)
      );
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
  }

  get page(): FolderRow[] {
    console.log("Listo");
    const start = this.pageIndex * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }
  next() {
    if (this.pageIndex < this.totalPages - 1) this.pageIndex++;
  }

  prev() {
    if (this.pageIndex > 0) this.pageIndex--;
  }

  deleteVisual(row: FolderRow) {
    // Elimina solo en memoria (demo)
    const idx = this.data.indexOf(row);
    if (idx >= 0) this.data.splice(idx, 1);
    // Recalcula paginación si la página quedó vacía
    if (this.pageIndex >= this.totalPages) this.pageIndex = Math.max(0, this.totalPages - 1);
  }

  trackByTicket = (_: number, r: FolderRow) => r.Tiket;
}
