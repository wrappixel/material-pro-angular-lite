import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-badge',
  templateUrl: './badge.component.html',
  imports: [MatBadgeModule, MatButtonModule, MatIconModule, MatCardModule],
})
export class AppBadgeComponent {
  readonly hidden = signal(false);

  toggleBadgeVisibility() {
    this.hidden.update((hidden) => !hidden);
  }
}
