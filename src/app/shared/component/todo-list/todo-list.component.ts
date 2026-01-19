import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../module/interface';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
@Input()show!:Itodo[]
@Output()EditedObj:EventEmitter<Itodo> = new EventEmitter<Itodo>();
@Output()RemoveEmit:EventEmitter<string> = new EventEmitter<string>();
  

OnRemove(id:string){
this.RemoveEmit.emit(id)
}




OnEdit(id:Itodo){
  this.EditedObj.emit(id)
}



}
