# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\CreateAWB.spec.ts >> BIAL Create AWB Test
- Location: tests\smoke\CreateAWB.spec.ts:33:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Ok' })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 60000ms
  - waiting for getByRole('button', { name: 'Ok' })

```

```yaml
- img
- paragraph: Mode
- link "OutBound":
  - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$btnOutBound", "", true, "", "", false, true))
- link "InBound":
  - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$btnInBound", "", true, "", "", false, true))
- link "Admin":
  - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$btnadmin", "", true, "", "", false, true))
- list:
  - listitem
  - listitem:
    - link "CTO All Select Business Line":
      - /url: "#"
      - strong: CTO
      - text: All
      - img "Select Business Line"
  - listitem
  - listitem:
    - link "Branch BLUE DART EXPRESS LTD Select Branch":
      - /url: "#"
      - text: Branch BLUE DART EXPRESS LTD
      - img "Select Branch"
  - listitem
  - listitem:
    - link "Business line Cargo Agent Select Business Line":
      - /url: "#"
      - text: Business line Cargo Agent
      - img "Select Business Line"
- list:
  - listitem:
    - img
    - text: Support
  - listitem:
    - img
    - text: Help
  - listitem:
    - img
    - text: User Manual
- text: Hi, BLU AAACB0446L
- navigation:
  - list:
    - listitem
    - listitem:
      - link "Track and Trace":
        - /url: /BIAL_ACS_UAT/UI/TrackandTraceList.aspx
    - listitem:
      - link "e-AWB":
        - /url: /BIAL_ACS_UAT/UI/FFMAWBNewDomestic.aspx#1000Export
    - listitem:
      - link "Reports":
        - /url: /BIAL_ACS_UAT/UI/TransactionReport.aspx#25
- heading "Create AWB" [level=5]
- text: Consignee Details is required.
- table:
  - rowgroup:
    - row:
      - cell
- table:
  - rowgroup:
    - 'row "Select CTO MABPL E-Commerce Shipment AWB No.(Opt.) Origin Dest. NOP Gr.Wt.(Kgs) Dim.(Opt.) Charg. Wt. (Kgs) Flight Date Flight No.(Opt.) Cargo Type Commodity Type Shipper Details Add Consignee Details Add 312 12171902 BLR del 10 60.000 Add 60.000 12 Jul 2026 6e 1111 Courier COURIER BAG-CBV : COU BLUE DART EXPRESS LTD In the absence of AWB & Flight Number, kindly ensure that all mandatory fields are completed. The shipment record will then be saved with a system generated Job No. Save Clear All Back"':
      - 'cell "Select CTO MABPL E-Commerce Shipment AWB No.(Opt.) Origin Dest. NOP Gr.Wt.(Kgs) Dim.(Opt.) Charg. Wt. (Kgs) Flight Date Flight No.(Opt.) Cargo Type Commodity Type Shipper Details Add Consignee Details Add 312 12171902 BLR del 10 60.000 Add 60.000 12 Jul 2026 6e 1111 Courier COURIER BAG-CBV : COU BLUE DART EXPRESS LTD In the absence of AWB & Flight Number, kindly ensure that all mandatory fields are completed. The shipment record will then be saved with a system generated Job No. Save Clear All Back"':
        - table:
          - rowgroup:
            - row "Select CTO MABPL E-Commerce Shipment":
              - cell "Select CTO MABPL":
                - text: Select CTO
                - combobox:
                  - option "Select"
                  - option "Kale_GHA1"
                  - option "MABPL" [selected]
              - cell "E-Commerce Shipment"
              - cell:
                - checkbox
              - cell
            - 'row "AWB No.(Opt.) Origin Dest. NOP Gr.Wt.(Kgs) Dim.(Opt.) Charg. Wt. (Kgs) Flight Date Flight No.(Opt.) Cargo Type Commodity Type Shipper Details Add Consignee Details Add 312 12171902 BLR del 10 60.000 Add 60.000 12 Jul 2026 6e 1111 Courier COURIER BAG-CBV : COU BLUE DART EXPRESS LTD"':
              - 'cell "AWB No.(Opt.) Origin Dest. NOP Gr.Wt.(Kgs) Dim.(Opt.) Charg. Wt. (Kgs) Flight Date Flight No.(Opt.) Cargo Type Commodity Type Shipper Details Add Consignee Details Add 312 12171902 BLR del 10 60.000 Add 60.000 12 Jul 2026 6e 1111 Courier COURIER BAG-CBV : COU BLUE DART EXPRESS LTD"':
                - table:
                  - rowgroup:
                    - row "AWB No.(Opt.) Origin Dest. NOP Gr.Wt.(Kgs) Dim.(Opt.) Charg. Wt. (Kgs) Flight Date Flight No.(Opt.) Cargo Type Commodity Type Shipper Details Add Consignee Details Add":
                      - columnheader "AWB No.(Opt.)"
                      - columnheader "Origin"
                      - columnheader "Dest."
                      - columnheader "NOP"
                      - columnheader "Gr.Wt.(Kgs)"
                      - columnheader "Dim.(Opt.)"
                      - columnheader "Charg. Wt. (Kgs)"
                      - columnheader "Flight Date"
                      - columnheader "Flight No.(Opt.)"
                      - columnheader "Cargo Type"
                      - columnheader "Commodity Type"
                      - columnheader "Shipper Details Add":
                        - text: Shipper Details
                        - img "Add"
                      - columnheader "Consignee Details Add":
                        - text: Consignee Details
                        - img "Add"
                    - 'row "312 12171902 BLR del 10 60.000 Add 60.000 12 Jul 2026 6e 1111 Courier COURIER BAG-CBV : COU BLUE DART EXPRESS LTD"':
                      - cell "312":
                        - textbox: "312"
                      - cell "12171902":
                        - textbox: "12171902"
                      - cell "BLR":
                        - textbox: BLR
                      - cell "del":
                        - textbox: del
                      - cell "10":
                        - textbox: "10"
                      - cell "60.000":
                        - textbox: "60.000"
                      - cell "Add":
                        - img "Add"
                      - cell "60.000":
                        - textbox: "60.000"
                      - cell "12 Jul 2026":
                        - textbox: 12 Jul 2026
                      - cell "6e":
                        - textbox: 6e
                      - cell "1111":
                        - textbox: "1111"
                      - cell "Courier":
                        - combobox "Courier":
                          - option "Select"
                          - option "Courier" [selected]
                          - option "Dangerous Goods"
                          - option "General Cargo"
                          - option "Human Remains"
                          - option "Perishable"
                          - option "Pharma/Temp Control"
                          - option "Valuable"
                          - option "VUN"
                      - 'cell "COURIER BAG-CBV : COU"':
                        - combobox:
                          - option "Select"
                          - 'option "COURIER BAG-CBV : COU" [selected]'
                          - 'option "COURIER DOCUMENTS/MEDIA : COU"'
                          - 'option "Courier on CBV : COU"'
                          - 'option "COURIER UNDER AWB : COU"'
                      - cell "BLUE DART EXPRESS LTD":
                        - textbox: BLUE DART EXPRESS LTD
                      - cell:
                        - textbox
            - row "In the absence of AWB & Flight Number, kindly ensure that all mandatory fields are completed. The shipment record will then be saved with a system generated Job No.":
              - cell "In the absence of AWB & Flight Number, kindly ensure that all mandatory fields are completed. The shipment record will then be saved with a system generated Job No."
        - table:
          - rowgroup:
            - row "Save Clear All Back":
              - cell "Save":
                - link "Save":
                  - /url: javascript:void(0);
                  - button "Save"
              - cell "Clear All":
                - link "Clear All":
                  - /url: javascript:void(0);
                  - button "Clear All"
              - cell "Back":
                - link "Back":
                  - /url: javascript:void(0);
                  - button "Back"
- text: Powered by Kale Logistics Solutions Terms & Conditions Current Version - V3.0.0.0
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
- status
```

# Test source

```ts
  23  |     readonly saveButton: Locator;
  24  |     readonly okButton: Locator;
  25  |     readonly ASILink: Locator;
  26  | 
  27  |     readonly AddConsignee: Locator;
  28  |     readonly txtConName: Locator
  29  |     readonly Address: Locator;
  30  |     readonly txtAddressLine1: Locator
  31  |     readonly txtPinCode: Locator
  32  |     readonly GenericAutoFillCity: Locator
  33  |     readonly ConsFrmaeSave: Locator
  34  |     readonly ConsokButton: Locator
  35  |     readonly AWBNo: Locator;
  36  |     readonly AWBPrefix: Locator;
  37  | 
  38  |     
  39  | 
  40  |     constructor(page: Page) {
  41  | 
  42  |         super(page);
  43  |     
  44  |     this.okonLogin =
  45  |             page.getByRole('button', { name: 'OK', exact: true });
  46  |        
  47  |     this.eAwb =  page.getByRole('link', { name: 'e-AWB' });
  48  |     this.awbList=page.getByRole('heading', { name: 'AWB List' }) ;
  49  |     this.createAwb=page.getByRole('link', { name: 'Create AWB' }) ;
  50  |     this.AWBNo=page.locator('#ctl00_hldPage_txtAWBNo');
  51  |     this.AWBPrefix=page.locator('#ctl00_hldPage_txtAWBPrefix');
  52  |     this.custodianNameDD=page.locator('#ctl00_hldPage_ddlCustodianName');
  53  |     this.destAirport=page.locator('#ctl00_hldPage_txtDestAirport') ;
  54  |     this.masterNoOfPkg=page.locator('#ctl00_hldPage_txtMasterNoOfPkg') ;
  55  |     this.masterGrossWeight=page.locator('#ctl00_hldPage_txtMasterGrossWeight') ;
  56  |     this.flightNo=page.locator('#ctl00_hldPage_txtflightno1') ;
  57  |     this.Entercarrier=page.locator('#ctl00_hldPage_txtCarrier1') ;
  58  |     this.cargotypeDD=page.locator('#ctl00_hldPage_ddlCargoTypeDOM');
  59  |     this.commodityType=page.locator('#ctl00_hldPage_ddlCommodityTypeDOM');
  60  |     this.consignee=page.locator('#ctl00_hldPage_txtConsigneeDOM') ;
  61  |     this.saveButton=page.getByRole('button', { name: 'Save' }) ;
  62  |     this.okButton=page.getByRole('button', { name: 'Ok' }) ;
  63  |     this.ASILink=page.locator('//*[@id="ctl00_hldPage_grdMAWB_ctl02_lnkASI"]');
  64  | 
  65  |     // Add Consignee Plus Button New Frame
  66  |     this.AddConsignee= page.locator('//*[@id="AddConsigneebtnDOM_1"]');
  67  |    this.txtConName=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_txtConName');
  68  |    this.Address=page.locator('#IframConsignee').contentFrame().getByRole('group', { name: 'Address:' });
  69  |    this.txtAddressLine1=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_txtAddressLine1');
  70  |    this.txtAddressLine1=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_txtAddressLine1');
  71  |    this.txtPinCode=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_txtPinCode');
  72  |    this.txtPinCode=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_txtPinCode');
  73  |    this.GenericAutoFillCity= page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_GenericAutoFillCity_txtName');
  74  |    this.GenericAutoFillCity=page.locator('#IframConsignee').contentFrame().locator('#ctl00_hldPage_uclConsAddressInfo_GenericAutoFillCity_txtName');
  75  |     this.ConsFrmaeSave=page.locator('#IframConsignee').contentFrame().getByRole('button', { name: 'Save' });
  76  |     this.ConsokButton=page.locator('(//*[text()="Ok"])[3]');
  77  | 
  78  |     
  79  | 
  80  |         }
  81  | 
  82  |         async createAWB(awbData: any, awbNo: string) {
  83  |           //  await this.click(this.okonLogin);
  84  |             await this.click(this.eAwb);
  85  |             await this.click(this.createAwb);
  86  |             await this.fill(this.AWBPrefix, awbData.awbPrefix);
  87  |             await this.fill(this.AWBNo, awbNo);
  88  |             await this.custodianNameDD.selectOption('11875');
  89  |             await this.fill(this.destAirport, awbData.destinationAirport);
  90  |             await this.fill(this.masterNoOfPkg, '10');
  91  |             await this.fill(this.masterGrossWeight, '60');
  92  |             await this.fill(this.flightNo, awbData.flightNo);
  93  |             await this.fill(this.Entercarrier, awbData.carrier);
  94  |             await this.page.waitForTimeout(200);
  95  |             await this.cargotypeDD.selectOption('16767');
  96  |             await this.commodityType.selectOption('16767');
  97  |           //  await this.page.pause();
  98  |             // await this.fill(this.consignee, 'kale ');
  99  |             // await this.consignee.press('ArrowDown');
  100 |             // await this.page.waitForTimeout(1000); // Wait for the dropdown to appear
  101 |             // await this.click(this.consignee);
  102 |             // await this.page.waitForTimeout(1000);
  103 |             // await this.consignee.press('ArrowDown');
  104 |             // await this.page.waitForTimeout(1000);
  105 |             // await this.consignee.press('ArrowDown');
  106 |             // await this.consignee.press('Enter');
  107 |             //this.addConsignee()
  108 |             await this.page.waitForLoadState('networkidle');
  109 |              await this.click(this.AddConsignee);
  110 |             await this.fill(this.txtConName, awbData.consigneeName);
  111 |             await this.fill(this.txtAddressLine1, awbData.consigneeAddress);
  112 |             await this.fill(this.txtPinCode, awbData.consigneePinCode);
  113 |             await this.fill(this.GenericAutoFillCity, awbData.consigneeCity);
  114 |             await this.page.waitForTimeout(1000);
  115 |             await this.GenericAutoFillCity.press('Tab');
  116 |             await this.scrollIntoElement(this.ConsFrmaeSave);
  117 |             await this.page.waitForTimeout(400);
  118 |             await this.click(this.ConsFrmaeSave);
  119 |              await this.page.waitForTimeout(200);
  120 |             await this.click(this.ConsokButton);
  121 | 
  122 |             await this.click(this.saveButton);
> 123 |             await expect(this.okButton).toBeVisible({ timeout: 60000 });
      |                                         ^ Error: expect(locator).toBeVisible() failed
  124 |             await this.click(this.okButton);
  125 |             await expect(this.ASILink).toBeVisible();
  126 |              console.log("ACS Shipment Created with AWB No =" + awbNo);
  127 |             await this.page.screenshot({ path: 'screenshots/ACS_AWB_Created.png' });
  128 | 
  129 |         }
  130 |         async addConsignee(awbData: any) {
  131 |             await this.click(this.AddConsignee);
  132 |             await this.fill(this.txtConName, awbData.consigneeName);
  133 |             await this.fill(this.txtAddressLine1, awbData.consigneeAddress);
  134 |             await this.fill(this.txtPinCode, awbData.consigneePinCode);
  135 |             await this.fill(this.GenericAutoFillCity, awbData.consigneeCity);
  136 |             await this.GenericAutoFillCity.press('Tab');
  137 |             await this.page.waitForTimeout(1000);
  138 |             await this.click(this.ConsFrmaeSave);
  139 |             await this.click(this.ConsokButton);
  140 |         }
  141 | }
```