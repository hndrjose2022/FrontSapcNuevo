import { Component, OnInit, Input } from '@angular/core';
import { CargaModalService } from '../../../services/modals/carga-modal.service';

@Component({
  selector: 'app-modal-loader',
  templateUrl: './modal-loader.component.html',
  styleUrls: ['./modal-loader.component.css']
})
export class ModalLoaderComponent implements OnInit {

    @Input() olcultaModal: boolean = false;
    @Input() banderaModal: boolean = false;

    constructor(public svmodalestiloCarga: CargaModalService) { }

    ngOnInit(): void {
    }

}
