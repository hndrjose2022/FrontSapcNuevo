import { Pipe, PipeTransform } from '@angular/core';

// Conexoxion
import { environment } from '../../environments/environments.prod'

@Pipe({
  name: 'imgestilo'
})
export class ImgestiloPipe implements PipeTransform {

  transform(img: string, ...args: any[]): any {
    let url = environment.wsUrl + '/adjuntos/imagenes/';
    //console.log(url);
    if (!img) {
      return url + 'xxx';
    }
    return url + img;
  }

}
