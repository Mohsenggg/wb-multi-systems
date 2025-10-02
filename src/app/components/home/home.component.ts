import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, HostListener, Inject, OnDestroy, PLATFORM_ID, QueryList, ViewChildren } from '@angular/core';
import { RouterModule } from '@angular/router';
import { register } from 'swiper/element/bundle'

interface HomeSection {
  title: string;
    title2: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  buttonText?: string;
  separatorImage?: string; // NEW field

}


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]


})
export class HomeComponent  implements AfterViewInit, OnDestroy {


  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}



  slides = [

    {
      image: 'assets/images/facade.jpg',
      title: 'Facade Systems',
      text: "We design and install aluminum and glass facades that combine aesthetics with durability. Our solutions provide modern and sleek exteriors while ensuring energy efficiency and protection against environmental factors"
    },
    {
      image: 'assets/images/doors.jpg',
      title: 'Aluminum Doors & Window',
      text: "High-performance aluminum doors and windows offering strength, weather resistance, and modern design."
    },
    {
      image: 'assets/images/design.jpg',
      title: 'Interior & Exterior Designs',
      text: "We offer modern kitchen designs that combine style and functionality, using premium materials and high-quality finishes for lasting durability. Our smart and practical space planning ensures every corner of your kitchen is optimized for comfort, organization, and elegance"
    }
  ];

  private swiperEl: any;
  private autoPlayInterval: any;
 ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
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
            delay: 10000,
            disableOnInteraction: false,
          },
          pagination: { clickable: true },
          navigation: true,
        });

        this.swiperEl.initialize();
        this.startAutoPlay();
      }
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

 scrollTo(id: string, event: Event) {
    event.preventDefault();

    // Close mobile menu if open
    if (isPlatformBrowser(this.platformId)) {
        const navLinks = this.document.querySelector('.nav-links');
        const menuToggle = this.document.querySelector('.menu-toggle');
        
        if (navLinks && menuToggle) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        }

        const el = this.document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
  }

  toggleMobileMenu() {
    if (isPlatformBrowser(this.platformId)) {
        const navLinks = this.document.querySelector('.nav-links');
        const menuToggle = this.document.querySelector('.menu-toggle');
        
        if (navLinks && menuToggle) {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        }
    }
  }
}