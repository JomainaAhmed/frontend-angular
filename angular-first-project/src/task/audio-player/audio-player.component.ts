import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-audio-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audio-player.component.html',
  styleUrl: './audio-player.component.css'
})
export class AudioPlayerComponent {
  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  playlist = [
    { title: 'SoundHelix Song 1', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { title: 'SoundHelix Song 2', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
    { title: 'Horse Sound', url: 'https://www.w3schools.com/html/horse.mp3' }
  ];

  currentIndex = 0;
  isPlaying = false;

  get currentTrack() {
    return this.playlist[this.currentIndex];
  }

  togglePlay() {
    const player = this.audioPlayer.nativeElement;
    if (this.isPlaying) {
      player.pause();
    } else {
      player.play();
    }
    this.isPlaying = !this.isPlaying;
  }

  nextTrack() {
    this.currentIndex = (this.currentIndex + 1) % this.playlist.length;
    this.loadAndPlay();
  }

  prevTrack() {
    this.currentIndex = (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
    this.loadAndPlay();
  }

  loadAndPlay() {
    const player = this.audioPlayer.nativeElement;
    // Set src manually if needed or let binding handle it. 
    // Since src is bound, we just need to play if it was playing.
    setTimeout(() => {
        if (this.isPlaying) {
            player.play();
        }
    }, 0);
  }

  selectTrack(index: number) {
    this.currentIndex = index;
    this.loadAndPlay();
  }
}
