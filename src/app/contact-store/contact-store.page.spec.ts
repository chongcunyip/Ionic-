import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactStorePage } from './contact-store.page';

describe('ContactStorePage', () => {
  let component: ContactStorePage;
  let fixture: ComponentFixture<ContactStorePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactStorePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
