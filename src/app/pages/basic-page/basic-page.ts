import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, effect, inject, LOCALE_ID, signal } from '@angular/core';
import { AvailableLocal, LocalService } from '../../servives/locale.service';

@Component({
  selector: 'app-basic-page',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: './basic-page.html',
  standalone: true,
})
export default class BasicPage {

  localeService = inject(LocalService);

  currentLocal = signal(inject(LOCALE_ID))

  nameLower = signal('Allan');
  nameUpper = signal('Allan');
  fullName = signal('Allan FalLaS');

  customDate = signal(new Date());

  tickingDateEffect = effect((onCleanUp)=> {
    const interval = setInterval(() => {
      this.customDate.set(new Date)
    }, 1000);
    onCleanUp(() => clearInterval(interval) );
  })

  changeLocal(local:AvailableLocal) {
    this.localeService.changeLocale(local);
  }

}
