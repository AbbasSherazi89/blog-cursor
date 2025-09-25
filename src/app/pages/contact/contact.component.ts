import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  model = { name: '', email: '', message: '' };

  onSubmit(form: NgForm) {
    if (form.invalid) return;
    alert('Message sent!');
    form.resetForm();
  }
}
