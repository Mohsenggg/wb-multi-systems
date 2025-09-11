import { AfterViewInit, Component } from '@angular/core';

import Swiper from 'swiper'
import { Navigation, Pagination, Parallax } from 'swiper/modules';


@Component({
  selector: 'app-work',
  standalone: true,
  imports: [],
  templateUrl: './work.component.html',
  styleUrl: './work.component.scss'
})
export class WorkComponent implements AfterViewInit {
  ngAfterViewInit() {
    new Swiper('.swiper', {
      modules: [Navigation, Pagination, Parallax],
      speed: 1000,
      parallax: true,
      loop: true,
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });
  }
}