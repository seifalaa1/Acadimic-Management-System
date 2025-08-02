import { Component, AfterViewInit, Renderer2 } from '@angular/core';

@Component({
  // selector: 'app-login-bg',
  // standalone: false,
  // templateUrl: './login-bg.component.html',
  // styleUrl: './login-bg.component.css'
  selector: 'app-login-bg',
  templateUrl: './login-bg.component.html',
  styleUrls: ['./login-bg.component.css'],
  standalone: false,
  template: `
    <spline-viewer url="https://prod.spline.design/tEqFp6InY7P8dpqo/scene.splinecode"
    style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: -1;"></spline-viewer>
  `
})
export class LoginBgComponent implements AfterViewInit {
    constructor(private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    const script = this.renderer.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js';
    this.renderer.appendChild(document.body, script);
  }
}
