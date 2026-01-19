import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Imovie } from '../../module/interface';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss']
})
export class MovieFormComponent implements OnInit , OnChanges {

  constructor() { }
   ngOnInit(): void {
  }
 

 
@ViewChild('MovieForm')MovieForm!:NgForm
@Output()Emitadd:EventEmitter<Imovie> = new EventEmitter<Imovie>()
@Input()edit!:Imovie
isInEditmode:boolean=false
@Output()Emiteupdated:EventEmitter<Imovie> =new EventEmitter<Imovie>()

 ngOnChanges(changes: SimpleChanges): void {
   if(changes['edit']['currentValue']){
    this.isInEditmode=true
   this.MovieForm.form.patchValue
   (changes['edit']['currentValue'])
   }
  }

OnUpdate(){
  if(this.MovieForm.valid){
    let Updated_obj:Imovie={
      ...this.MovieForm.value,
      id:this.edit.id
    }
    this.MovieForm.reset()
    this.isInEditmode=false
    this.Emiteupdated.emit(Updated_obj)
  }
}

OnSubmit(){
  if(this.MovieForm.valid){
    let Movie_obj:Imovie={
      ...this.MovieForm.value,
      id:Date.now.toString()
    }
    this.MovieForm.reset()
    this.Emitadd.emit(Movie_obj)
  }
}
 






}
