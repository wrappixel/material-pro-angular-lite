import { Component } from '@angular/core';

@Component({
  selector: 'app-branding',
  template: `
    <div class="branding d-none d-lg-flex align-items-center">
      <a href="/" class="d-flex">
        <img
          src="./assets/images/logos/light-logo.svg"
          class="align-middle m-2"
          alt="logo"
        />
      </a>
    </div>
  `,
})
export class BrandingComponent {}
