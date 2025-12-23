import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";
import { About } from "./pages/about/about";
import { Exinterpolation } from "./exinterpolation/exinterpolation";
import { Contact } from './pages/contact/contact';
import { Services } from './pages/services/services';
import { Home } from './pages/home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, About, Contact, Services, Home, Exinterpolation],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('prj1');
}
