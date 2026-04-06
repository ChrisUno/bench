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
  readonly settingsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole('link', { name: 'YouTube Home' }).first();
    this.searchBox = page.getByPlaceholder('Search');
    this.searchButton = page.locator('button#search-icon-legacy').first();
    this.voiceSearchButton = page.locator('button#voice-search-button');
    this.createButton = page.locator('button[aria-label*="Create"]');
    this.notificationsButton = page.locator('button[aria-label*="Notifications"]');
    this.userAvatar = page.locator('button#avatar-btn');
    this.homeLink = page.getByRole('link', { name: 'Home' }).first();
    this.shortsLink = page.getByRole('link', { name: 'Shorts' }).first();
    this.subscriptionsLink = page.getByRole('link', { name: 'Subscriptions' }).first();
    this.libraryLink = page.getByRole('link', { name: 'Library' }).first();
    this.historyLink = page.getByRole('link', { name: 'History' }).first();
    this.videoThumbnails = page.locator('ytd-rich-item-renderer, ytd-video-renderer');
    this.filterChips = page.locator('yt-chip-cloud-chip-renderer');
  }

  async goto() {
    await this.page.goto('https://www.youtube.com');
    await this.handleConsentDialog();
  }

  async handleConsentDialog() {
    // Handle cookie consent dialog if it appears
    try {
      // Wait briefly for page to load
      await this.page.waitForTimeout(1000);

      // Find and click consent buttons within the dialog
      const acceptButton = this.page.locator('button:has-text("Accept all")');
      const rejectButton = this.page.locator('button:has-text("Reject all")');

      const acceptCount = await acceptButton.count();
      const rejectCount = await rejectButton.count();

      if (acceptCount > 0) {
        await acceptButton.first().click({ timeout: 2000 });
        await this.page.waitForTimeout(500);
      } else if (rejectCount > 0) {
        await rejectButton.first().click({ timeout: 2000 });
        await this.page.waitForTimeout(500);
      }
    } catch {
      // Dialog might not appear or already handled
    }
  }

  async search(query: string) {
    await this.searchBox.waitFor({ state: 'visible' });
    await this.searchBox.click();
    await this.searchBox.fill(query);
    await this.searchBox.press('Enter');
    await this.page.waitForURL(/search_query/);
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

  async navigateToSettings() {
    await this.settingsLink.click();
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
