import { Component, OnInit } from '@angular/core';
import { professor } from '../professor';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ProfessorService } from '../professor-service';

@Component({
  selector: 'app-professor-component',
  standalone: false,
  templateUrl: './professor-component.html',
  styleUrl: './professor-component.css'
})
export class ProfessorComponent  implements OnInit {

  professors: professor[] = [];
  formGroupProfessor: FormGroup;
  isEditing: boolean = false;

  constructor(private formBuilder: FormBuilder, 
    private service: ProfessorService) {

      this.formGroupProfessor = this.formBuilder.group({
        id: [''],
        nome: [''],
        idade: [''],
        sexo: [''],
        disciplinas: ['']
      });
    }

    ngOnInit(): void {
      this.service.getAllProfessors().subscribe(
        {
          next: json => this.professors = json,
        }
      );
    }

    save() {
      this.service.save(this.formGroupProfessor.value).subscribe(
        {
          next: json =>{
            this.professors.push(json);
            this.formGroupProfessor.reset();
          }
        }
      )
    }

    
  onClickDelete(professor: professor) {
    this.service.delete(professor).subscribe(
      {
        next: () => {
          this.professors = this.professors.filter(p => p.id !== professor.id);
        }
      }
    )
  }

  onClickUpdate(professor: professor) {
    this.formGroupProfessor.setValue(professor);
    this.isEditing = true;
  }
  update() {
    this.service.update(this.formGroupProfessor.value).subscribe(
      {
        next: json => {
          let index = this.professors.findIndex(p => p.id === json.id);
          this.professors[index] = json;
          this.isEditing = false;
          this.formGroupProfessor.reset();
        }
      }
    )
  }
  }
