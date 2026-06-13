import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Validateur personnalisé : l'expérience doit être un nombre entre 0 et 50.
export function experienceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = control.value;
    if (valeur === null || valeur === '' || valeur === undefined) {
      return null; // on laisse "required" gérer le vide
    }
    const annees = Number(valeur);
    return Number.isFinite(annees) && annees >= 0 && annees <= 50
      ? null
      : { experienceInvalide: true };
  };
}
