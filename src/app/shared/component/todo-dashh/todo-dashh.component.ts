import { Component, OnInit } from '@angular/core';
import { studentsdata } from '../../const/data';
import { Itodo } from '../../module/interface';

@Component({
  selector: 'app-todo-dashh',
  templateUrl: './todo-dashh.component.html',
  styleUrls: ['./todo-dashh.component.scss']
})
export class TodoDashhComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


todoArr:Array<Itodo>=studentsdata






DefinationRemove(id: string) {
  this.todoArr = this.todoArr.filter(todoArr => todoArr.id !== id);
}


Definationnew(Add:Itodo){
  this.todoArr.push(Add)

}

EDitedStore ! :Itodo

Definationofedit(edit:Itodo){
this.EDitedStore=edit
}

UpdatedObj(A:Itodo){
  let getindex = this.todoArr.findIndex(B => B.id === A.id)
  this.todoArr[getindex]=A

}

}
