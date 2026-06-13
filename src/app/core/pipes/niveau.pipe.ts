import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'niveau'
})
export class NiveauPipe implements PipeTransform {

  transform(value: number | string | null | undefined): string {
    if (value == null || value === '') return 'Inconnu';
    const annees = Number(value);
    if (annees < 3) return '🌱 Débutant';
    if (annees <= 10) return '👨‍🍳 Confirmé';
    return '⭐ Expert';
  }

}
