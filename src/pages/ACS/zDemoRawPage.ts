import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.getByRole('button', { name: 'OK', exact: true }).click();
  await page.getByRole('link', { name: 'e-AWB' }).click();
  await page.getByRole('link', { name: 'e-AWB' }).click();
  await page.getByRole('heading', { name: 'AWB List' }).click();
  await page.getByRole('link', { name: 'Create AWB' }).click();
  await page.locator('#ctl00_hldPage_ddlCustodianName').selectOption('11875');
  await page.goto('https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/AWBCreateQuickASI.aspx?mode=create&prefix=&mawbno=');
  await page.locator('#ctl00_hldPage_txtDestAirport').click();
  await page.locator('#ctl00_hldPage_txtDestAirport').fill('del');
  await page.locator('#ctl00_hldPage_txtMasterNoOfPkg').click();
  await page.locator('#ctl00_hldPage_txtMasterNoOfPkg').fill('10');
  await page.locator('#ctl00_hldPage_txtMasterGrossWeight').click();
  await page.locator('#ctl00_hldPage_txtMasterGrossWeight').fill('60');
  await page.locator('#ctl00_hldPage_txtflightno1').click();
  await page.locator('#ctl00_hldPage_txtflightno1').fill('1111');
  await page.locator('#ctl00_hldPage_txtCarrier1').click();
  await page.locator('#ctl00_hldPage_txtCarrier1').fill('6e');
  await page.locator('#ctl00_hldPage_ddlCargoTypeDOM').selectOption('16767');
  await page.goto('https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/AWBCreateQuickASI.aspx?mode=create&prefix=&mawbno=');
  await page.locator('#ctl00_hldPage_ddlCommodityTypeDOM').selectOption('16767');
  await page.goto('https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/AWBCreateQuickASI.aspx?mode=create&prefix=&mawbno=');
  await page.locator('#ctl00_hldPage_txtConsigneeDOM').click();
  await page.locator('#ctl00_hldPage_txtConsigneeDOM').fill('kale ');
  await page.locator('#ctl00_hldPage_txtConsigneeDOM').press('ArrowDown');
  await page.locator('#ctl00_hldPage_txtConsigneeDOM').press('Enter');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Ok' }).click();
});

// ASP to Geneartae Token Without AWB
test('test', async ({ page }) => {
  await page.locator('#ctl00_hldPage_grdMAWB_ctl02_lnkASI').click();
  await page.getByRole('button', { name: 'Proceed' }).click();
  await page.getByRole('button', { name: 'Yes', exact: true }).click();
  await page.getByRole('button', { name: 'Ok', exact: true }).click();
  await page.goto('https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/FFMAWBNewDomestic.aspx?keepIndex=1');
  await page.locator('#ctl00_hldPage_grdMAWB_ctl02_imgDocket').click();
  await page.locator('#IframEdocket1').contentFrame().locator('#ctl00_hldPage_ddlistDocTemplates').selectOption('172');
  await page.locator('#IframEdocket1').contentFrame().locator('#ctl00_hldPage_fuctlUploadDocs').setInputFiles('pf claim.pdf');
  await page.locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Upload' }).click();
  await page.locator('#IframEdocket1').contentFrame().locator('#ctl00_hldPage_rptCSDUploadedDocument_ctl01_chkRecord').check();
  await page.locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Submit' }).click();
  await page.locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Ok' }).click();
  await page.getByRole('button', { name: 'Pending', description: 'Pending', exact: true }).click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('Sd43rr2111');
  await page.locator('#txtDriverLicNo').click();
  await page.locator('#txtDriverLicNo').fill('638768874');
  await page.locator('#txtDriverName').click();
  await page.locator('#txtDriverName').fill('Faiz');
  await page.locator('#txtDriverMobNo').click();
  await page.locator('#txtDriverMobNo').fill('8465874638');
  await page.locator('#txtAgentMobNo').click();
  await page.locator('#txtAgentMobNo').fill('6548838387');
  await page.locator('#txtRemarks').click();
  await page.locator('#txtRemarks').fill('testgto');
  await page.getByRole('button', { name: 'Generate Token' }).click();
  await page.getByRole('button', { name: 'Ok', exact: true }).click();
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
await page.locator('#ctl00_hldPage_txtAWBNo').click();
  await page.locator('#ctl00_hldPage_txtAWBNo').fill('56276387');
  await page.locator('#ctl00_hldPage_txtAWBPrefix').click();

});