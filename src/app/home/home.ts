import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  user = { FirstName: '', LastName: '', Email: '', Mobile: '' };

  ngOnInit(): void {}

  onSubmit(form: NgForm) {
    alert(JSON.stringify(form.value));
  }

  onReset(form: NgForm) {
    form.resetForm();
  }
}
