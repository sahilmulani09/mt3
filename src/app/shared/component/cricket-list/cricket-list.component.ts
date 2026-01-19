import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Icri } from '../../module/interface';

@Component({
  selector: 'app-cricket-list',
  templateUrl: './cricket-list.component.html',
  styleUrls: ['./cricket-list.component.scss']
})
export class CricketListComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

@Input()cricketdata!:Icri[]
@Output()EditedObj:EventEmitter<Icri> = new EventEmitter<Icri>();
@Output()Emitremove : EventEmitter<string> = new EventEmitter <string>();



Onedit(id:Icri){
  this.EditedObj.emit(id)
}



OnRemove(ID:string){
  this.Emitremove.emit(ID)
}









}
