import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PastWinners } from './past-winners';

describe('PastWinners', () => {
  let component: PastWinners;
  let fixture: ComponentFixture<PastWinners>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PastWinners]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PastWinners);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
