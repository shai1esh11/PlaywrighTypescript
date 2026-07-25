import { BasePage } from '../BasePage';
import { Page, Locator } from '@playwright/test';
import { test, expect } from '../../fixtures/pages.fixture';



export class VCTAcceptancePage extends BasePage {

    readonly acceptButton: Locator
    readonly VCTGenartion: Locator
    readonly vctfilter: Locator
    readonly filteroperator: Locator
    readonly equalsButton: Locator
    readonly vctcell: Locator
    readonly enterVCTsXBox : Locator
    readonly vcttext: Locator
    readonly vctacceptance: Locator
    readonly dockinbutton: Locator
    readonly doorSelection: Locator
    readonly timePicker: Locator
    readonly nopField: Locator
    readonly lengthField: Locator   
    readonly widthField: Locator
    readonly heightField: Locator
    readonly acceptCargoButton: Locator
    readonly submitButton: Locator
    readonly completeButton: Locator   
    readonly vctTab: Locator
    readonly okVCTsXBox : Locator
    readonly vctCompleteMessage: Locator


    constructor(page: Page) {
        super(page);

        this.vctTab = page.getByRole('link', { name: 'VCT' });
    this.acceptButton = page.getByRole('button', { name: 'Accept' });
     this.VCTGenartion=page.getByRole('link', { name: 'VCT Generation' });
     this.filteroperator=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_tc_tab1_ctl00_grdVCTList_ctl01_imgFilterOperator0');
    this.equalsButton=page.locator('iframe[name="anil"]').contentFrame().getByRole('link', { name: 'Equals' });
   this.vctfilter=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_tc_tab1_ctl00_grdVCTList_ctl01_txtFilter0');
   this.enterVCTsXBox=page.locator('iframe[name="anil"]').contentFrame().locator("//*[@id='ctl00_cp_FMStxtMessage']");
   this.okVCTsXBox=page.locator('iframe[name="anil"]').contentFrame().locator("//*[@id='ctl00_cp_FMSBtnSearch']");
   this.vctcell=page.locator('iframe[name="anil"]').contentFrame().getByRole('cell').first();
   this.vctcell=page.locator('iframe[name="anil"]').contentFrame().getByRole('cell').first();
   this.vcttext=page.locator('iframe[name="anil"]').contentFrame().getByText('OBVT2607110014');
   this.vctacceptance=page.getByRole('link', { name: 'VCT Acceptance' });
   this.doorSelection=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_ddlDoor_fmsGenericDropDownList');
   this.timePicker=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_uxSTDT_uxTime');
   this.dockinbutton=page.locator('iframe[name="anil"]').contentFrame().getByRole('button', { name: 'Dock In' });
   this.nopField=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_rptPopVol_ctl01_txtNOP');
   this.lengthField=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_rptPopVol_ctl01_txtLength');
   this.widthField=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_rptPopVol_ctl01_txtWidth');
   this.heightField=page.locator('iframe[name="anil"]').contentFrame().locator('#ctl00_cp_rptPopVol_ctl01_txtHeight');
   this.acceptCargoButton=page.locator('iframe[name="anil"]').contentFrame().getByRole('button', { name: 'Accept Cargo' });
   this.submitButton=page.locator('iframe[name="anil"]').contentFrame().getByText('Submit');
   this.completeButton=page.locator('iframe[name="anil"]').contentFrame().getByRole('button', { name: 'Complete' });
this.vctCompleteMessage=page.locator('iframe[name="anil"]').contentFrame().locator("//*[@id='ctl00_FMSGenericMessage']");

    }

    async acceptVCT(awbData:any, vehicleToken: string) {

     //   await this.click(this.vctTab);
     //   await this.click(this.VCTGenartion);
      //  await this.click(this.filteroperator);
      //  await this.click(this.equalsButton);

      //   await this.click(this.vctfilter);
        
      //  await this.vctfilter.press('Enter');       
      //  await this.fill(this.enterVCTsXBox, vehicleToken);
      //  await this.click(this.okVCTsXBox);
      //  await this.click(this.vctcell);

      console.log("Waiting for Galaxy synchronization...");
     await this.searchShipmentWithRetry(vehicleToken);
          const VCTNumberTxt = this.page.locator('iframe[name="anil"]').contentFrame().locator("//*[text()='"+vehicleToken+"']");

        await this.click(VCTNumberTxt);
        
       
        await this.click(this.vctacceptance);
       // await this.click(this.doorSelection);
        await this.selectOption(this.doorSelection,'Door 2')
        await this.click(this.dockinbutton);
        await this.page.waitForTimeout(400);
        await this.fill(this.nopField, awbData.packageCount);
        await this.fill(this.lengthField, awbData.length);
        await this.fill(this.widthField, awbData.width);
        await this.fill(this.heightField, awbData.height);
        await this.click(this.acceptCargoButton);
        await this.page.waitForTimeout(400);
      //  this.scrollIntoElement(this.submitButton);
        await this.submitButton.click();
      //  await this.click(this.submitButton);
        await this.page.waitForTimeout(2000);
      //  await this.click(this.completeButton);
        await this.completeButton.click();
        
        await expect(this.vctCompleteMessage).toContainText("Complete acceptance is done.",{ timeout: 30000 });
        console.log("Galaxy Acceptance Completed Successfully");
        await this.page.screenshot({ path: 'screenshots/GHA_VCT_Acceptance.png' });

}


async searchShipmentWithRetry(vehicleToken: string) {

    for(let attempt = 1; attempt <= 10; attempt++) {

      //  console.log(`Searching Vehicle Token. Attempt: ${attempt}`);

      //  await this.searchVehicleToken(vehicleToken);
          await this.click(this.vctTab);
        await this.click(this.VCTGenartion);
           await this.click(this.vctfilter);
        
        await this.vctfilter.press('Enter');       
        await this.fill(this.enterVCTsXBox, vehicleToken);
        await this.click(this.okVCTsXBox);

          const VCTNumberTxt = this.page.locator('iframe[name="anil"]').contentFrame().locator("//*[text()='"+vehicleToken+"']");

     //   await this.click(VCTNumberTxt);

        if(await VCTNumberTxt.isVisible()) {

         //   console.log("Shipment found in Galaxy");
            console.log(`Attempt ${attempt} : Shipment available`);

            return true;
        }


     //   console.log("Shipment not available yet. Waiting...");
        console.log(`Attempt ${attempt} : Shipment not available`);

        await this.page.waitForTimeout(5000);
       await this.page.reload();
       await this.page.waitForLoadState(
                'networkidle'
            );

    }


    throw new Error(
        `Shipment not available in Galaxy after retry`
    );

}

}


