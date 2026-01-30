export interface FacturaRow {
  IdRegisto: number;
  idColor: number;
  Dispo: string;
  PO: string;
  Estilo: string;
  Color: string;
  Talla: string;
  Lote: string;
  Nombre: string;
  FechRecibo: string;
  
  
  
  
  CantPCS: number;
  PesoUnitario: number;
  pesoGlobal: number;
  PesoXTicket: number;
  cantXTickets: number;
  totTickets: any;
  
  
  Base?:number
  Area?:number
  Estado?:number,
  folder?: number,
  TipoCamisa?: string;
  pesoCamisa?: number;
  entero?: number;
  residual?: number;
}