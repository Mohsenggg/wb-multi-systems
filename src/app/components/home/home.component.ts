import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, HostListener, Inject, OnDestroy, PLATFORM_ID, QueryList, ViewChildren } from '@angular/core';
import { register } from 'swiper/element/bundle'

interface HomeSection {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  buttonText?: string;
  separatorImage?: string; // NEW field

}


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]


})
export class HomeComponent  implements AfterViewInit, OnDestroy {
  slides = [

    {
      image: 'https://picsum.photos/id/1015/1600/900',
      title: 'Discover',
      text: 'Each element moves at a different speed to create depth.'
    },
    {
      image: '/images/card1.JPG',
      // title: 'Enjoy',
      // text: 'A fully responsive, touch-enabled parallax slider.'
    },
    {
      image: 'https://picsum.photos/id/1016/1600/900',
      title: 'Enjoy',
      text: 'A fully responsive, touch-enabled parallax slider.'
    },
    {
      image: 'https://picsum.photos/id/1016/1600/900',
      title: 'Enjoy',
      text: 'A fully responsive, touch-enabled parallax slider.'
    },
    {
      image: 'https://picsum.photos/id/1016/1600/900',
      title: 'Enjoy',
      text: 'A fully responsive, touch-enabled parallax slider.'
    }
  ];

  private swiperEl: any;
  private autoPlayInterval: any;

  ngAfterViewInit() {
    // Register Swiper custom element
    register();
    
    // Initialize Swiper with options
    this.swiperEl = document.querySelector('swiper-container');
    if (this.swiperEl) {
      Object.assign(this.swiperEl, {
        speed: 1000,
        parallax: true,
        loop: true,
        autoplay: {
          delay: 10000, // 10 seconds
          disableOnInteraction: false,
        },
        pagination: {
          clickable: true,
        },
        navigation: true,
      });
      
      // Initialize the swiper
      this.swiperEl.initialize();
      
      // Set up auto play
      this.startAutoPlay();
    }
  }

  startAutoPlay() {
    // Clear any existing interval
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
    
    // Set up new interval for auto play
    this.autoPlayInterval = setInterval(() => {
      if (this.swiperEl && this.swiperEl.swiper) {
        this.swiperEl.swiper.slideNext();
      }
    }, 5000); // 10 seconds
  }

  ngOnDestroy() {
    // Clean up the interval when component is destroyed
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }
}