import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CricketDashhComponent } from './cricket-dashh.component';

describe('CricketDashhComponent', () => {
  let component: CricketDashhComponent;
  let fixture: ComponentFixture<CricketDashhComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CricketDashhComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CricketDashhComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
