import { expect, test } from '@playwright/test';
import CampaignPage from '../pages/CampaignPage.js';
import { login } from '../utils/auth.js';
import { readCsvData } from '../utils/testData.js';

const [loginData] = readCsvData('login-data.csv');
const campaignsToDelete = readCsvData('campaigns-to-delete.csv');

for (const { campaignName } of campaignsToDelete) {
  test(`Search and delete campaign: ${campaignName}`, async ({ page }) => {
    expect(campaignName, 'Add campaignName to campaigns-to-delete.csv').toBeTruthy();

    await login(page, loginData);
    await expect(page).toHaveURL(/\/businesses/);

    const campaignPage = new CampaignPage(page);
    await campaignPage.openCampaigns();

    const campaign = campaignPage.campaignByName(campaignName);
    await expect(campaign).toBeVisible();
    await campaignPage.deleteCampaign(campaignName);
    await expect(campaign).toHaveCount(0);
  });
}
