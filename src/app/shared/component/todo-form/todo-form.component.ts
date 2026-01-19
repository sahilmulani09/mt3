import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../module/interface';
import { outputAst } from '@angular/compiler';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit , OnChanges{

  constructor() { }
 

  ngOnInit(): void {
  }
@ViewChild('Todoform')Todoform!: NgForm
@Output()emitnew:EventEmitter <Itodo> = new EventEmitter<Itodo>();
@Input()Editform!:Itodo
@Output()Emiteupdated:EventEmitter<Itodo> = new EventEmitter<Itodo>();

isInEditmode:boolean=false


 ngOnChanges(changes: SimpleChanges): void {
if(changes['Editform']['currentValue']){
  this.isInEditmode=true
  this.Todoform.form.patchValue
  (changes['Editform']['currentValue'])
}
  }

  OnUpdate(){
    if(this.Todoform.valid){
      let Updated_obj:Itodo={
        ...this.Todoform.value,
        id:this.Editform.id
      }
      this.Todoform.reset()
      this.isInEditmode=false
      this.Emiteupdated.emit(Updated_obj)
    }
  }

  OnSubmit(){
    if(this.Todoform.valid){
     let todo_obj:Itodo={

      ...this.Todoform.value,
      id:Date.now().toString()
     }
     this.Todoform.reset()
     this.emitnew.emit(todo_obj)
    }
  }
}
