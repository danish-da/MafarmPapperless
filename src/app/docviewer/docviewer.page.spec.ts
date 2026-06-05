import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DocviewerPage } from './docviewer.page';

describe('DocviewerPage', () => {
  let component: DocviewerPage;
  let fixture: ComponentFixture<DocviewerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DocviewerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
