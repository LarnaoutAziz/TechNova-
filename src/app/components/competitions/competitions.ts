
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-competitions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './competitions.html',
  styleUrl: './competitions.css'
})
export class Competitions implements OnInit {
  competitions: any[] = [];
  form: any = {};

  ngOnInit() {
    this.loadCompetitions();
  }

  loadCompetitions() {
    // Mock data
    this.competitions = [
      { id: 1, title: 'Web Dev Challenge', start: '2025-01-01', end: '2025-01-31', status: 'Upcoming', description: 'Build a web app' },
      { id: 2, title: 'Mobile App Contest', start: '2024-12-01', end: '2024-12-31', status: 'Ongoing', description: 'Create a mobile app' }
    ];
  }

  save() {
    if (this.form.id) {
      const index = this.competitions.findIndex(c => c.id === this.form.id);
      if (index !== -1) {
        this.competitions[index] = { ...this.form };
      }
    } else {
      this.form.id = Math.max(...this.competitions.map(c => c.id), 0) + 1;
      this.competitions.push({ ...this.form });
    }
    this.resetForm();
  }

  edit(comp: any) {
    this.form = { ...comp };
  }

  delete(id: number) {
    if (confirm('Are you sure you want to delete this competition?')) {
      this.competitions = this.competitions.filter(c => c.id !== id);
    }
  }

  resetForm() {
    this.form = {};
  }
}
