import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MusicSaved } from './music-saved';

describe('MusicSaved', () => {
  let component: MusicSaved;
  let fixture: ComponentFixture<MusicSaved>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MusicSaved],
    }).compileComponents();

    fixture = TestBed.createComponent(MusicSaved);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
