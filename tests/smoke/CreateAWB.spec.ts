//import { test } from '@playwright/test';

import { test, expect } from '../../src/fixtures/pages.fixture';


import { ACSLoginPage } 
from '../../src/pages/ACS/ACSLoginPage';

import { ACSCreateAWBPage }
from '../../src/pages/ACS/ACSCreateAWBPage';

import { ACSAwbListPage } 
from '../../src/pages/ACS/ACSAwbListPage';


import { config } 
from '../../src/config/config';

import { TestData } 
from '../../src/utils/TestData';


import users 
from '../../src/data/users.json';

import { testDataReader } from '../../src/utils/testDataReader';
import { RandomDataGenerator } from '../../src/utils/RandomDataGenerator';
import { GalaxyLoginPage } from '../../src/pages/Galaxy/GalaxyLoginPage';
import { VCTAcceptancePage } from '../../src/pages/Galaxy/VCTAcceptancePage';

test.use({ storageState: 'playwright/.auth/acs-auth.json' });

test('BIAL Create AWB Test', async ({page, loginPage, createAWB,awbListPage, galaxyLoginPage, VCTAcceptancePage})=>{

test.setTimeout(3 * 60 * 1000);
//const loginPage =
//new LoginPage(page);



//await page.goto(config.acsURL);


//const admin = TestData.getUserByRole('Admin');

//await loginPage.login(admin.username,admin.password);

await page.goto("https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/FFMAWBNewDomestic.aspx#1000Export");

console.log(await page.url());

console.log(await page.title());
    

const awbData = testDataReader.getAWBData();
const vehicleDetails =  testDataReader.getVehicleAndDriverDetails();

 const awbNo = RandomDataGenerator.randomAWBNo();

 //   console.log("Generated AWB : " + awbNo);
await createAWB.createAWB(awbData, awbNo);

await awbListPage.completeAWBProcess( vehicleDetails);
const vehicleToken = await awbListPage.getVehicleToken();

       
await awbListPage.logout();
await loginPage.verifyLoginPageDisplayed();

await page.goto(config.galaxyURL);

const galaxyAdmin = TestData.getUserByRole('GalaxyAdmin');
await galaxyLoginPage.login(galaxyAdmin.username,galaxyAdmin.password);

    await VCTAcceptancePage.acceptVCT(awbData,vehicleToken);


});


