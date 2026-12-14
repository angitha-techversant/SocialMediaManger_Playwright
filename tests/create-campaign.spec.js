import { expect, test } from '@playwright/test';
import CampaignPage from '../pages/CampaignPage.js';
import { login } from '../utils/auth.js';
import { readCsvData } from '../utils/testData.js';

const [loginData] = readCsvData('login-data.csv');
const campaignData = readCsvData('campaign-data.csv');

for (const campaignDataRow of campaignData) {
  const { campaignIdea } = campaignDataRow;
  test(`Create campaign profile from: ${campaignIdea}`, async ({ page }) => {
    await login(page, loginData);
    await expect(page).toHaveURL(/\/businesses/);

    const campaignPage = new CampaignPage(page);
    await campaignPage.openCampaigns();
    await campaignPage.buildCampaignProfile(campaignIdea);   
   // await campaignPage.verifyGeneratedProfileFieldsAreFilled();
   // await campaignPage.fillEmptyGeneratedProfileFields();
    await campaignPage.createCampaignProfile();
  });
}
