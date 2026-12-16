import { Component, ViewEncapsulation, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { App } from '../../app';

type Pillar = {
  icon: string;
  title: string;
  lines: string[];
};

@Component({
  selector: 'app-join-the-family-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './join-the-family.page.html',
  encapsulation: ViewEncapsulation.None,
})
export class JoinTheFamilyPageComponent implements OnInit {
  readonly pageTitle = 'Join The Homegrown & Homemade Family';

  readonly intro: string[] = [
    `You become a member when you decide to live the Homegrown & Homemade way of life.`,
    `There is no registration process.`, 
    `There are no fees or dues.`,
    `There is no initiation ritual or membership list.`,
    `Only you in your heart can know if you truly are a member. Membership is a decision of the heart, not the mouth, so in this honorable society there are no oaths.`,
    `Right now you may only wish to scratch the surface - curious about the mystery of Homegrown and Homemade, but hesitant to jump down the rabbit hole.`,
    `That is totally fine, as timing is everything and everything happens at its own pace, this is the rhythym of the Tao. Some will walk away and others will walk around. A select few will jump down the rabbit hole. Who each of these people are is not my choice and their decision is not my choice to make.`,
    `This is not about supporting me. It is about supporting each other. Therefore, Homegrown & Homemade is not a greedy business, it is an honorable society.`,
  ];

  readonly pillars: Pillar[] = [
    {
      icon: '🌱',
      title: 'Living in Harmony With Nature',
      lines: [
        'Growing food, raising animals.',
        'Seeking self-sufficiency.',
        'Mastering the forces of nature.',
      ],
    },
    {
      icon: '🤝',
      title: 'Living in Harmony With Each Other',
      lines: [
        'Community over competition.',
        'Sharing knowledge.',
        'Gift giving and reciprocation.',
      ],
    },
    {
      icon: '🧠',
      title: 'Living in Harmony With Our Selves',
      lines: [
        'Listening inward.',
        'Living with integrity.',
        'Staying true to who we are.',
      ],
    },
  ];

  readonly communitySufficiency: string[] = [
    `We will still work jobs. We will still buy groceries. We will still trade, use money, and participate in the existing world.`,
    `I do not hate technology - right now, Homegrown & Homemade mostly exists as a digital presence in cyberspace. Technology is not inherently bad or evil.`,
    `This is not about abandoning society or pretending modern life doesn’t exist. It’s about slowly reducing total dependence on systems that do not care about us and seek to exploit us.`,
    `It is a rejection of endless consumerism and blind materialism. It is a way of life where we produce what we can and help each other out. Consumerism becomes balanced by Producerism. Materialism gets put on the back burner so that family values, spirituality, and love can get put on the front burner.`,
    `Most people cannot become fully self-sufficient, and that has never really been the goal. A single household doing everything alone is fragile. A community where people each produce something is strong.`,
    `Maybe one person keeps chickens. Another grows vegetables. Another bakes bread. Another repairs tools.`,
    `Over time, reliance shifts. Not all at once, and not perfectly, but steadily.`,
    `Jobs can fund gardens. Stores can supply what we cannot yet produce. Money can help build the very independence that eventually reduces the need for it.`,
    `The goal is not to abolish the modern world overnight. The goal is to build a foundation beneath it — one that provides shared knowledge, more food security, and less social conflict.`,
    `Independence creates personal freedom. Shared independence creates social stability.`,
    `Homegrown & Homemade aims toward a society that is more de-centralized, more human, and more capable of sustaining itself — environmentally, socially, and practically over the long term.`,
  ];

  readonly bible: string[] = [
    `7 Dear friends, let us love one another, for love comes from God. Everyone who loves has been born of God and knows God.`,
    "8 Whoever does not love does not know God, because God is love.",
    "- First Letter of John 4:7 - 4:8"
  ];

  constructor(public app: App, private title: Title, private meta: Meta) {}

  ngOnInit() {
    const pageTitle = 'Join the Family';
    const description =
      'Homegrown & Homemade is not a business. It is an honorable society based on living in harmony with nature, living in harmony with each other, and living in harmony with our self.';
    const url = 'https://www.homegrownandhomemade.org/join-the-family';
    const image = 'https://www.homegrownandhomemade.org/assets/og/join-the-family.png';

    this.title.setTitle(`${pageTitle} | Homegrown & Homemade`);

    // Open Graph
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });

    // Twitter
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
  }

  trackByIndex(i: number) {
    return i;
  }
}
