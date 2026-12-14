import { expect } from '@playwright/test';

class CampaignPage {
  constructor(page) {
    this.page = page;
    this.campaignsButton = page.getByRole('button', {
      name: 'Campaigns',
      exact: true
    });
    this.campaignIdeaInput = page.getByPlaceholder(/Describe your campaign idea/i);
    this.buildProfileButton = page.getByText('Build Profile', { exact: true });
    this.profileReviewDialog = page.getByRole('dialog', {
      name: 'Review Campaign Profile'
    });
    this.createProfileButton = this.profileReviewDialog.getByRole('button', {
      name: 'Create Campaign Profile',
      exact: true
    });
    this.generatedProfileFields = ['Name', 'Objective', 'Target Audience'].map(
      (label, index) => ({
        label,
        input: this.profileReviewDialog
          .locator('textarea.cpd-field-area--compact')
          .nth(index)
      })
    );
  }

  async openCampaigns() {
    await this.campaignsButton.click();
  }

  async buildCampaignProfile(idea) {
    await this.campaignIdeaInput.fill(idea);
    await this.buildProfileButton.click();
    await this.createProfileButton.waitFor({
      state: 'visible',
      timeout: 0
    });
  }

  async verifyGeneratedProfileFieldsAreFilled() {
    for (const { label, input } of this.generatedProfileFields) {
      await expect(input, `${label} should contain a value`).toHaveValue(/\S/);
    }
  }

  async fillEmptyGeneratedProfileFields() {
    for (const { input } of this.generatedProfileFields) {
      if (!(await input.inputValue()).trim()) {
        await input.fill(`Random-${Math.random().toString(36).slice(2, 10)}`);
      }
    }
  }

  async createCampaignProfile() {
    await this.createProfileButton.click();
  }

  campaignByName(name) {
    return this.page.getByText(name, { exact: false }).first();
  }

  async deleteCampaign(name) {
    const campaign = this.campaignByName(name);
    const campaignCard = campaign.locator(
      'xpath=ancestor::*[.//button[normalize-space()="Delete"]][1]'
    );

    this.page.once('dialog', async dialog => {
      await dialog.accept();
    });

    await campaignCard.getByRole('button', {
      name: 'Delete',
      exact: true
    }).click();

    await this.page.getByRole('dialog').getByRole('button', {
      name: 'Delete Campaign',
      exact: true
    }).click();
  }
}

export default CampaignPage;
