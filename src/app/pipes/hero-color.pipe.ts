import { Color, ColorMap } from './../interfaces/hero.interface';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'heroColor',
    standalone: true
})

export class HeroColorPipe implements PipeTransform {
    transform(value: Color): any {

        return Color[value];
    }
}