import { Component } from '@angular/core';

@Component({
  selector: 'app-task-component',
  imports: [],
  templateUrl: './task-component.html',
  styleUrl: './task-component.css',
})

export class TaskComponent {
  audioList: string[] = [
    '../assets/audio1.mp3',
    '../assets/audio2.mp3',
    '../assets/audio3.mp3'
  ];

  currentIndex = 0;
  isPlaying = false;

  toggle(audio: HTMLAudioElement) {
    if (this.isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    this.isPlaying = !this.isPlaying;
  }

  prev(audio: HTMLAudioElement) {
    this.currentIndex =
      (this.currentIndex - 1 + this.audioList.length) % this.audioList.length;
    audio.load();
    audio.play();
    this.isPlaying = true;
  }

  next(audio: HTMLAudioElement) {
    this.currentIndex =
      (this.currentIndex + 1) % this.audioList.length;
    audio.load();
    audio.play();
    this.isPlaying = true;
  }

}

