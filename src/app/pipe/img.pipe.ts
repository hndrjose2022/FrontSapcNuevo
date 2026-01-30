import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'img'
})
export class ImgPipes implements PipeTransform {

  transform(value: string, ...args: any[]): any {

    let imgQ = 'assets/image/Q-ico.png'
    let imgS = 'assets/image/S-ico.png'
    if( value === 'Q') {
      return imgQ
    } else {
      return imgS
    }
  }

}
