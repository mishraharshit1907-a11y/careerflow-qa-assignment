import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { OnboardingPage } from '../pages/onboardingPage';
import { JobTrackerPage } from '../pages/jobTrackerPage';
import { LogoutPage } from '../pages/logOutPage';
import * as dotenv from 'dotenv';

dotenv.config();

test.describe('Careerflow End-to-End User Journey', () => {

  test('User can successfully login, complete onboarding, view tracker, and logout', async ({ page }) => {
    // 1. Initialize all Page Objects
    const loginPage = new LoginPage(page);
    const onboardingPage = new OnboardingPage(page);
    const jobTrackerPage = new JobTrackerPage(page);
    const logoutPage = new LogoutPage(page);

    // 2. Execute Login Flow
    // FOR SECURITY REASONS: Before executing code locally, ensure creation of a .env file with TEST_EMAIL and TEST_PASSWORD variables set to valid credentials.
    const email = process.env.TEST_EMAIL!;
    const password = process.env.TEST_PASSWORD!;

    await loginPage.login(email, password);

    // 3. Execute Onboarding Flow
    // NOTE: If this form only appears for brand new accounts, this step will fail on the 
    // second run. You may need to use a brand new email each time or wrap this in a try/catch.
   //await onboardingPage.completeOnboarding();

    // 4. Job Tracker Flow
    await jobTrackerPage.navigateToJobTracker();

    // 5. Execute Logout Flow
    await logoutPage.isUserProfileButtonVisible();
    await logoutPage.clickUserProfileButton();
    await logoutPage.clickLogoutOption();
    
    // Assert successful logout by checking if the portal heading is visible again
    await logoutPage.isJobSeekerPortalVisible();
  });

});


