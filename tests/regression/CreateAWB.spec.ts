import { test, expect } from '../../src/fixtures/pages.fixture';

import { config } from '../../src/config/config';
import { testDataReader } from '../../src/utils/testDataReader';
import { RandomDataGenerator } from '../../src/utils/RandomDataGenerator';
import { chromium } from '@playwright/test';
import {VCTAcceptancePage} from '../../src/pages/Galaxy/VCTAcceptancePage'
import { allure } from 'allure-playwright';



// ACS authentication will be loaded automatically
test.use({
  storageState: 'playwright/.auth/acs-auth.json',
});


test(
  'BIAL Create AWB and Accept VCT Business Flow',
  async ({
    page,
    createAWB,
    awbListPage,
    galaxyLoginPage, 
    
  }) => {

    test.setTimeout(3 * 60 * 1000);


    // ==============================
    // Step 1: ACS Application
    // ==============================

   // await page.goto(config.acsURL);
   await allure.step(
    'Login into ACS application',
    async () => {

    const awbData = testDataReader.getAWBData();

    const vehicleDetails =
      testDataReader.getVehicleAndDriverDetails();


    const awbNo =
      RandomDataGenerator.randomAWBNo();


    console.log(`Generated AWB Number: ${awbNo}`);


    // Create AWB
    await createAWB.createAWB(
      awbData,
      awbNo
    );


    // Complete AWB Process
    await awbListPage.completeAWBProcess(
      vehicleDetails
    );


    // Get token generated from ACS
    const vehicleToken =
      await awbListPage.getVehicleToken();


    console.log(`Vehicle Token: ${vehicleToken}`);



    // ==============================
    // Step 2: Galaxy Application
    // ==============================


    // await galaxyPage.goto(
    //   config.galaxyURL
    // );

const browser = await chromium.launch();

const galaxyContext = await browser.newContext({
    storageState: 'playwright/.auth/galaxy-auth.json',
});

const galaxyPage = await galaxyContext.newPage();
    


    // Galaxy session is already available
    // from galaxy-auth.json

    const vctAcceptancePage = new VCTAcceptancePage(galaxyPage);

    await vctAcceptancePage.acceptVCT(
      awbData,
      vehicleToken
    );


    console.log(
      'AWB created and VCT accepted successfully'
    );
  });
  }
);