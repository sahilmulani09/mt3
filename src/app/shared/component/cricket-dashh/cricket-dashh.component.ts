import { Component, OnInit } from '@angular/core';
import { Icri } from '../../module/interface';
import { cricketersdata } from '../../const/data';

@Component({
  selector: 'app-cricket-dashh',
  templateUrl: './cricket-dashh.component.html',
  styleUrls: ['./cricket-dashh.component.scss']
})
export class CricketDashhComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


CriArr:Array<Icri>=cricketersdata

DefinationAdd(add:Icri){
  this.CriArr.unshift(add)
}



EDitedStore !:Icri

Definatonedit(edit:Icri){
this.EDitedStore=edit
}

DefinationRemove(id: string) {
  this.CriArr = this.CriArr.filter(A => A.id !== id);
}

DefinationUpdate(A:Icri){
  let getindex = this.CriArr.findIndex(B => B.id === A.id)
  this.CriArr[getindex]=A

}





}
