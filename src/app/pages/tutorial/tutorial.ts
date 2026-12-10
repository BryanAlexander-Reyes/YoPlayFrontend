import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Tutoriales } from '../../models/tutoriales';
import { TutorialesService } from '../../ApisMidUsuario/toturiales.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-tutorial',
  imports: [],
  templateUrl: './tutorial.html',
  styleUrl: './tutorial.css',
})
export class Tutorial implements OnInit {

  tutoriales: Tutoriales[] = [];
  tutorialAbierto: number | null = null;
  urlVideo : SafeResourceUrl | null = null;

  constructor(
    private location: Location,
    private tutorialesService: TutorialesService,
    private sanitizer: DomSanitizer
  ) {}
  ngOnInit(): void {
    this.obtenerTutoriales();
  }

  obtenerTutoriales(): void {
    this.tutorialesService.obtenerTutoriales().subscribe({
      next: (respuesta) => {
        if (respuesta.succes && respuesta.status === 200) {
          this.tutoriales = respuesta.Data ?? [];
          console.log('tutoriales obtenidos:', this.tutoriales);
        } else {
          console.error(respuesta.Messaje);
        }
      },
      error: (error) => {
        console.error('Error al obtener los tutoriales: ', error);
      },
    });
  }
  mostrarTutorial(index: number): void {
    if(this.tutorialAbierto === index){
        this.tutorialAbierto = null;
        this.urlVideo = null;
        return;
    }
    this.tutorialAbierto = index;
    this.urlVideo= this.obtenerUrlVideo(
        this.tutoriales[index].LinkTutorial
    );
  }
  volver(): void {
    this.location.back();
  }


//   mostrar video

obtenerUrlVideo(link: string): SafeResourceUrl | null {
    try{
        const url = new URL(link);
        let idVideo: string | null = null;
        if (url.protocol !== 'https:'){
            return null;
        }
        if (url.hostname === 'youtu.be'){
            idVideo = url.pathname.substring(1);
        }else if(
            url.hostname === 'www.youtube.com' ||
            url.hostname === 'youtube.com'
        ){
            idVideo = url.searchParams.get('v');
        }
        if (!idVideo || !/^[a-zA-Z0-9_-]{11}$/.test(idVideo)){
            return null;
        }
        return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${idVideo}?autoplay=1&mute=1`);
    }catch{
        return null;
    }
}
}
