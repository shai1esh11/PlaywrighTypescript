# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\AWBFlow.spec.ts >> @e2e BIAL AWB End to End Flow
- Location: tests\e2e\AWBFlow.spec.ts:16:5

# Error details

```
Error: expect(page).not.toHaveURL(expected) failed

Expected pattern: not /Login/i
Received string: "https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/Upliftlogin.aspx#1000Export"
Timeout: 5000ms

Call log:
  - Expect "not toHaveURL" with timeout 5000ms
    12 × unexpected value "https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/Upliftlogin.aspx#1000Export"

```

```yaml
- navigation:
  - link "Logo":
    - /url: UpliftLogin.aspx
    - img "Logo"
  - list:
    - listitem:
      - link "Home":
        - /url: UpliftLogin.aspx
    - listitem:
      - button "About Us"
    - listitem:
      - button "Facilities"
    - listitem:
      - button "Applicable Charges"
    - listitem:
      - button "Online Tracking"
    - listitem:
      - link "Trade Links":
        - /url: TradeLinksActs.aspx
    - listitem:
      - link "FAQs":
        - /url: FAQs.aspx
    - listitem:
      - link "Contact Us":
        - /url: ContactUs.aspx
- text: Username 
- textbox "Username"
- text: Password 
- textbox "Password"
- img
- text: By logging in you agree to BLR portal’s
- link "Privacy Policy":
  - /url: "#"
- text: and
- link "Terms of Use.":
  - /url: "#"
- paragraph
- button "Log In"
- link "Forgot Password?":
  - /url: javascript:void(0)
- text: New Registration?
- link "Click here":
  - /url: EntityRegistration.aspx
- contentinfo:
  - img
  - link "Powered by Kale Logistics Solutions":
    - /url: https://www.kalelogistics.com/
  - text: Terms and Conditions
  - link "Tips to clear your Browser Cache":
    - /url: https://bialuat.cargobyblr.in/BIAL_ACS_UAT/ACSBIALHelpPages/Export/AWB-ClearCache.html
  - text: Current Version - V3.0.0.0
```

# Test source

```ts
  1   | import { test, expect } from '../../src/fixtures/pages.fixture';
  2   | 
  3   | import { config } from '../../src/config/config';
  4   | import { TestData } from '../../src/utils/TestData';
  5   | import { testDataReader } from '../../src/utils/testDataReader';
  6   | import { RandomDataGenerator } from '../../src/utils/RandomDataGenerator';
  7   | import { TestContext } from '../../src/utils/TestContext';
  8   | import { allure } from "allure-playwright";
  9   | import { AllureHelper } from '../../src/utils/AllureHelper';
  10  | 
  11  | test.use({
  12  |   storageState: 'playwright/.auth/acs-auth.json'
  13  | });
  14  | 
  15  | 
  16  | test('@e2e BIAL AWB End to End Flow', async ({
  17  |   page,
  18  |   createAWB,
  19  |   awbListPage,
  20  |   galaxyPage,
  21  |   galaxyLoginPage,
  22  |   VCTAcceptancePage
  23  | }) => {
  24  | 
  25  |   test.setTimeout(5 * 60 * 1000);
  26  | 
  27  | 
  28  |   // =====================================
  29  |   // ACS ADMIN - CREATE AWB
  30  |   // =====================================
  31  | await allure.epic("Cargo Management");
  32  | await allure.feature("AWB Processing");
  33  | await allure.story("Create Domestic AWB");
  34  |  
  35  |   await page.goto(config.acsHomeURL);
  36  | 
  37  |   console.log('ACS URL:', await page.url());
  38  | 
> 39  |   await expect(page).not.toHaveURL(/Login/i);
      |                          ^ Error: expect(page).not.toHaveURL(expected) failed
  40  | 
  41  | 
  42  |   const awbData = testDataReader.getAWBData();
  43  | 
  44  |   const vehicleDetails =
  45  |     testDataReader.getVehicleAndDriverDetails();
  46  | 
  47  | 
  48  |   const awbNo =
  49  |     RandomDataGenerator.randomAWBNo();
  50  | 
  51  |     TestContext.setAWBNo(awbNo);
  52  | 
  53  | 
  54  |   console.log('Generated AWB:', awbNo);
  55  | await allure.parameter("AWB Number", awbNo);
  56  | 
  57  |  
  58  | 
  59  |    await allure.step(
  60  |   "Create AWB in ACS",
  61  |   async () => {
  62  |      await createAWB.createAWB(
  63  |     awbData,
  64  |     awbNo
  65  |   );
  66  |    await AllureHelper.attachScreenshot(
  67  |           page,
  68  |           'After AWB Creation'
  69  |       );
  70  |   });
  71  | 
  72  |  await allure.step(
  73  |   "Complete ASI and Generate Token",
  74  |   async () => {
  75  |      await awbListPage.completeAWBProcess(
  76  |     vehicleDetails
  77  |   );
  78  |    await AllureHelper.attachScreenshot(
  79  |           page,
  80  |           'Complete ASI and Generate Token'
  81  |       );
  82  |   });
  83  |  
  84  | 
  85  | 
  86  |   const vehicleToken =await awbListPage.getVehicleToken();
  87  |     TestContext.setVehicleToken(vehicleToken);
  88  |         await allure.parameter("Vehicle Token", vehicleToken);
  89  | 
  90  |   console.log(
  91  |     'Vehicle Token:',
  92  |     vehicleToken
  93  |   );
  94  | 
  95  | 
  96  | 
  97  |   // =====================================
  98  |   // GALAXY ADMIN - ACCEPT VCT
  99  |   // (NEW CONTEXT)
  100 |   // =====================================
  101 | 
  102 | await allure.step(
  103 |   "Galaxy Login",
  104 |   async () => {
  105 |   await galaxyPage.goto(
  106 |     config.galaxyURL
  107 |   );
  108 | 
  109 |     const galaxyAdmin =
  110 |     TestData.getUserByRole('GalaxyAdmin');
  111 | 
  112 | 
  113 |   await galaxyLoginPage.login(
  114 |     galaxyAdmin.username,
  115 |     galaxyAdmin.password
  116 |   );
  117 | 
  118 |    await AllureHelper.attachScreenshot(
  119 |           page,
  120 |           'GalaxyLogin'
  121 |       );
  122 |   
  123 | 
  124 | });
  125 | 
  126 | 
  127 | 
  128 | 
  129 | 
  130 | await allure.step(
  131 |   "VCT acceptance",
  132 |   async () => {
  133 | 
  134 |      await VCTAcceptancePage.acceptVCT(
  135 |     awbData,
  136 |     vehicleToken
  137 |   );
  138 |  await AllureHelper.attachScreenshot(
  139 |           page,
```