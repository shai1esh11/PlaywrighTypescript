import { Page, Locator } from '@playwright/test';

import { BasePage } from "../BasePage";
import { test, expect } from '../../fixtures/pages.fixture';


export class ACSAwbListPage extends BasePage{

 
   readonly ASILink: Locator;
    readonly proceed: Locator;
    readonly yesButton: Locator;
    readonly okButton: Locator;
    readonly docketButton: Locator;
    readonly docTemplates: Locator;
    readonly uploadButton: Locator;
    readonly Upload: Locator;
    readonly chkRecord: Locator
    readonly Submit: Locator;
    readonly Ok: Locator;
    readonly VehToken: Locator;
    readonly txtBox1: Locator               
    readonly txtDriverLicNo: Locator;
    readonly txtDriverName: Locator
    readonly txtDriverMobNo: Locator;
    readonly txtAgentMobNo: Locator;
    readonly txtRemarks: Locator
    readonly GenerateToken: Locator;
    readonly OkButton: Locator;
    readonly CancelButton: Locator;
    readonly txtVehTokenNo: Locator;
    readonly logoutButton: Locator;
    readonly confirmLogoutButton: Locator;


     constructor(page: Page) {
    
            super(page);
        


   this.ASILink=page.locator('//*[@id="ctl00_hldPage_grdMAWB_ctl02_lnkASI"]');
   this.proceed = page.getByRole('button', { name: 'Proceed' });
   this.yesButton = page.getByRole('button', { name: 'Yes', exact: true });
   this.okButton = page.getByRole('button', { name: 'Ok', exact: true });
   this.docketButton = page.locator('#ctl00_hldPage_grdMAWB_ctl02_imgDocket');
  this.docTemplates=page.locator('#IframEdocket1').contentFrame().locator('#ctl00_hldPage_ddlistDocTemplates');
   this.uploadButton=page.locator('#IframEdocket1').contentFrame().locator('#ctl00_hldPage_fuctlUploadDocs');
   this.Upload =page.locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Upload' });
   this.chkRecord =page.locator('#IframEdocket1').contentFrame().locator('#ctl00_hldPage_rptCSDUploadedDocument_ctl01_chkRecord');
   this.Submit =page.locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Submit' });
   this.Ok =page.locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Ok' });
   this.VehToken =page.locator('//*[@id="ctl00_hldPage_grdMAWB_ctl02_lnkVTNoMAWBWise"]');
   this.txtBox1 =page.getByRole('textbox').nth(1);
   this.txtBox1 =page.getByRole('textbox').nth(1);
   this.txtDriverLicNo =page.locator('#txtDriverLicNo');
   this.txtDriverName =page.locator('#txtDriverName');
   this.txtDriverMobNo =page.locator('#txtDriverMobNo');
   this.txtAgentMobNo =page.locator('#txtAgentMobNo');
   this.txtRemarks =page.locator('#txtRemarks');
   this.GenerateToken =page.getByRole('button', { name: 'Generate Token' });
   this.OkButton =page.getByRole('button', { name: 'Ok', exact: true });
   this.CancelButton =page.getByRole('button', { name: 'Cancel', exact: true });
   this.txtVehTokenNo =page.locator("//*[@id='txtVehTokenNo']");


   //log out
   this.logoutButton = page.locator('//*[@class="menu"]');
   this.confirmLogoutButton = page.locator("//*[@id='ctl00_LinkButton6']");


     }

       async completeAWBProcess(awbData: any)  { 

            await this.page.waitForTimeout(500);
            await this.click(this.ASILink);
            await this.click(this.proceed);
            await this.click(this.yesButton);
            await this.click(this.okButton);
            await this.page.waitForTimeout(200);
            await this.click(this.docketButton);
            await this.docTemplates.selectOption('172');
            await this.page.waitForTimeout(500);
            await this.uploadButton.setInputFiles('src/data/pf claim.pdf');
            await this.page.waitForTimeout(200);
            await this.Upload.click();
            await this.chkRecord.waitFor({ state: 'visible' });
            await this.chkRecord.check();
            await this.Submit.click();
            await this.Ok.click();
            await this.page.reload();
            await this.page.waitForTimeout(1000);
            await this.VehToken.click();
           
            await this.txtDriverLicNo.fill(awbData.driverLicenseNo);
             await this.txtBox1.fill(awbData.driverName);
            await this.txtDriverName.fill(awbData.driverName);
            await this.txtDriverMobNo.fill(awbData.driverMobileNo);
            await this.txtAgentMobNo.fill(awbData.agentMobileNo);
            await this.txtRemarks.fill(awbData.remarks);
            await this.GenerateToken.click();
            await this.OkButton.click();
            await expect(this.CancelButton).toBeVisible();
            await this.CancelButton.click();

                            
           
       }

       async getVehicleToken() {
          await this.VehToken.click();
    const vehicleToken = await this.txtVehTokenNo.innerText();
    
    await this.page.screenshot({ path: 'screenshots/ACS_VT_Created.png' });
    console.log("Vehicle Token Successfully generated VT = : " + vehicleToken);

    return vehicleToken.trim();


  }

  async logout() {
    await this.logoutButton.click();
    await this.confirmLogoutButton.click();
   // await expect()
  }
      
}