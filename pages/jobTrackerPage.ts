import { Page, expect } from '@playwright/test';

export class JobTrackerPage {
  private readonly page: Page;

  // Locators
  private readonly navigationMenu = () => this.page.getByText('HomeResume BuilderJob');
  private readonly jobTrackerMenuItem = () => this.page.locator('//*[@role="menu"]//*[text()="Job Tracker"]');
  private readonly welcomeHeading = () => this.page.getByRole('heading', { name: 'Welcome to your personal Job' });
  private readonly skipButton = () => this.page.locator('[data-test-id="button-skip"]');
  private readonly jobSearchTitle = () => this.page.locator('#main').getByText('My 2026 Job Search');
  private readonly homeMenuItem = () => this.page.locator('//*[@role="menu"]//*[text()="Home"]');

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Verify that the navigation menu is visible
   */
  async isNavigationMenuVisible(): Promise<void> {
    await expect(this.navigationMenu()).toBeVisible();
  }

  /**
   * Verify that the Job Tracker menu item is visible
   */
  async isJobTrackerMenuItemVisible(): Promise<void> {
    await expect(this.jobTrackerMenuItem()).toBeVisible();
  }

  /**
   * Click on the Job Tracker menu item
   */
  async clickJobTrackerMenuItem(): Promise<void> {
    await this.jobTrackerMenuItem().click();
  }

  /**
   * Verify that the Job Tracker welcome heading is visible
   */
  async isWelcomeHeadingVisible(): Promise<void> {
    await expect(this.welcomeHeading()).toBeVisible();
  }

  /**
   * Click the Skip button in the Job Tracker welcome
   */
  async clickSkipButton(): Promise<void> {
    await this.skipButton().click();
  }

  /**
   * Verify that the Job Search title is visible
   */
  async isJobSearchTitleVisible(): Promise<void> {
    await expect(this.jobSearchTitle()).toBeVisible();
  }

  /**
   * Verify that the Home menu item is visible
   */
  async isHomeMenuItemVisible(): Promise<void> {
    await expect(this.homeMenuItem()).toBeVisible();
  }

  /**
   * Click on the Home menu item to navigate back
   */
  async clickHomeMenuItem(): Promise<void> {
    await this.homeMenuItem().click();
  }

  /**
   * Complete the Job Tracker flow in one method
   */
  async navigateToJobTracker(): Promise<void> {
    // Verify initial dashboard elements
    await this.isNavigationMenuVisible();
    await this.isJobTrackerMenuItemVisible();

    // Navigate to Job Tracker
    await this.clickJobTrackerMenuItem();

    // Complete Job Tracker onboarding
    await this.isWelcomeHeadingVisible();
    await this.clickSkipButton();

    // Verify Job Tracker page
    await this.isJobSearchTitleVisible();
    await this.isHomeMenuItemVisible();

    // Navigate back to Home
    await this.clickHomeMenuItem();
  }
}



