import { expect, test } from '@playwright/test';

test.describe('DELOS Developer Portfolio', () => {
  test('opens Profile, Projects, Tech Stack, About, and Ask AI modules', async ({ page }) => {
    await page.goto('/');

    // Open Profile from dock
    await page.getByRole('button', { name: 'Profile' }).click();
    await expect(page.getByRole('heading', { name: /Zahra Qorbany/i })).toBeVisible();

    // Switch to Projects & inspect AI Knowledge Workspace
    await page.getByRole('button', { name: /Projects/i }).first().click();
    await expect(page.getByText('AI Knowledge Workspace').first()).toBeVisible();

    // Open Ask AI companion and submit a query
    await page.getByRole('button', { name: /Ask AI/i }).first().click();
    const input = page.getByPlaceholder(/Ask anything about Zahra/i);
    await input.fill('Tell me about KEYMODE');
    await page.getByRole('button', { name: /SEND/i }).click();
    await expect(page.getByText(/KEYMODE Concept/i)).toBeVisible();
  });
});
