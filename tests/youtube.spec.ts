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

  test('should display video thumbnails', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await youtubeMainPage.waitForVideosToLoad();
    const videoCount = await youtubeMainPage.getVideoCount();

    expect(videoCount).toBeGreaterThan(0);
  });

  test('should navigate to Shorts', async ({ page }) => {
    const youtubeMainPage = new YouTubeMainPage(page);
    await youtubeMainPage.goto();

    await youtubeMainPage.navigateToShorts();

    await expect(page).toHaveURL(/shorts/);
  });
});
