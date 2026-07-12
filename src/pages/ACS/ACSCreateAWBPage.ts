import { Page, Locator } from '@playwright/test';

import { BasePage } from "../BasePage";
import { test, expect } from '../../fixtures/pages.fixture';



export class ACSCreateAWBPage extends BasePage{
    
     readonly okonLogin: Locator;
    readonly eAwb: Locator;
    readonly awbList: Locator;
    readonly createAwb: Locator;
    readonly custodianNameDD: Locator;
    readonly destAirport: Locator;
    readonly masterNoOfPkg: Locator;
    readonly masterGrossWeight: Locator;
    readonly flightNo: Locator;
    readonly Entercarrier: Locator;
    readonly cargotypeDD: Locator;
    readonly commodityType: Locator;
    readonly consignee: Locator;
    readonly saveButton: Locator;
    readonly okButton: Locator;
    readonly ASILink: Locator;

    readonly AddConsignee: Locator;
    readonly txtConName: Locator
    readonly Address: Locator;
    readonly txtAddressLine1: Locator
    readonly txtPinCode: Locator
    readonly GenericAutoFillCity: Locator
    readonly ConsFrmaeSave: Locator
    readonly ConsokButton: Locator
    readonly AWBNo: Locator;
    readonly AWBPrefix: Locator;

    

    constructor(page: Page) {

        super(page);
    
    this.okonLogin =
            page.getByRole('button', { name: 'OK', exact: true });
       
    this.eAwb =  page.getByRole('link', { name: 'e-AWB' });
    this.awbList=page.getByRole('heading', { name: 'AWB List' }) ;
    this.createAwb=page.getByRole('link', { name: 'Create AWB' }) ;
    this.AWBNo=page.locator('#ctl00_hldPage_txtAWBNo');
    this.AWBPrefix=page.locator('#ctl00_hldPage_txtAWBPrefix');
    this.custodianNameDD=page.locator('#ctl00_hldPage_ddlCustodianName');
    this.destAirport=page.locator('#ctl00_hldPage_txtDestAirport') ;
    this.masterNoOfPkg=page.locator('#ctl00_hldPage_txtMasterNoOfPkg') ;
    this.masterGrossWeight=page.locator('#ctl00_hldPage_txtMasterGrossWeight') ;
    this.flightNo=page.locator('#ctl00_hldPage_txtflightno1') ;
    this.Entercarrier=page.locator('#ctl00_hldPage_txtCarrier1') ;
    this.cargotypeDD=page.locator('#ctl00_hldPage_ddlCargoTypeDOM');
    this.commodityType=page.locator('#ctl00_hldPage_ddlCommodityTypeDOM');
    this.consignee=page.locator('#ctl00_hldPage_txtConsigneeDOM') ;
    this.saveButton=page.getByRole('button', { name: 'Save' }) ;
    this.okButton=page.getByRole('button', { name: 'Ok' }) ;
    this.ASILink=page.locator('//*[@id="ctl00_hldPage_grdMAWB_ctl02_lnkASI"]');

    // Add Consignee Plus Button New Frame
    this.AddConsignee= page.locator('//*[@id="AddConsigneebtnDOM_1"]');
   this.txtConName=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_txtConName');
   this.Address=page.locator('#IframConsignee').contentFrame().getByRole('group', { name: 'Address:' });
   this.txtAddressLine1=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_txtAddressLine1');
   this.txtAddressLine1=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_txtAddressLine1');
   this.txtPinCode=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_txtPinCode');
   this.txtPinCode=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_txtPinCode');
   this.GenericAutoFillCity= page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_GenericAutoFillCity_txtName');
   this.GenericAutoFillCity=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_GenericAutoFillCity_txtName');
    this.ConsFrmaeSave=page.locator('#IframConsignee').contentFrame().getByRole('button', { name: 'Save' });
    this.ConsokButton=page.locator('(//*[text()="Ok"])[3]');

    

        }

        async createAWB(awbData: any, awbNo: string) {
          //  await this.click(this.okonLogin);
            await this.click(this.eAwb);
            await this.click(this.createAwb);
            await this.fill(this.AWBPrefix, awbData.awbPrefix);
            await this.fill(this.AWBNo, awbNo);
            await this.custodianNameDD.selectOption('11875');
            await this.fill(this.destAirport, awbData.destinationAirport);
            await this.fill(this.masterNoOfPkg, '10');
            await this.fill(this.masterGrossWeight, '60');
            await this.fill(this.flightNo, awbData.flightNo);
            await this.fill(this.Entercarrier, awbData.carrier);
            await this.page.waitForTimeout(200);
            await this.cargotypeDD.selectOption('16767');
            await this.commodityType.selectOption('16767');
          //  await this.page.pause();
            // await this.fill(this.consignee, 'kale ');
            // await this.consignee.press('ArrowDown');
            // await this.page.waitForTimeout(1000); // Wait for the dropdown to appear
            // await this.click(this.consignee);
            // await this.page.waitForTimeout(1000);
            // await this.consignee.press('ArrowDown');
            // await this.page.waitForTimeout(1000);
            // await this.consignee.press('ArrowDown');
            // await this.consignee.press('Enter');
            //this.addConsignee()
            await this.page.waitForLoadState('networkidle');
             await this.click(this.AddConsignee);
            await this.fill(this.txtConName, awbData.consigneeName);
            await this.fill(this.txtAddressLine1, awbData.consigneeAddress);
            await this.fill(this.txtPinCode, awbData.consigneePinCode);
            await this.fill(this.GenericAutoFillCity, awbData.consigneeCity);
            await this.page.waitForTimeout(1000);
            await this.GenericAutoFillCity.press('Tab');
            await this.scrollIntoElement(this.ConsFrmaeSave);
            await this.page.waitForTimeout(400);
            await this.click(this.ConsFrmaeSave);
             await this.page.waitForTimeout(200);
            await this.click(this.ConsokButton);

            await this.click(this.saveButton);
            await expect(this.okButton).toBeVisible({ timeout: 60000 });
            await this.click(this.okButton);
            await expect(this.ASILink).toBeVisible();
             console.log("ACS Shipment Created with AWB No =" + awbNo);
            await this.page.screenshot({ path: 'screenshots/ACS_AWB_Created.png' });

        }
        async addConsignee(awbData: any) {
            await this.click(this.AddConsignee);
            await this.fill(this.txtConName, awbData.consigneeName);
            await this.fill(this.txtAddressLine1, awbData.consigneeAddress);
            await this.fill(this.txtPinCode, awbData.consigneePinCode);
            await this.fill(this.GenericAutoFillCity, awbData.consigneeCity);
            await this.GenericAutoFillCity.press('Tab');
            await this.page.waitForTimeout(1000);
            await this.click(this.ConsFrmaeSave);
            await this.click(this.ConsokButton);
        }
}