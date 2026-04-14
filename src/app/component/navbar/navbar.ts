import { ChangeDetectionStrategy, Component } from '@angular/core';
import { routes } from '../../app.routes';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class Navbar {

  routes = routes.map( route => ({
    title: route.title ?? '',
    path: route.path ?? ''
  }));


 }
