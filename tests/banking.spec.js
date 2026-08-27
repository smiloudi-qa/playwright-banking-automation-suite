import { test, expect } from '@playwright/test';

test.describe('Banking Domain - Suite de Tests Métier', () => {

  test.beforeEach(async ({ page }) => {
    // 1. Accès au login
    await page.goto('/login.html');
    await page.locator('#user_login').fill('username');
    await page.locator('#user_password').fill('password');
    await page.locator('input[name="submit"]').click();

    // 2. Gestion de l'erreur SSL de redirection avec gestion d'exception
    await page.goto('/bank/account-summary.html').catch(() => {});
    
    // Attente du rendu réel de la session active
    await expect(page.locator('.nav-tabs')).toBeVisible({ timeout: 10000 });
  });

  // 1. Validation des comptes et soldes
  test('Banking - Vérifier la présence et les soldes des comptes courants et d épargne', async ({ page }) => {
    await expect(page.locator('#account_summary_tab')).toBeVisible();
    await expect(page.getByText('Cash Accounts')).toBeVisible();
    await expect(page.getByText('Credit Accounts')).toBeVisible();
    await expect(page.locator('table').first()).toBeVisible();
  });

  // 2. Virement bancaire
  test('Banking - Effectuer un virement de 500$ du compte Checking vers le compte Savings', async ({ page }) => {
    await page.locator('#transfer_funds_tab').click();

    await page.locator('#tf_fromAccountId').selectOption({ index: 1 });
    await page.locator('#tf_toAccountId').selectOption({ index: 2 });
    await page.locator('#tf_amount').fill('500');
    await page.locator('#tf_description').fill('Transfert de test');
    await page.locator('#btn_submit').click();

    // Confirmation
    await page.locator('#btn_submit').click();

    // Validation
    const alertMessage = page.locator('.alert-success');
    await expect(alertMessage).toBeVisible();
    await expect(alertMessage).toContainText('You successfully submitted your transaction.');
  });

  // 3. Paiement de facture
  test('Banking - Programmer un paiement de facture vers un créancier (Sprint)', async ({ page }) => {
    await page.locator('#pay_bills_tab').click();

    await page.locator('#sp_payee').selectOption('sprint');
    await page.locator('#sp_account').selectOption({ index: 1 });
    await page.locator('#sp_amount').fill('150');
    await page.locator('#sp_date').fill('2026-09-01');
    await page.keyboard.press('Escape');
    await page.locator('#sp_description').fill('Paiement mensuel mobile');

    await page.locator('#pay_saved_payees').click();

    const alertContent = page.locator('#alert_content');
    await expect(alertContent).toBeVisible();
    await expect(alertContent).toContainText('The payment was successfully submitted.');
  });

});