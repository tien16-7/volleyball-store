import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit, OnDestroy {
  newsletterEmail: string = '';
  isSubscribing: boolean = false;
  subscriptionSuccess: boolean = false;
  showBackToTop: boolean = false;

  private animationInterval: any;

  ngOnInit() {
    this.startFloatingAnimation();
  }

  ngOnDestroy() {
    if (this.animationInterval) {
      clearInterval(this.animationInterval);
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.showBackToTop = window.pageYOffset > 300;
  }

  subscribeNewsletter() {
    if (!this.newsletterEmail) return;

    this.isSubscribing = true;
    
    // Simulate API call
    setTimeout(() => {
      this.isSubscribing = false;
      this.subscriptionSuccess = true;
      this.newsletterEmail = '';
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        this.subscriptionSuccess = false;
      }, 3000);
    }, 1500);
  }

  openSocial(platform: string) {
    const urls = {
      facebook: 'https://facebook.com/royalpetstore',
      instagram: 'https://instagram.com/royalpetstore',
      youtube: 'https://youtube.com/royalpetstore',
      tiktok: 'https://tiktok.com/@royalpetstore'
    };
    
    window.open(urls[platform as keyof typeof urls], '_blank');
  }

  trackClick(section: string) {
    console.log(`Footer link clicked: ${section}`);
    // Add analytics tracking here
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  private startFloatingAnimation() {
    const pets = document.querySelectorAll('.floating-pet');
    
    this.animationInterval = setInterval(() => {
      pets.forEach((pet, index) => {
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        const randomRotation = Math.random() * 360;
        
        (pet as HTMLElement).style.transform = 
          `translate(${randomX}vw, ${randomY}vh) rotate(${randomRotation}deg)`;
      });
    }, 3000);
  }
}