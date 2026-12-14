import { HttpClient, HttpErrorResponse, HttpEvent, HttpEventType } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Subscription } from 'rxjs';

interface Upload {
  url: string;
}

@Component({
  imports: [],
  selector: 'app-file-upload',
  styleUrl: './file-upload.css',
  templateUrl: './file-upload.html',
})
export class FileUpload {
  private http = inject(HttpClient);
  private subscription?: Subscription;

  progress = signal(0);
  url = signal('');
  error = signal('');
  uploading = signal(false);

  start(files: FileList | null) {
    const file = files?.[0];
    if (!file) {
      this.error.set('Choose a file first');
      return;
    }

    // FormData = the same body a normal <form> file upload sends
    const body = new FormData();
    body.append('file', file);
    this.progress.set(0);
    this.url.set('');
    this.error.set('');
    this.uploading.set(true);

    // observe: 'events' gives every step of the request, not only the final response
    // reportUploadProgress adds UploadProgress events (needs withXhr() in app.config.ts)
    this.subscription = this.http
      .post<Upload>('/api/uploads', body, { observe: 'events', reportUploadProgress: true })
      .subscribe({
        next: (event) => this.onEvent(event),
        error: (error: HttpErrorResponse) => {
          // error.error is the body the server sent back, e.g. { message: 'File is too large' }
          const message = error.error?.message;
          this.error.set(message ? `Error ${error.status}: ${message}` : `Error ${error.status}`);
          this.uploading.set(false);
        },
      });
  }

  onEvent(event: HttpEvent<Upload>) {
    if (event.type === HttpEventType.UploadProgress) {
      // total can be undefined, so fall back to 0%
      const total = event.total ?? 0;
      this.progress.set(total ? Math.round((event.loaded / total) * 100) : 0);
    } else if (event.type === HttpEventType.Response) {
      this.url.set(event.body?.url ?? '');
      this.progress.set(100);
      this.uploading.set(false);
    }
  }

  // unsubscribe() also aborts the request in the browser
  cancel() {
    this.subscription?.unsubscribe();
    this.uploading.set(false);
    this.error.set('Upload cancelled');
  }
}
