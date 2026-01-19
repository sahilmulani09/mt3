import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Imovie } from '../../module/interface';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss']
})
export class MovieListComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


@Input('Moviedata')Moviedata!: Imovie[]
@Output()EditedObj: EventEmitter<Imovie> = new EventEmitter<Imovie>();
@Output()emitremove: EventEmitter<string> = new EventEmitter<string>();


Onedit(id:Imovie){
  this.EditedObj.emit(id)
}

OnRemove(id:string){
  this.emitremove.emit(id)

}

}
