import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieDashhComponent } from './movie-dashh.component';

describe('MovieDashhComponent', () => {
  let component: MovieDashhComponent;
  let fixture: ComponentFixture<MovieDashhComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovieDashhComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieDashhComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
