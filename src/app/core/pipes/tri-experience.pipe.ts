import { Pipe, PipeTransform } from '@angular/core';
import { Chef } from '../models/chef.model';

export type SensTri = '' | 'asc' | 'desc';

@Pipe({
  name: 'triExperience'
})
export class TriExperiencePipe implements PipeTransform {

  transform(chefs: Chef[] | null, sens: SensTri = ''): Chef[] {
    if (!chefs) return [];
    if (sens === '') return chefs;

    // slice() pour ne pas muter le tableau d'origine
    return chefs.slice().sort((a, b) => {
      return sens === 'asc'
        ? a.experienceYears - b.experienceYears
        : b.experienceYears - a.experienceYears;
    });
  }

}
