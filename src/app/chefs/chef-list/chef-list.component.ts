import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ChefsService } from '../chefs.service';
import { Chef } from 'src/app/core/models/chef.model';
import { Observable, map, shareReplay } from 'rxjs';
import { SensTri } from 'src/app/core/pipes/tri-experience.pipe';

interface ChefStats {
  total: number;
  experienceMoyenne: number;
  plusExperimente: Chef | null;
}

@Component({
  selector: 'app-chef-list',
  templateUrl: './chef-list.component.html',
  styleUrls: ['./chef-list.component.css']
})
export class ChefListComponent {

  chefs$: Observable<Chef[]> = new Observable<Chef[]>();
  stats$: Observable<ChefStats> = new Observable<ChefStats>();

  specialities: string[] = [];

  // Filtres (liés au template via [(ngModel)])
  recherche = '';
  specialite = '';
  sensTri: SensTri = '';

  constructor(private router: Router, private chefsService: ChefsService) { }

  ngOnInit() {
    // une seule requête HTTP, partagée entre la liste et les stats
    this.chefs$ = this.chefsService.getChefs().pipe(shareReplay(1));

    // Observable dérivé via map() pour le bloc statistiques
    this.stats$ = this.chefs$.pipe(
      map(chefs => this.calculerStats(chefs))
    );

    this.chefsService.getSpecialities().subscribe(s => this.specialities = s);
  }

  private calculerStats(chefs: Chef[]): ChefStats {
    if (!chefs || chefs.length === 0) {
      return { total: 0, experienceMoyenne: 0, plusExperimente: null };
    }
    const totalExperience = chefs.reduce((acc, c) => acc + Number(c.experienceYears || 0), 0);
    const plusExperimente = chefs.reduce((max, c) =>
      Number(c.experienceYears || 0) > Number(max.experienceYears || 0) ? c : max, chefs[0]);

    return {
      total: chefs.length,
      experienceMoyenne: Math.round((totalExperience / chefs.length) * 10) / 10,
      plusExperimente
    };
  }

  goToChefDetail(chefId: string) {
    this.router.navigate(['/chef', chefId]);
  }
}
