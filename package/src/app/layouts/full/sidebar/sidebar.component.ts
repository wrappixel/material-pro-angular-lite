import { Component, input, output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import { MaterialModule } from 'src/app/material.module';

@Component({
  selector: 'app-sidebar',
  imports: [TablerIconComponent, MaterialModule, RouterModule],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  readonly showToggle = input(true);
  readonly toggleMobileNav = output<void>();
  readonly toggleCollapsed = output<void>();
}
