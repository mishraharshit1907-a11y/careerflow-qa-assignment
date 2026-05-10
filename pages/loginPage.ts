import { Page, expect } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  private readonly baseURL = 'https://www.careerflow.ai/';

  // Locators
  private readonly signUpButton = () => this.page.locator('//*[contains(@class,"text-center")]//*[text()="Sign up FOR FREE"]');
  private readonly logInButton = () => this.page.locator('//*[contains(@class,"nav-buttons-container")]//*[text()="Log In"]');
  private readonly jobSeekerPortalHeading = () => this.page.getByRole('heading', { name: 'Job Seeker Portal' });
  private readonly emailInput = () => this.page.getByRole('textbox', { name: 'example@email.com' });
  private readonly passwordInput = () => this.page.getByRole('textbox', { name: 'Password' });
  private readonly loginButton = () => this.page.getByRole('button', { name: 'Login' });


  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to the application's home page
   */
  async navigateToHomePage(): Promise<void> {
    await this.page.goto(this.baseURL);
  }

  /**
   * Wait for the sign-up button to be visible
   */
  async waitForSignUpButton(): Promise<void> {
    await this.signUpButton().waitFor({ timeout: 5000 });
  }

  /**
   * Verify that the Login button is visible in the navigation
   */
  async isLoginButtonVisible(): Promise<boolean> {
    return await this.logInButton().isVisible();
  }

  /**
   * Click on the Login button to open the login modal/page
   */
  async clickLoginButton(): Promise<void> {
    await this.logInButton().click();
  }

  /**
   * Verify that the Job Seeker Portal heading is visible
   */
  async isJobSeekerPortalVisible(): Promise<void> {
    await expect(this.jobSeekerPortalHeading()).toBeVisible();
  }

  /**
   * Fill in the email field
   */
  async fillEmail(email: string): Promise<void> {
    await this.emailInput().click();
    await this.emailInput().fill(email);
  }

  /**
   * Fill in the password field
   */
  async fillPassword(password: string): Promise<void> {
    await this.passwordInput().click();
    await this.passwordInput().fill(password);
  }

  /**
   * Click the login button to submit the form
   */
  async submitLogin(): Promise<void> {
    await this.loginButton().click();
  }

  /**
   * Complete the entire login flow in one method
   */
  async login(email: string, password: string): Promise<void> {
    await this.navigateToHomePage();
    await this.waitForSignUpButton();
    await this.isLoginButtonVisible();
    await this.clickLoginButton();
    await this.isJobSeekerPortalVisible();
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.submitLogin();
  }
}

