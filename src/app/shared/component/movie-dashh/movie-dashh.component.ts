import { Component, OnInit } from '@angular/core';
import { Imovie } from '../../module/interface';
import { moviesData } from '../../const/data';

@Component({
  selector: 'app-movie-dashh',
  templateUrl: './movie-dashh.component.html',
  styleUrls: ['./movie-dashh.component.scss']
})
export class MovieDashhComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

MovieArr:Array<Imovie>=moviesData

DefinationAdd(add:Imovie){
  this.MovieArr.unshift(add)
}


EDitedStore ! :Imovie

DefinationEdit(edit:Imovie){
this.EDitedStore=edit
}


DefinationUpdate(A:Imovie){
  let getindex = this.MovieArr.findIndex(B => B.id === A.id)
  this.MovieArr[getindex]=A

}
 

ToDelete(id: string) {
  this.MovieArr = this.MovieArr.filter(movie => movie.id !== id);
}

}
