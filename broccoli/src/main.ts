import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app/app.component';
import { TableComponent } from './app/table/table.component';
import { PassiveDialoguesComponent } from './app/passive-dialogues/passive-dialogues.component';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', component: TableComponent },
      { path: 'script', component: PassiveDialoguesComponent }
    ])
  ]
}).catch(err => console.error(err));

