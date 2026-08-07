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
import { allure } from 'allure-playwright';




// test('ACS Login Test @Regression', async ({page, loginPage, createAWB,awbListPage})=>{


// //const loginPage =
// //new LoginPage(page);
//  await allure.owner('Automation Team');

// await allure.epic('ACS-Galaxy Integration');

// await allure.feature('ACS Login');




// await page.goto(config.acsURL);


// const admin = TestData.getUserByRole('Admin');

// console.log("Admin User : " + admin.username);
// console.log("Admin Password : " + admin.password);

// await loginPage.login(
//       admin.username,
//     admin.password
// );

// //await createAWB.createAWB();

// //await awbListPage.completeAWBProcess();
// });




// test('Galaxy Login Test @Smoke', async ({page,galaxyLoginPage}) => {


//    // const loginPage =
//    // new LoginPage(page);
//   // await allure.step(
//   //     'Login into ACS application',
//   //     async () => {

//   await allure.owner('Automation Team');

// await allure.epic('ACS-Galaxy Integration');

// await allure.feature('Galaxy Login');



// //     await page.goto(config.acsURL);
// // const manager = TestData.getUserByRole('Admin');


// //     await loginPage.login(
// //         manager.username,
// //         manager.password
// //     );

//     await page.goto(config.galaxyURL);

// const galaxyAdmin = TestData.getUserByRole('GalaxyAdmin');
// await galaxyLoginPage.login(galaxyAdmin.username,galaxyAdmin.password);


//  // });

 
// });