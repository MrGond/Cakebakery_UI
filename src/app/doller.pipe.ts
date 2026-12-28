import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'doller'
})
export class DollerPipe implements PipeTransform {

  transform(value: any, ...args: unknown[]): unknown {
    value = value/70;
    return value.toFixed(1);
  }

}
