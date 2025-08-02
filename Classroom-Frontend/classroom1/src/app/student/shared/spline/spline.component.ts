import { Component, AfterViewInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-spline',
  standalone: false,
  templateUrl: './spline.component.html',
  styleUrl: './spline.component.css',
  template: `
    <spline-viewer
      url="https://prod.spline.design/5xcr6lC4tWxPs6IN/scene.splinecode"
      style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 0;"
    ></spline-viewer>
  `,
})
export class SplineComponent implements AfterViewInit {

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    const script = this.renderer.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js';
    this.renderer.appendChild(document.body, script);
  }
}
