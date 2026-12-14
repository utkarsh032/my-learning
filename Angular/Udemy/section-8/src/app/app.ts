import { Component } from '@angular/core';
import { HttpClientBasics } from './lessons/http-client-basics/http-client-basics';
import { FileUpload } from './lessons/file-upload/file-upload';
import { Interceptors } from './lessons/interceptors/interceptors';

@Component({
  imports: [HttpClientBasics, FileUpload, Interceptors],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly courseName = 'Definitive Angular (Signals Edition)';
  protected readonly section = 'Section 8';
  protected readonly sectionTitle = 'Angular HTTP Client';
}
