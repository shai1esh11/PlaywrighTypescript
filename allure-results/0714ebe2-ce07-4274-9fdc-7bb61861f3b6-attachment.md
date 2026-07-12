# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\AWBFlow.spec.ts >> BIAL AWB End to End Flow
- Location: tests\e2e\AWBFlow.spec.ts:14:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('iframe[name="anil"]').contentFrame().locator('//*[@id=\'ctl00_FMSGenericMessage\']')
Expected substring: "Complete acceptance is done."
Received string:    "Complete acceptance is already done."
Timeout: 30000ms

Call log:
  - Expect "toContainText" with timeout 30000ms
  - waiting for locator('iframe[name="anil"]').contentFrame().locator('//*[@id=\'ctl00_FMSGenericMessage\']')
    28 × locator resolved to <span id="ctl00_FMSGenericMessage">Shipment acceptance submitted successfully.</span>
       - unexpected value "Shipment acceptance submitted successfully."
    32 × locator resolved to <span id="ctl00_FMSGenericMessage">Complete acceptance is already done.</span>
       - unexpected value "Complete acceptance is already done."

```

```yaml
- text: Complete acceptance is already done.
```

# Test source

```ts
  1   | import { BasePage } from '../BasePage';
  2   | import { Page, Locator } from '@playwright/test';
  3   | import { test, expect } from '../../fixtures/pages.fixture';
  4   | 
  5   | 
  6   | 
  7   | export class VCTAcceptancePage extends BasePage {
  8   | 
  9   |     readonly acceptButton: Locator
  10  |     readonly VCTGenartion: Locator
  11  |     readonly vctfilter: Locator
  12  |     readonly filteroperator: Locator
  13  |     readonly equalsButton: Locator
  14  |     readonly vctcell: Locator
  15  |     readonly enterVCTsXBox : Locator
  16  |     readonly vcttext: Locator
  17  |     readonly vctacceptance: Locator
  18  |     readonly dockinbutton: Locator
  19  |     readonly doorSelection: Locator
  20  |     readonly timePicker: Locator
  21  |     readonly nopField: Locator
  22  |     readonly lengthField: Locator   
  23  |     readonly widthField: Locator
  24  |     readonly heightField: Locator
  25  |     readonly acceptCargoButton: Locator
  26  |     readonly submitButton: Locator
  27  |     readonly completeButton: Locator   
  28  |     readonly vctTab: Locator
  29  |     readonly okVCTsXBox : Locator
  30  |     readonly vctCompleteMessage: Locator
  31  | 
  32  | 
  33  |     constructor(page: Page) {
  34  |         super(page);
  35  | 
  36  |         this.vctTab = page.getByRole('link', { name: 'VCT' });
  37  |     this.acceptButton = page.getByRole('button', { name: 'Accept' });
  38  |      this.VCTGenartion=page.getByRole('link', { name: 'VCT Generation' });
  39  |      this.filteroperator=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_tc_tab1_ctl00_grdVCTList_ctl01_imgFilterOperator0');
  40  |     this.equalsButton=page.locator('iframe[name="anil"]').contentFrame().getByRole('link', { name: 'Equals' });
  41  |    this.vctfilter=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_tc_tab1_ctl00_grdVCTList_ctl01_txtFilter0');
  42  |    this.enterVCTsXBox=page.locator('iframe[name="anil"]').contentFrame().locator("//*[@id='ctl00_cp_FMStxtMessage']");
  43  |    this.okVCTsXBox=page.locator('iframe[name="anil"]').contentFrame().locator("//*[@id='ctl00_cp_FMSBtnSearch']");
  44  |    this.vctcell=page.locator('iframe[name="anil"]').contentFrame().getByRole('cell').first();
  45  |    this.vctcell=page.locator('iframe[name="anil"]').contentFrame().getByRole('cell').first();
  46  |    this.vcttext=page.locator('iframe[name="anil"]').contentFrame().getByText('OBVT2607110014');
  47  |    this.vctacceptance=page.getByRole('link', { name: 'VCT Acceptance' });
  48  |    this.doorSelection=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_ddlDoor_fmsGenericDropDownList');
  49  |    this.timePicker=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_uxSTDT_uxTime');
  50  |    this.dockinbutton=page.locator('iframe[name="anil"]').contentFrame().getByRole('button', { name: 'Dock In' });
  51  |    this.nopField=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_rptPopVol_ctl01_txtNOP');
  52  |    this.lengthField=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_rptPopVol_ctl01_txtLength');
  53  |    this.widthField=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_rptPopVol_ctl01_txtWidth');
  54  |    this.heightField=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_rptPopVol_ctl01_txtHeight');
  55  |    this.acceptCargoButton=page.locator('iframe[name="anil"]').contentFrame().getByRole('button', { name: 'Accept Cargo' });
  56  |    this.submitButton=page.locator('iframe[name="anil"]').contentFrame().getByText('Submit');
  57  |    this.completeButton=page.locator('iframe[name="anil"]').contentFrame().getByRole('button', { name: 'Complete' });
  58  | this.vctCompleteMessage=page.locator('iframe[name="anil"]').contentFrame().locator("//*[@id='ctl00_FMSGenericMessage']");
  59  | 
  60  |     }
  61  | 
  62  |     async acceptVCT(awbData:any, vehicleToken: string) {
  63  | 
  64  |      //   await this.click(this.vctTab);
  65  |      //   await this.click(this.VCTGenartion);
  66  |       //  await this.click(this.filteroperator);
  67  |       //  await this.click(this.equalsButton);
  68  | 
  69  |       //   await this.click(this.vctfilter);
  70  |         
  71  |       //  await this.vctfilter.press('Enter');       
  72  |       //  await this.fill(this.enterVCTsXBox, vehicleToken);
  73  |       //  await this.click(this.okVCTsXBox);
  74  |       //  await this.click(this.vctcell);
  75  | 
  76  |       console.log("Waiting for Galaxy synchronization...");
  77  |      await this.searchShipmentWithRetry(vehicleToken);
  78  |           const VCTNumberTxt = this.page.locator('iframe[name="anil"]').contentFrame().locator("//*[text()='"+vehicleToken+"']");
  79  | 
  80  |         await this.click(VCTNumberTxt);
  81  |         
  82  |        
  83  |         await this.click(this.vctacceptance);
  84  |        // await this.click(this.doorSelection);
  85  |         await this.selectOption(this.doorSelection,'Door 2')
  86  |         await this.click(this.dockinbutton);
  87  |         await this.page.waitForTimeout(400);
  88  |         await this.fill(this.nopField, awbData.packageCount);
  89  |         await this.fill(this.lengthField, awbData.length);
  90  |         await this.fill(this.widthField, awbData.width);
  91  |         await this.fill(this.heightField, awbData.height);
  92  |         await this.click(this.acceptCargoButton);
  93  |         await this.page.waitForTimeout(400);
  94  |         await this.click(this.submitButton);
  95  |         await this.page.waitForTimeout(2000);
  96  |         await this.click(this.completeButton);
  97  |         await this.page.waitForTimeout(200);
> 98  |         await expect(this.vctCompleteMessage).toContainText("Complete acceptance is done.",{ timeout: 30000 });
      |                                               ^ Error: expect(locator).toContainText(expected) failed
  99  |         console.log("Galaxy Acceptance Completed Successfully");
  100 |         await this.page.screenshot({ path: 'screenshots/GHA_VCT_Acceptance.png' });
  101 | 
  102 | }
  103 | 
  104 | 
  105 | async searchShipmentWithRetry(vehicleToken: string) {
  106 | 
  107 |     for(let attempt = 1; attempt <= 10; attempt++) {
  108 | 
  109 |       //  console.log(`Searching Vehicle Token. Attempt: ${attempt}`);
  110 | 
  111 |       //  await this.searchVehicleToken(vehicleToken);
  112 |           await this.click(this.vctTab);
  113 |         await this.click(this.VCTGenartion);
  114 |            await this.click(this.vctfilter);
  115 |         
  116 |         await this.vctfilter.press('Enter');       
  117 |         await this.fill(this.enterVCTsXBox, vehicleToken);
  118 |         await this.click(this.okVCTsXBox);
  119 | 
  120 |           const VCTNumberTxt = this.page.locator('iframe[name="anil"]').contentFrame().locator("//*[text()='"+vehicleToken+"']");
  121 | 
  122 |      //   await this.click(VCTNumberTxt);
  123 | 
  124 |         if(await VCTNumberTxt.isVisible()) {
  125 | 
  126 |          //   console.log("Shipment found in Galaxy");
  127 |             console.log(`Attempt ${attempt} : Shipment available`);
  128 | 
  129 |             return true;
  130 |         }
  131 | 
  132 | 
  133 |      //   console.log("Shipment not available yet. Waiting...");
  134 |         console.log(`Attempt ${attempt} : Shipment not available`);
  135 | 
  136 |         await this.page.waitForTimeout(5000);
  137 |        await this.page.reload();
  138 |        await this.page.waitForLoadState(
  139 |                 'networkidle'
  140 |             );
  141 | 
  142 |     }
  143 | 
  144 | 
  145 |     throw new Error(
  146 |         `Shipment not available in Galaxy after retry`
  147 |     );
  148 | 
  149 | }
  150 | 
  151 | }
  152 | 
  153 | 
  154 | 
```