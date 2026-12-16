import { Component, ViewEncapsulation } from '@angular/core';
import { App } from '../../app';
import { Title, DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Secret {
  episode: number;
  title: string;
  description: string;
  image: string;
  videoUrl: SafeResourceUrl;
}

@Component({
  selector: 'app-secrets-page',
  standalone: true,
  templateUrl: './secrets-of-the-masterbones.page.html',
  encapsulation: ViewEncapsulation.None
})
export class SecretsPageComponent {
  buttonColor = 'blue';
  title = '';

  order: 'newest' | 'oldest' = 'newest';

  activeVideoUrl: SafeResourceUrl | null = null;
  activeVideoTitle = '';

  secrets: Secret[];

  constructor(
    public app: App,
    private titleService: Title,
    private sanitizer: DomSanitizer
  ) {
    this.titleService.setTitle('Secrets of the Masterbones');

    this.secrets = [
      {
        episode: 1,
        title: 'Ancient Medicine',
        description: 'A tour of the garden with a focus on ancient medicinal plants.',
        image: 'images/secrets/AncientMedicine.png',
        videoUrl: this.video('https://www.youtube.com/embed/bZ1Rj8QK0J0')
      },
      {
        episode: 2,
        title: 'Brandywine Tomato Scraps Chicken Party',
        description: 'I love giving back to the community.',
        image: 'images/secrets/BrandywineTomatoScraps.png',
        videoUrl: this.video('https://www.youtube.com/embed/X74HtHpvCL0')
      },
      {
        episode: 3,
        title: 'Plant Hardening Joy Ride',
        description: 'I drive around with my plants to toughen them up, windows all the way down.',
        image: 'images/secrets/PlantHardeningJoyRide.png',
        videoUrl: this.video('https://www.youtube.com/embed/jTpm5bq4si4')
      },
      {
        episode: 4,
        title: 'Guerrilla Grow Dance Part 1',
        description: 'The first part shows my dance moves.',
        image: 'images/secrets/GuerrillaGrow1.png',
        videoUrl: this.video('https://www.youtube.com/embed/u0NlePyVC2E')
      },
      {
        episode: 5,
        title: 'Guerrilla Grow Dance Part 2',
        description: 'The second part shows off the plants.',
        image: 'images/secrets/GuerrillaGrow2.png',
        videoUrl: this.video('https://www.youtube.com/embed/rUWcUSfMn1k')
      },
      {
        episode: 6,
        title: '100 Subscribers Chicken Party',
        description: 'The most difficult milestone to hit is your first hundred!',
        image: 'images/secrets/HundredSubscribersChickenParty.png',
        videoUrl: this.video('https://www.youtube.com/embed/bTtsc-x7uto')
      },
      {
        episode: 7,
        title: 'Cauliflower Chicken Party',
        description: 'As the famous Zen Master Zuigan Roshi taught, there is no such thing as trash!',
        image: 'images/secrets/CauliflowerChickenParty.png',
        videoUrl: this.video('https://www.youtube.com/embed/QbO32U3M9WA')
      }
    ];
  }

  private video(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  get sortedSecrets(): Secret[] {
    return this.order === 'newest'
      ? [...this.secrets].sort((a, b) => b.episode - a.episode)
      : [...this.secrets].sort((a, b) => a.episode - b.episode);
  }

  setOrder(order: 'newest' | 'oldest'): void {
    this.order = order;
  }

  openVideo(secret: Secret): void {
    this.activeVideoUrl = secret.videoUrl;
    this.activeVideoTitle = secret.title;
  }

  closeVideo(): void {
    this.activeVideoUrl = null;
    this.activeVideoTitle = '';
  }
}