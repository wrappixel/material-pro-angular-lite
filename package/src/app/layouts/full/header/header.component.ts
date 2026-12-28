import { Component, ViewEncapsulation, input, output } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import { MaterialModule } from 'src/app/material.module';
import { RouterModule } from '@angular/router';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { BrandingComponent } from '../sidebar/branding.component';

@Component({
  selector: 'app-header',
  imports: [
    RouterModule,
    NgScrollbarModule,
    TablerIconComponent,
    MaterialModule,
    BrandingComponent
  ],
  templateUrl: './header.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class HeaderComponent {
  readonly showToggle = input(true);
  readonly toggleChecked = input(false);
  readonly toggleMobileNav = output<void>();
}

