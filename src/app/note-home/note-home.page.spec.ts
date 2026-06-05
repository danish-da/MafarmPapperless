import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoteHomePage } from './note-home.page';

describe('NoteHomePage', () => {
  let component: NoteHomePage;
  let fixture: ComponentFixture<NoteHomePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NoteHomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
