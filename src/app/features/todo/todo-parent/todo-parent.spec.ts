import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoParent } from './todo-parent';

describe('TodoParent', () => {
  let component: TodoParent;
  let fixture: ComponentFixture<TodoParent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoParent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoParent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
