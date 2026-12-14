import { Component, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [TranslatePipe, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private fb = inject(FormBuilder);
  submission = signal<'idle' | 'sending' | 'success' | 'error'>('idle');

  contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    message: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(4000)]],
    privacy: [false, Validators.requiredTrue],
    website: [''],
  });

  get name() {
    return this.contactForm.controls.name;
  }

  get email() {
    return this.contactForm.controls.email;
  }

  get message() {
    return this.contactForm.controls.message;
  }

  async submit() {
    if (this.submission() === 'sending') return;
    this.contactForm.markAllAsTouched();
    if (this.contactForm.invalid) return;

    this.submission.set('sending');
    try {
      const response = await fetch(new URL('contact.php', document.baseURI), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.contactForm.getRawValue()),
      });
      const isJson = response.headers.get('Content-Type')?.includes('application/json');
      if (!response.ok || !isJson || (await response.json()).success !== true) {
        this.submission.set('error');
        return;
      }
      this.contactForm.reset();
      this.submission.set('success');
    } catch {
      this.submission.set('error');
    }
  }
}
