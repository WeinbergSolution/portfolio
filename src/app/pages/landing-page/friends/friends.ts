import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-friends',
  imports: [TranslatePipe],
  templateUrl: './friends.html',
  styleUrls: ['./friends.scss'],
})
export class Friends {
  testimonials = [
    { name: 'friends.friendOne', quote: 'friends.friendOneAnswer' },
    { name: 'friends.friendTwo', quote: 'friends.friendTwoAnswer' },
    { name: 'friends.friendThree', quote: 'friends.friendThreeAnswer' },
  ];
  activeIndex = 0;

  changeTestimonial(direction: number) {
    const count = this.testimonials.length;
    this.activeIndex = (this.activeIndex + direction + count) % count;
  }
}
