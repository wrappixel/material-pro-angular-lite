import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, ViewEncapsulation, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { MatSidenavContent } from '@angular/material/sidenav';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { filter, map } from 'rxjs';

import { MaterialModule } from 'src/app/material.module';
import { HeaderComponent } from './header/header.component';
import { AppNavItemComponent } from './sidebar/nav-item/nav-item.component';
import { navItems } from './sidebar/sidebar-data';
import { SidebarComponent } from './sidebar/sidebar.component';
import { AppTopstripComponent } from './top-strip/topstrip.component';

const MOBILE_VIEW = 'screen and (max-width: 768px)';

@Component({
  selector: 'app-full',
  imports: [
    RouterOutlet,
    AppNavItemComponent,
    MaterialModule,
    SidebarComponent,
    NgScrollbarModule,
    HeaderComponent,
    AppTopstripComponent,
  ],
  templateUrl: './full.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class FullComponent {
  readonly navItems = navItems;

  private readonly content = viewChild<MatSidenavContent>('content');

  readonly isOver = toSignal(
    inject(BreakpointObserver)
      .observe(MOBILE_VIEW)
      .pipe(map((state) => state.matches)),
    { initialValue: false }
  );

  constructor() {
    // Scroll back to the top after each navigation
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.content()?.scrollTo({ top: 0 }));
  }
}
