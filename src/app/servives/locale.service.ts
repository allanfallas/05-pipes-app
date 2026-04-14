import { Injectable, signal } from '@angular/core';

export type AvailableLocal = 'es'|'fr'|'en'

@Injectable({providedIn: 'root'})
export class LocalService {

    constructor(){
        this.currentLocale.set(localStorage.getItem('locale') as AvailableLocal ?? 'es')
    }

    private currentLocale = signal<AvailableLocal>('es');


    get getLocale(){
        return this.currentLocale;
    }

    changeLocale(locale: AvailableLocal) {
        this.currentLocale.set(locale);
        localStorage.setItem('locale', locale);
        window.location.reload();
    }
    
}