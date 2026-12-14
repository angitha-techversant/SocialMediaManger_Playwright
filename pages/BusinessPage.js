import { expect } from '@playwright/test';

class BusinessPage {
  constructor(page) {
    this.page = page;
    this.businessSwitcher = page.locator('span.business-switcher-name');
    this.addBusinessOption = page.getByText('Add Business', { exact: true });
    this.websiteUrlInput = page.locator('#field-website-url');
    this.analyzeWebsiteButton = page.getByRole('button', {
      name: 'Analyze Website',
      exact: true
    });
    this.analysisSuccessMessage = page.getByText('Website analyzed', {
      exact: true
    });
    this.profileFields = [
      'Business Name *',
      'Industry *',
      'Business Description *',
      'Products / Services *',
      'Brand Voice *',
      'Target Audience *'
    ].map(label => ({
      label,
      input: page.getByText(label, { exact: true })
        .locator('xpath=..')
        .getByRole('textbox')
    }));
    this.createBusinessButton = page.getByRole('button', {
      name: 'Create Business',
      exact: true
    });
  }

  async openAddBusinessForm() {
    await this.businessSwitcher.click();
    await this.addBusinessOption.click();
  }

  async analyzeWebsite(url) {
    await this.websiteUrlInput.fill(url);
    await this.analyzeWebsiteButton.click();
    await this.analysisSuccessMessage.waitFor({
      state: 'visible',
      timeout: 0
    });
  }

  async fillEmptyProfileFields() {
    for (const { label, input: field } of this.profileFields) {
      if (!(await field.inputValue()).trim()) {
        await field.fill(`Random-${Math.random().toString(36).slice(2, 10)}`);
      }
      await expect(field, `${label} should contain a value`).toHaveValue(/\S/);
    }
  }

  async createBusiness() {
    await this.createBusinessButton.click();
  }
}

export default BusinessPage;
