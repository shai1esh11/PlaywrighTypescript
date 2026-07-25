import { test, expect } from '../../src/fixtures/pages.fixture';

import { config } from '../../src/config/config';
import { TestData } from '../../src/utils/TestData';
import { testDataReader } from '../../src/utils/testDataReader';
import { RandomDataGenerator } from '../../src/utils/RandomDataGenerator';
import { TestContext } from '../../src/utils/TestContext';
import { allure } from "allure-playwright";
import { AllureHelper } from '../../src/utils/AllureHelper';

test.use({
  storageState: 'playwright/.auth/acs-auth.json'
});


test('@e2e BIAL AWB End to End Flow', async ({
  page,
  createAWB,
  awbListPage,
  galaxyPage,
  galaxyLoginPage,
  VCTAcceptancePage
}) => {

  test.setTimeout(5 * 60 * 1000);


  // =====================================
  // ACS ADMIN - CREATE AWB
  // =====================================
await allure.epic("Cargo Management");
await allure.feature("AWB Processing");
await allure.story("Create Domestic AWB");
 
  await page.goto(config.acsHomeURL);

  console.log('ACS URL:', await page.url());

  await expect(page).not.toHaveURL(/Login/i);


  const awbData = testDataReader.getAWBData();

  const vehicleDetails =
    testDataReader.getVehicleAndDriverDetails();


  const awbNo =
    RandomDataGenerator.randomAWBNo();

    TestContext.setAWBNo(awbNo);


  console.log('Generated AWB:', awbNo);
await allure.parameter("AWB Number", awbNo);

 

   await allure.step(
  "Create AWB in ACS",
  async () => {
     await createAWB.createAWB(
    awbData,
    awbNo
  );
   await AllureHelper.attachScreenshot(
          page,
          'After AWB Creation'
      );
  });

 await allure.step(
  "Complete ASI and Generate Token",
  async () => {
     await awbListPage.completeAWBProcess(
    vehicleDetails
  );
   await AllureHelper.attachScreenshot(
          page,
          'Complete ASI and Generate Token'
      );
  });
 


  const vehicleToken =await awbListPage.getVehicleToken();
    TestContext.setVehicleToken(vehicleToken);
        await allure.parameter("Vehicle Token", vehicleToken);

  console.log(
    'Vehicle Token:',
    vehicleToken
  );



  // =====================================
  // GALAXY ADMIN - ACCEPT VCT
  // (NEW CONTEXT)
  // =====================================

await allure.step(
  "Galaxy Login",
  async () => {
  await galaxyPage.goto(
    config.galaxyURL
  );

    const galaxyAdmin =
    TestData.getUserByRole('GalaxyAdmin');


  await galaxyLoginPage.login(
    galaxyAdmin.username,
    galaxyAdmin.password
  );

   await AllureHelper.attachScreenshot(
          page,
          'GalaxyLogin'
      );
  

});





await allure.step(
  "VCT acceptance",
  async () => {

     await VCTAcceptancePage.acceptVCT(
    awbData,
    vehicleToken
  );
 await AllureHelper.attachScreenshot(
          page,
          'vctAcceptance'
      );
  });
 

  console.log(
    `AWB ${awbNo} accepted successfully in Galaxy`
  );



  // =====================================
  // RETURN TO ACS ADMIN
  // SAME CONTEXT
  // =====================================


  await page.bringToFront();

  await page.reload();


  console.log(
    'Back to ACS:',
    await page.url()
  );


  // Later add Track & Trace verification here
  // await awbListPage.verifyTrackAndTrace(awbNo);


});