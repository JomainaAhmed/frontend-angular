import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './nav/nav' //nav import 
import { Main } from './main/main' //main import 
import { Footer } from './footer/footer' //footer import
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DataBinding } from './data-binding/data-binding';
import { DirectivesComponent } from './directives-component/directives-component';
import { DirectivesTaskComponent } from './directives-task/directives-task';
import { TaskComponent } from './task-component/task-component';
import { ChildComponent } from "../child-component/child-component";
import { CarCardsComponent } from "../task/car-cards/car-cards.component";
import { DataBindingTaskComponent } from "../task/data-binding-task/data-binding-task.component";
import { AdvancedDirectivesTask } from '../task/advanced-directives-task/advanced-directives-task';
import { FormsModule } from '@angular/forms';
import { AudioPlayerComponent } from '../task/audio-player/audio-player.component';
import { CounterParentComponent } from '../task/counter/counter-parent.component';
import { MediaParentComponent } from '../task/media/media-parent.component';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet, Nav, Main, Footer, DataBinding, DirectivesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [
    ChildComponent, 
    CarCardsComponent, 
    DataBindingTaskComponent, 
    DirectivesTaskComponent, 
    AdvancedDirectivesTask, 
    FormsModule,
    AudioPlayerComponent,
    CounterParentComponent,
    MediaParentComponent
  ]
})

export class App {
  protected readonly title = signal('Angular-first-project');
}
