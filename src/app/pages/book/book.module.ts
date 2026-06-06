import { NgModule } from '@angular/core';
import { BookRoutingModule } from './book-routing.module';
import { BooklistComponent } from './booklist/booklist.component';

@NgModule({
  imports: [BookRoutingModule, BooklistComponent]
})
export class BookModule {}
