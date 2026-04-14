import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Card } from "../../component/navbar/card/card";
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { interval, tap } from 'rxjs';


const client1 = {
  name: 'Juan',
  gender: 'male',
  age: 30,
  address: 'Ottawa, Canada'
}

const client2 = {
  name: 'Kim',
  gender: 'female',
  age: 33,
  address: 'Toronto, Canada'
}

@Component({
  selector: 'app-uncommon-page',
  imports: [Card, I18nSelectPipe, I18nPluralPipe, SlicePipe, 
    JsonPipe, UpperCasePipe, KeyValuePipe, AsyncPipe],
  templateUrl: './uncommon-page.html',
  standalone: true,
})
export default class UncommonPage {

  //i18n select

  client = signal(client1);
  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla'
  }

  changeClient() {
    if (this.client() === client1) {
      this.client.set(client2);
      return;
    }
    this.client.set(client1);

  }

  //i18n plural

  clients = signal([
    'Norman',
    'Peter',
    'MJ',
    'Gwen'
  ])

  clientsMap = signal({
    '=0': 'nadie esperando',
    '=1': 'un cliente esperando',
    '=2': '2 clientes esperando',
    'other': '# clientes esperando'
  });

  deleteClient() {
    this.clients.update(prev => prev.slice(1));
  }

  //key value pipe
  profile = {
    name: 'Gwen',
    gender: 'female',
    age: 33,
    address: 'Toronto, Canada'

  }

  //asyc pipe
  promiseValue: Promise<string> =  new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Tenemos datos de la promesa');
    }, 3500);
  });

  myObservableTimer = interval(2000).pipe(
    tap( (value) => console.log('tap:', value))
  )

}
