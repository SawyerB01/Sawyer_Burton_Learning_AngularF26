import { Directive, input, signal, computed } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
  '(mouseenter)': 'onMouseEnter()',
  '(mouseleave)': 'onMouseLeave()',
  '[style.backgroundColor]': 'backgroundColor()'
  }
})
export class Highlights {
  color = input('lightblue', {alias: 'appHighlight'});
  private isHovered = signal(false);

  backgroundColor = computed(() => this.isHovered() ? this.color() : 'transparent');

  onMouseEnter() {
    this.isHovered.set(true);
  }

  onMouseLeave() {
    this.isHovered.set(false);
  }
}
