import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardDashhComponent } from './card-dashh.component';

describe('CardDashhComponent', () => {
  let component: CardDashhComponent;
  let fixture: ComponentFixture<CardDashhComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardDashhComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardDashhComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
