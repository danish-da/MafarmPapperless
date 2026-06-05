import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoteWorkflowPage } from './note-workflow.page';

describe('NoteWorkflowPage', () => {
  let component: NoteWorkflowPage;
  let fixture: ComponentFixture<NoteWorkflowPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NoteWorkflowPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
