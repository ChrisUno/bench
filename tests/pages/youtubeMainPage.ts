import { Page, Locator } from '@playwright/test';

export class YouTubeMainPage {
  readonly page: Page;
  readonly logo: Locator;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly voiceSearchButton: Locator;
  readonly createButton: Locator;
  readonly notificationsButton: Locator;
  readonly userAvatar: Locator;
  readonly homeLink: Locator;
  readonly shortsLink: Locator;
  readonly subscriptionsLink: Locator;
  readonly libraryLink: Locator;
  readonly historyLink: Locator;
  readonly videoThumbnails: Locator;
  readonly filterChips: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator('#logo');
    this.searchBox = page.locator('input#search');
    this.searchButton = page.locator('#search-icon-legacy');
    this.voiceSearchButton = page.locator('#voice-search-button');
    this.createButton = page.locator('button[aria-label*="Create"]');
    this.notificationsButton = page.locator('button[aria-label*="Notifications"]');
    this.userAvatar = page.locator('#avatar-btn');
    this.homeLink = page.locator('a[title="Home"]');
    this.shortsLink = page.locator('a[title="Shorts"]');
    this.subscriptionsLink = page.locator('a[title="Subscriptions"]');
    this.libraryLink = page.locator('a[title="Library"]');
    this.historyLink = page.locator('a[title="History"]');
    this.videoThumbnails = page.locator('ytd-video-renderer, ytd-rich-item-renderer');
    this.filterChips = page.locator('#chips ytd-chip-cloud-chip-renderer');
  }

  async goto() {
    await this.page.goto('https://www.youtube.com');
  }

  async search(query: string) {
    await this.searchBox.click();
    await this.searchBox.fill(query);
    await this.searchButton.click();
  }

  async clickLogo() {
    await this.logo.click();
  }

  async navigateToHome() {
    await this.homeLink.click();
  }

  async navigateToShorts() {
    await this.shortsLink.click();
  }

  async navigateToSubscriptions() {
    await this.subscriptionsLink.click();
  }

  async navigateToLibrary() {
    await this.libraryLink.click();
  }

  async navigateToHistory() {
    await this.historyLink.click();
  }

  async clickVideoByIndex(index: number) {
    await this.videoThumbnails.nth(index).click();
  }

  async clickVideoByTitle(title: string) {
    await this.page.locator(`a#video-title[title*="${title}"]`).first().click();
  }

  async selectFilterChip(chipText: string) {
    await this.filterChips.filter({ hasText: chipText }).click();
  }

  async waitForVideosToLoad() {
    await this.videoThumbnails.first().waitFor({ state: 'visible' });
  }

  async getVideoCount(): Promise<number> {
    return await this.videoThumbnails.count();
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.userAvatar.isVisible();
  }
}
