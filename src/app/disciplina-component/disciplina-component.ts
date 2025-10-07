import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { DisciplinaService } from '../disciplina-service';
import { Disciplina } from '../disciplina';

@Component({
  selector: 'app-disciplina-component',
  standalone: false,
  templateUrl: './disciplina-component.html',
  styleUrl: './disciplina-component.css'
})
export class DisciplinaComponent implements OnInit {

  disciplinas: Disciplina[] = [];
  formgGroupDisciplina: FormGroup;
  isEditing: boolean = false;

  constructor(
    private formbuilder: FormBuilder,
    private service: DisciplinaService
  ) {
    this.formgGroupDisciplina = this.formbuilder.group({
      id: [''],
      nome: [''],
      descricao: [''],
      cargaHoraria: [''],
      semestre: [[]]   // array porque vamos usar checkboxes
    });
  }

  ngOnInit(): void {
    this.service.getAllDisciplinas().subscribe({
      next: json => this.disciplinas = json,
    });
  }

  save() {
    this.service.save(this.formgGroupDisciplina.value).subscribe({
      next: json => {
        this.disciplinas.push(json);
        this.formgGroupDisciplina.reset();
      }
    });
  }

  onClickDelete(disciplina: Disciplina) {
    this.service.delete(disciplina).subscribe({
      next: () => {
        this.disciplinas = this.disciplinas.filter(d => d.id !== disciplina.id);
      }
    });
  }

  onClickUpdate(disciplina: Disciplina) {
    this.formgGroupDisciplina.setValue(disciplina);
    this.isEditing = true;
  }

  update() {
    this.service.update(this.formgGroupDisciplina.value).subscribe({
      next: json => {
        let index = this.disciplinas.findIndex(d => d.id == json.id);
        this.disciplinas[index] = json;
        this.isEditing = false;
        this.formgGroupDisciplina.reset();
      }
    });
  }
  
  onCheckboxChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const semestreArray: string[] = this.formgGroupDisciplina.value.semestre || [];

    if (input.checked) {
      semestreArray.push(input.value);
    } else {
      const index = semestreArray.indexOf(input.value);
      if (index >= 0) {
        semestreArray.splice(index, 1);
      }
    }

    this.formgGroupDisciplina.patchValue({ semestre: semestreArray });
  }
}