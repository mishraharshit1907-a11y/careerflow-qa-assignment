import { Page, expect } from '@playwright/test';

export class OnboardingPage {
  private readonly page: Page;

  // Locators
  private readonly startOnboardingButton = () => this.page.getByRole('button', { name: 'Start Onboarding (< 2 mins)' });
  private readonly basicInfoHeading = () => this.page.getByRole('heading', { name: 'Let\'s add your Basic' });
  private readonly countryCombobox = () => this.page.locator('#country_combobox');
  private readonly indiaOption = () => this.page.getByText('India', { exact: true });
  private readonly nextButton = () => this.page.getByRole('button', { name: 'Next' });
  private readonly careerPhaseHeading = () => this.page.getByRole('heading', { name: 'Where are you in your job' });
  private readonly passiveJobSeekerRadio = () => this.page.getByRole('radio', { name: 'Career Phase Passive Job' });
  private readonly challengesHeading = () => this.page.getByRole('heading', { name: 'What challenges are you' });
  private readonly applicationTrackingCheckbox = () => this.page.getByLabel('Application Tracking &');
  private readonly fillingApplicationsCheckbox = () => this.page.getByLabel('Filling out job applications');
  private readonly resumeWritingCheckbox = () => this.page.getByLabel('Writing/Tailoring my Resume');
  private readonly negotiationCheckbox = () => this.page.locator('div').filter({ hasText: /^Negotiation$/ });
  private readonly howDidYouHearHeading = () => this.page.getByRole('heading', { name: 'How did you hear about us?' });
  private readonly linkedinRadio = () => this.page.getByRole('radio', { name: 'LinkedIn' });
  private readonly createResumesHeading = () => this.page.getByRole('heading', { name: 'Create optimized resumes that' });
  private readonly optimizeLinkedInHeading = () => this.page.getByRole('heading', { name: 'Optimize your LinkedIn' });
  private readonly trackJobsHeading = () => this.page.getByRole('heading', { name: 'Track and manage your job' });
  private readonly browserExtensionHeading = () => this.page.getByRole('heading', { name: 'Browser extension integrated' });
  private readonly continueButton = () => this.page.getByRole('button', { name: 'Continue' });
  private readonly selectPlanText = () => this.page.getByText('Select a plan');
  private readonly startFreePlanButton = () => this.page.getByRole('button', { name: 'Start Free Plan' });
  private readonly welcomeMessage = () => this.page.getByText('👋 WelcomeLet\'s dive into the');
  private readonly closeButton = () => this.page.getByRole('button', { name: 'Close' });

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Verify that the Start Onboarding button is visible
   */
  async isStartOnboardingButtonVisible(): Promise<void> {
    await expect(this.startOnboardingButton()).toBeVisible();
  }

  /**
   * Click the Start Onboarding button
   */
  async clickStartOnboarding(): Promise<void> {
    await this.startOnboardingButton().click();
  }

  /**
   * Verify that the Basic Info heading is visible
   */
  async isBasicInfoHeadingVisible(): Promise<void> {
    await expect(this.basicInfoHeading()).toBeVisible();
  }

  /**
   * Select India as the country
   */
  async selectCountryIndia(): Promise<void> {
    await this.countryCombobox().click();
    await this.countryCombobox().fill('India');
    await this.indiaOption().click();
  }

  /**
   * Click the Next button
   */
  async clickNext(): Promise<void> {
    await this.nextButton().click();
  }

  /**
   * Verify that the Career Phase heading is visible
   */
  async isCareerPhaseHeadingVisible(): Promise<void> {
    await expect(this.careerPhaseHeading()).toBeVisible();
  }

  /**
   * Select Passive Job Seeker as career phase
   */
  async selectPassiveJobSeeker(): Promise<void> {
    await this.passiveJobSeekerRadio().click();
  }

  /**
   * Verify that the Next button is visible after selecting career phase
   */
  async isNextButtonVisible(): Promise<void> {
    await expect(this.nextButton()).toBeVisible();
  }

  /**
   * Verify that the Challenges heading is visible
   */
  async isChallengesHeadingVisible(): Promise<void> {
    await expect(this.challengesHeading()).toBeVisible();
  }

  /**
   * Select all the challenge checkboxes
   */
  async selectChallenges(): Promise<void> {
    await this.applicationTrackingCheckbox().check();
    await this.fillingApplicationsCheckbox().check();
    await this.resumeWritingCheckbox().check();
    await this.negotiationCheckbox().click();
  }

  /**
   * Verify that the How Did You Hear heading is visible
   */
  async isHowDidYouHearHeadingVisible(): Promise<void> {
    await expect(this.howDidYouHearHeading()).toBeVisible();
  }

  /**
   * Select LinkedIn as how they heard about the service
   */
  async selectLinkedIn(): Promise<void> {
    await this.linkedinRadio().check();
  }

  /**
   * Verify that the Create Resumes heading is visible
   */
  async isCreateResumesHeadingVisible(): Promise<void> {
    await expect(this.createResumesHeading()).toBeVisible();
  }

  /**
   * Verify that the Optimize LinkedIn heading is visible
   */
  async isOptimizeLinkedInHeadingVisible(): Promise<void> {
    await expect(this.optimizeLinkedInHeading()).toBeVisible();
  }

  /**
   * Verify that the Track Jobs heading is visible
   */
  async isTrackJobsHeadingVisible(): Promise<void> {
    await expect(this.trackJobsHeading()).toBeVisible();
  }

  /**
   * Verify that the Browser Extension heading is visible
   */
  async isBrowserExtensionHeadingVisible(): Promise<void> {
    await expect(this.browserExtensionHeading()).toBeVisible();
  }

  /**
   * Click the Continue button
   */
  async clickContinue(): Promise<void> {
    await this.continueButton().click();
  }

  /**
   * Verify that the Select Plan text is visible
   */
  async isSelectPlanVisible(): Promise<void> {
    await expect(this.selectPlanText()).toBeVisible();
  }

  /**
   * Click the Start Free Plan button
   */
  async clickStartFreePlan(): Promise<void> {
    await this.startFreePlanButton().click();
  }

  /**
   * Verify that the Welcome message is visible
   */
  async isWelcomeMessageVisible(): Promise<void> {
    await expect(this.welcomeMessage()).toBeVisible();
  }

  /**
   * Click the Close button
   */
  async clickClose(): Promise<void> {
    await this.closeButton().click();
  }

  /**
   * Complete the entire onboarding flow in one method
   */
  async completeOnboarding(): Promise<void> {
    // Step 1: Start onboarding
    await this.isStartOnboardingButtonVisible();
    await this.clickStartOnboarding();

    // Step 2: Basic info
    await this.isBasicInfoHeadingVisible();
    await this.selectCountryIndia();
    await this.clickNext();

    // Step 3: Career phase
    await this.isCareerPhaseHeadingVisible();
    await this.selectPassiveJobSeeker();
    await this.isNextButtonVisible();
    await this.clickNext();

    // Step 4: Challenges
    await this.isChallengesHeadingVisible();
    await this.selectChallenges();
    await this.clickNext();

    // Step 5: How did you hear
    await this.isHowDidYouHearHeadingVisible();
    await this.selectLinkedIn();
    await this.clickNext();

    // Step 6-9: Feature walkthrough
    await this.isCreateResumesHeadingVisible();
    await this.clickNext();

    await this.isOptimizeLinkedInHeadingVisible();
    await this.clickNext();

    await this.isTrackJobsHeadingVisible();
    await this.clickNext();

    await this.isBrowserExtensionHeadingVisible();
    await this.clickContinue();

    // Step 10: Plan selection
    await this.isSelectPlanVisible();
    await this.clickStartFreePlan();

    // Step 11: Welcome and close
    await this.isWelcomeMessageVisible();
    await this.clickClose();
  }
}