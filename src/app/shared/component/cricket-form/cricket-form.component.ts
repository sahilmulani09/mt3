import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Icri, Imovie } from '../../module/interface';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-cricket-form',
  templateUrl: './cricket-form.component.html',
  styleUrls: ['./cricket-form.component.scss']
})
export class CricketFormComponent implements OnInit , OnChanges {

  constructor() { }
 

  ngOnInit(): void {
  }
@ViewChild('CricketForm')CricketForm!:NgForm
@Output()Emitadd:EventEmitter<Icri> = new EventEmitter<Icri>();
@Input()EditedObjj!:Icri
isInEditmode:Boolean=false
@Output()Emiteupdated:EventEmitter<Icri> = new EventEmitter<Icri>();



 ngOnChanges(changes: SimpleChanges): void {
    if(changes['EditedObjj']['currentValue']){
      this.isInEditmode=true
      this.CricketForm.form.patchValue
      (changes['EditedObjj']['currentValue'])
    }
  }

  
OnUpdate(){
  if(this.CricketForm.valid){
    let Updated_obj:Icri={
      ...this.CricketForm.value,
      id:this.EditedObjj.id
    }
    this.CricketForm.reset()
    this.isInEditmode=false
    this.Emiteupdated.emit(Updated_obj)
  }
}

  OnSubmit(){
    if(this.CricketForm.valid){
      let cri_obj:Icri={
        ...this.CricketForm.value,
        id:Date.now.toString()
      }
      this.CricketForm.reset()
      this.Emitadd.emit(cri_obj)
    }
  }
}
