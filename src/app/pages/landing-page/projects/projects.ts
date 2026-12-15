import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ProjectCard, Project } from './project-card/project-card';

@Component({
  selector: 'app-projects',
  imports: [TranslatePipe, ProjectCard],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss'],
})
export class Projects {
  projects: Project[] = [
    {
      name: 'Fotogram',
      description: 'future.fotogram.descriptionText',
      status: 'done',
      skills: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/WeinbergSolution/fotogram',
      linkProject: 'https://pascalweinberg.developerakademie.net/fotogram/index.html',
      logo: 'img/fotogram-preview.png',
    },
    {
      name: 'Bestell-App',
      description: 'future.bestell-app.descriptionText',
      status: 'done',
      skills: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/WeinbergSolution/bestellApp',
      linkProject: 'https://pascalweinberg.developerakademie.net/bestellApp/index.html',
      logo: 'img/bestellApp-preview.png',
    },
    {
      name: 'El Pollo Loco',
      description: 'future.polloloco.descriptionText',
      status: 'done',
      skills: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/WeinbergSolution/ElPolloLoco',
      linkProject: 'https://pascalweinberg.developerakademie.net/ElPolloLoco/index.html',
      logo: 'img/el_Pollo_Loco.jpg',
    },
    {
      name: 'Join',
      description: 'future.join.descriptionText',
      status: 'done',
      skills: ['Angular', 'TypeScript', 'HTML', 'CSS'],
      link: 'https://github.com/WeinbergSolution/join-project',
      linkProject:
        'https://pascalweinberg.developerakademie.net/angular-projects/modul-15/join/index.html',
      logo: 'img/join.jpg',
    },
    {
      name: 'Bookstore',
      description: 'future.bookstore.descriptionText',
      status: 'done',
      skills: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/WeinbergSolution/bookstore',
      linkProject: 'https://pascalweinberg.developerakademie.net/bookstore/index.html',
      logo: 'img/bookstore-preview.png',
    },
    {
      name: 'Pokedex',
      description: 'future.pokedex.descriptionText',
      status: 'done',
      skills: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/WeinbergSolution/Pokedex',
      linkProject: 'https://pascalweinberg.developerakademie.net/Pokedex/index.html',
      logo: 'img/Pokedex.png',
    },
  ];

  currentIndex: number | null = null;

  updateProject(index: number, dialog: HTMLDialogElement) {
    this.currentIndex = index;
    if (!dialog.open) dialog.showModal();
  }

  nextProject(dialog: HTMLDialogElement) {
    if (this.currentIndex === null) return;
    this.updateProject((this.currentIndex + 1) % this.projects.length, dialog);
  }
}
