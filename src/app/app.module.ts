import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MovieDashhComponent } from './shared/component/movie-dashh/movie-dashh.component';
import { MovieFormComponent } from './shared/component/movie-form/movie-form.component';
import { MovieListComponent } from './shared/component/movie-list/movie-list.component';
import { TodoDashhComponent } from './shared/component/todo-dashh/todo-dashh.component';
import { TodoFormComponent } from './shared/component/todo-form/todo-form.component';
import { TodoListComponent } from './shared/component/todo-list/todo-list.component';
import { CardDashhComponent } from './shared/component/card-dashh/card-dashh.component';
import { CardListComponent } from './shared/component/card-list/card-list.component';
import { CardFormComponent } from './shared/component/card-form/card-form.component';
import { CricketDashhComponent } from './shared/component/cricket-dashh/cricket-dashh.component';
import { CricketListComponent } from './shared/component/cricket-list/cricket-list.component';
import { CricketFormComponent } from './shared/component/cricket-form/cricket-form.component';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AppComponent,
    MovieDashhComponent,
    MovieFormComponent,
    MovieListComponent,
    TodoDashhComponent,
    TodoFormComponent,
    TodoListComponent,
    CardDashhComponent,
    CardListComponent,
    CardFormComponent,
    CricketDashhComponent,
    CricketListComponent,
    CricketFormComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatButtonModule,
    FormsModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
