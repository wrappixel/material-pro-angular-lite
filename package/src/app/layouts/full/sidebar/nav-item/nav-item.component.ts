import { Component, computed, inject, input, linkedSignal, output } from '@angular/core';
import { Router, isActive } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';

import { MaterialModule } from 'src/app/material.module';
import { NavService } from '../../../../services/nav.service';
import { NavItem } from './nav-item';

@Component({
  selector: 'app-nav-item',
  imports: [TablerIconComponent, MaterialModule],
  templateUrl: './nav-item.component.html',
  host: { '[attr.aria-expanded]': 'expanded()' },
})
export class AppNavItemComponent {
  private readonly router = inject(Router);
  private readonly navService = inject(NavService);

  readonly item = input.required<NavItem>();
  readonly depth = input(0);
  readonly notify = output<void>();

  /** Opens by itself when the current URL is inside this item, and can be toggled by click. */
  readonly expanded = linkedSignal(() => {
    const route = this.item().route;
    const url = this.navService.currentUrl();
    return !!route && !!url && url.startsWith(`/${route}`);
  });

  private readonly routeActive = computed(() => {
    const route = this.item().route;
    return route
      ? isActive(route, this.router, {
          paths: 'exact',
          queryParams: 'exact',
          fragment: 'ignored',
          matrixParams: 'ignored',
        })
      : null;
  });

  readonly active = computed(() => this.routeActive()?.() ?? false);

  onItemSelected() {
    const item = this.item();
    if (item.children?.length) {
      this.expanded.update((expanded) => !expanded);
    } else {
      this.router.navigate([item.route]);
    }
    window.scroll({ top: 0, left: 0, behavior: 'smooth' });
    if (!this.expanded() && window.innerWidth < 1024) {
      this.notify.emit();
    }
  }

  openExternalLink(url: string | undefined): void {
    if (url) {
      window.open(url, '_blank');
    }
  }

  onSubItemSelected(item: NavItem) {
    if (!item.children?.length && this.expanded() && window.innerWidth < 1024) {
      this.notify.emit();
    }
  }
}
