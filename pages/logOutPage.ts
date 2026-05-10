import { Page, expect } from '@playwright/test';

export class LogoutPage {
  private readonly page: Page;

  // Locators
  private readonly userProfileButton = () => this.page.getByRole('button', { name: 'Harsh Mishra' });
  private readonly logoutOption = () => this.page.getByText('Logout');
  private readonly jobSeekerPortalHeading = () => this.page.getByRole('heading', { name: 'Job Seeker Portal' });

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Verify that the user profile button is visible
   */
  async isUserProfileButtonVisible(): Promise<void> {
    await expect(this.userProfileButton()).toBeVisible();
  }

  /**
   * Click on the user profile button to open the dropdown menu
   */
  async clickUserProfileButton(): Promise<void> {
    await this.userProfileButton().click();
  }

  /**
   * Click on the Logout option from the dropdown menu
   */
  async clickLogoutOption(): Promise<void> {
    await this.logoutOption().click();
  }

  /**
   * Verify that the Job Seeker Portal heading is visible after logout
   */
  async isJobSeekerPortalVisible(): Promise<void> {
    await expect(this.jobSeekerPortalHeading()).toBeVisible();
  }

  /**
   * Complete the logout flow in one method
   */
  async logout(): Promise<void> {
    await this.isUserProfileButtonVisible();
    await this.clickUserProfileButton();
    await this.clickLogoutOption();
    await this.isJobSeekerPortalVisible();
  }
}






