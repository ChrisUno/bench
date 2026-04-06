import { test, expect } from '@playwright/test';
import { YouTubeMainPage } from './pages/youtubeMainPage';

test.describe('YouTube Main Page', () => {

  test('should load YouTube homepage', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await expect(youtubeMainPage.logo).toBeVisible();
    await expect(youtubeMainPage.searchBox).toBeVisible();
  });

  test('should search for videos', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await youtubeMainPage.search('Playwright testing');

    await expect(page).toHaveURL(/search_query=Playwright/);
  });

  test('should display video thumbnails after search', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await youtubeMainPage.search('Playwright');

    // Videos appear on search results page
    const videoLinks = page.locator('a#video-title');
    await expect(videoLinks.first()).toBeVisible();
    const videoCount = await videoLinks.count();

    expect(videoCount).toBeGreaterThan(0);
  });

  test('should navigate to Shorts', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await youtubeMainPage.navigateToShorts();

    await expect(page).toHaveURL(/shorts/);
  });
  test('should navigate to Subscriptions', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await youtubeMainPage.navigateToSubscriptions();

    await expect(page).toHaveURL(/subscriptions/);
  });
  test('should navigate to Library', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await youtubeMainPage.navigateToLibrary();

    await expect(page).toHaveURL(/library/);
  });
  test('should navigate to History', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await youtubeMainPage.navigateToHistory();

    await expect(page).toHaveURL(/history/);
  });
  test('should navigate to Settings', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await youtubeMainPage.navigateToSettings();

    await expect(page).toHaveURL(/settings/);
  });
});
