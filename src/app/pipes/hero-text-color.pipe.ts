import { Color, ColorMap } from '../interfaces/hero.interface';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'heroTextColor',
    standalone: true
})

export class HeroTextColorPipe implements PipeTransform {
    transform(value: Color): any {

        return ColorMap[value];
    }
}