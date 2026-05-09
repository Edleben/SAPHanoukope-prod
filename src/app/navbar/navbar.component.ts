import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  activeDropdown: number | null = null;

  constructor(private router: Router) { }

  ngOnInit(): void {
    // Close dropdowns when navigating
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.closeDropdowns();
    });
  }

  closeDropdowns(): void {
    this.activeDropdown = null;
  }

  toggleDropdown(event: Event, index: number): void {
    event.preventDefault();
    if (this.activeDropdown === index) {
      this.activeDropdown = null;
    } else {
      this.activeDropdown = index;
    }
  }
}