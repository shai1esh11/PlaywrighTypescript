# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\CreateAWB.spec.ts >> BIAL Create AWB Test
- Location: tests\smoke\CreateAWB.spec.ts:33:5

# Error details

```
Test timeout of 180000ms exceeded.
```

```
Error: locator.click: Test timeout of 180000ms exceeded.
Call log:
  - waiting for locator('//*[@id="ctl00_hldPage_grdMAWB_ctl02_lnkVTNoMAWBWise"]')
    - locator resolved to <input type="image" disabled="true" text="3753,3753," class="linkanchor" id="ctl00_hldPage_grdMAWB_ctl02_lnkVTNoMAWBWise" name="ctl00$hldPage$grdMAWB$ctl02$lnkVTNoMAWBWise" src="../Images/BIAL_Icon/icon_submit_disabled.png" onclick="javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl02$lnkVTNoMAWBWise", "", true, "", "", false, false))"/>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    329 × waiting for element to be visible, enabled and stable
        - element is not enabled
      - retrying click action
        - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - img [ref=e8]
    - generic [ref=e12]:
      - generic [ref=e13]:
        - generic [ref=e16]:
          - paragraph [ref=e17]: Mode
          - link "OutBound" [ref=e18] [cursor=pointer]:
            - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$btnOutBound", "", true, "", "", false, true))
          - link "InBound" [ref=e19] [cursor=pointer]:
            - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$btnInBound", "", true, "", "", false, true))
          - link "Admin" [ref=e20] [cursor=pointer]:
            - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$btnadmin", "", true, "", "", false, true))
        - list [ref=e22]:
          - listitem
          - listitem [ref=e23]:
            - link "CTO All Select Business Line" [ref=e24] [cursor=pointer]:
              - /url: "#"
              - strong [ref=e26]: CTO
              - text: All
              - img "Select Business Line" [ref=e27]
          - listitem
          - listitem [ref=e28]:
            - link "Branch BLUE DART EXPRESS LTD Select Branch" [ref=e29] [cursor=pointer]:
              - /url: "#"
              - text: Branch BLUE DART EXPRESS LTD
              - img "Select Branch" [ref=e30]
          - listitem
          - listitem [ref=e31]:
            - link "Business line Cargo Agent Select Business Line" [ref=e32] [cursor=pointer]:
              - /url: "#"
              - text: Business line Cargo Agent
              - img "Select Business Line" [ref=e33]
        - generic [ref=e35]:
          - list [ref=e37]:
            - listitem [ref=e38] [cursor=pointer]:
              - generic [ref=e39]:
                - img [ref=e40]
                - text: Support
            - listitem [ref=e41] [cursor=pointer]:
              - generic [ref=e42]:
                - img [ref=e43]
                - text: Help
            - listitem [ref=e44] [cursor=pointer]:
              - generic [ref=e45]:
                - img [ref=e46]
                - text: User Manual
          - generic [ref=e48]: Hi, BLU AAACB0446L
      - navigation [ref=e51]:
        - list [ref=e52] [cursor=pointer]:
          - listitem
          - listitem [ref=e53]:
            - link "Track and Trace" [ref=e54]:
              - /url: /BIAL_ACS_UAT/UI/TrackandTraceList.aspx
          - listitem [ref=e55]:
            - link "e-AWB" [ref=e56]:
              - /url: /BIAL_ACS_UAT/UI/FFMAWBNewDomestic.aspx#1000Export
          - listitem [ref=e57]:
            - link "Reports" [ref=e58]:
              - /url: /BIAL_ACS_UAT/UI/TransactionReport.aspx#25
      - generic [ref=e60]:
        - table:
          - rowgroup:
            - row:
              - cell
        - generic [ref=e63]:
          - heading "AWB List" [level=5] [ref=e66]
          - generic [ref=e68]:
            - option "All" [selected]
            - option "Active"
            - option "Completed"
        - generic [ref=e71]:
          - group [ref=e73]:
            - table [ref=e79]:
              - rowgroup [ref=e80]:
                - row "Job No. Submit AWB No. Submit AWB Date Submit Origin Dest. Carrier CTO NoP Gr. Wt. Unit AWB ASI TSP(Opt.) Vehicle Token e-Docket View Bag Details Send Manifest ACS Receipt Additional Charges SIR BTT Action" [ref=e81]:
                  - columnheader [ref=e82]
                  - columnheader "Job No. Submit" [ref=e83]:
                    - text: Job No.
                    - table [ref=e84]:
                      - rowgroup [ref=e85]:
                        - row "Submit" [ref=e86]:
                          - cell "Submit" [ref=e87]:
                            - button "Submit" [ref=e88] [cursor=pointer]
                          - cell [ref=e89]:
                            - textbox [ref=e90]
                          - cell
                  - columnheader "AWB No. Submit" [ref=e91]:
                    - text: AWB No.
                    - table [ref=e92]:
                      - rowgroup [ref=e93]:
                        - row "Submit" [ref=e94]:
                          - cell "Submit" [ref=e95]:
                            - button "Submit" [ref=e96] [cursor=pointer]
                          - cell [ref=e97]:
                            - textbox [ref=e98]
                          - cell
                  - columnheader "AWB Date Submit" [ref=e99]:
                    - text: AWB Date
                    - table [ref=e100]:
                      - rowgroup [ref=e101]:
                        - row "Submit" [ref=e102]:
                          - cell "Submit" [ref=e103]:
                            - button "Submit" [ref=e104] [cursor=pointer]
                          - cell [ref=e105]:
                            - textbox [ref=e106]
                          - cell
                  - columnheader "Origin" [ref=e107]
                  - columnheader "Dest." [ref=e108]
                  - columnheader "Carrier" [ref=e109]
                  - columnheader "CTO" [ref=e110]
                  - columnheader "NoP" [ref=e111]
                  - columnheader "Gr. Wt." [ref=e112]
                  - columnheader "Unit" [ref=e113]
                  - columnheader "AWB ASI" [ref=e114]
                  - columnheader "TSP(Opt.)" [ref=e115]
                  - columnheader "Vehicle Token" [ref=e116]
                  - columnheader "e-Docket" [ref=e117]
                  - columnheader "View Bag Details" [ref=e118]
                  - columnheader "Send Manifest" [ref=e119]
                  - columnheader "ACS Receipt" [ref=e120]
                  - columnheader "Additional Charges" [ref=e121]
                  - columnheader "SIR" [ref=e122]
                  - columnheader "BTT" [ref=e123]
                  - columnheader "Action" [ref=e124]
                - row "UNK-26071207 312-18800235 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs Action completed from ACS. Awaiting ACK. from CTO system Pending Submit e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e125]:
                  - cell [ref=e126]
                  - cell "UNK-26071207" [ref=e127]:
                    - generic [ref=e128] [cursor=pointer]: UNK-26071207
                  - cell "312-18800235" [ref=e129]:
                    - link "312-18800235" [ref=e130] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3753
                  - cell "12 Jul 2026" [ref=e131]
                  - cell "BLR" [ref=e132]
                  - cell "DEL" [ref=e133]
                  - cell "6E" [ref=e134]
                  - cell "MABPL" [ref=e135]
                  - cell "10" [ref=e136]:
                    - generic [ref=e137]: "10"
                  - cell "60.000" [ref=e138]:
                    - generic [ref=e139]: "60.000"
                  - cell "Kgs" [ref=e140]:
                    - generic [ref=e141]: Kgs
                  - cell "Action completed from ACS. Awaiting ACK. from CTO system" [ref=e142]:
                    - button "Action completed from ACS. Awaiting ACK. from CTO system" [ref=e144] [cursor=pointer]
                  - cell "Pending" [ref=e145]:
                    - button "Pending" [disabled] [ref=e146] [cursor=pointer]
                  - cell "Submit" [ref=e147]:
                    - button "Submit" [disabled] [ref=e148]
                  - cell "e-Docket Completed" [ref=e149]:
                    - button "e-Docket" [ref=e150] [cursor=pointer]
                    - button "Completed" [ref=e151] [cursor=pointer]
                  - cell "View Bag Details" [ref=e152]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e153]:
                    - button "Manifest" [ref=e155] [cursor=pointer]
                  - cell "View Receipt" [ref=e156]:
                    - button "View Receipt" [ref=e158] [cursor=pointer]
                  - cell "Additional Charges" [ref=e159]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e160]:
                    - button "Shipment Information Report" [disabled] [ref=e162]
                  - cell "Back to Town shipment details" [ref=e163]:
                    - generic [ref=e164]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e165]:
                    - link "Edit Master Air Waybill" [ref=e166] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3753&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e167]
                    - img "Copy Master Air Waybill" [ref=e169] [cursor=pointer]
                    - button "Delete Master Air Waybill" [ref=e170] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e171] [cursor=pointer]
                - row "UNK-26071206 312-12644726 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending Submit e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e172]:
                  - cell [ref=e173]
                  - cell "UNK-26071206" [ref=e174]:
                    - generic [ref=e175] [cursor=pointer]: UNK-26071206
                  - cell "312-12644726" [ref=e176]:
                    - link "312-12644726" [ref=e177] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3752
                  - cell "12 Jul 2026" [ref=e178]
                  - cell "BLR" [ref=e179]
                  - cell "DEL" [ref=e180]
                  - cell "6E" [ref=e181]
                  - cell "MABPL" [ref=e182]
                  - cell "10" [ref=e183]:
                    - generic [ref=e184]: "10"
                  - cell "60.000" [ref=e185]:
                    - generic [ref=e186]: "60.000"
                  - cell "Kgs" [ref=e187]:
                    - generic [ref=e188]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e189]:
                    - button "AWB ASI submitted Successfully" [ref=e191] [cursor=pointer]
                  - cell "Pending" [ref=e192]:
                    - button "Pending" [ref=e193] [cursor=pointer]
                  - cell "Submit" [ref=e194]:
                    - button "Submit" [ref=e195] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e196]:
                    - button "e-Docket" [ref=e197] [cursor=pointer]
                    - button "Completed" [ref=e198] [cursor=pointer]
                  - cell "View Bag Details" [ref=e199]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e200]:
                    - button "Manifest" [ref=e202] [cursor=pointer]
                  - cell "View Receipt" [ref=e203]:
                    - button "View Receipt" [ref=e205] [cursor=pointer]
                  - cell "Additional Charges" [ref=e206]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e207]:
                    - button "Shipment Information Report" [disabled] [ref=e209]
                  - cell "Back to Town shipment details" [ref=e210]:
                    - generic [ref=e211]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e212]:
                    - link "Edit Master Air Waybill" [ref=e213] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3752&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e214]
                    - img "Copy Master Air Waybill" [ref=e216] [cursor=pointer]
                    - button "Delete Master Air Waybill" [ref=e217] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e218] [cursor=pointer]
                - row "UNK-26071205 312-11841546 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607120003 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e219]:
                  - cell [ref=e220]
                  - cell "UNK-26071205" [ref=e221]:
                    - generic [ref=e222] [cursor=pointer]: UNK-26071205
                  - cell "312-11841546" [ref=e223]:
                    - link "312-11841546" [ref=e224] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3751
                  - cell "12 Jul 2026" [ref=e225]
                  - cell "BLR" [ref=e226]
                  - cell "DEL" [ref=e227]
                  - cell "6E" [ref=e228]
                  - cell "MABPL" [ref=e229]
                  - cell "10" [ref=e230]:
                    - generic [ref=e231]: "10"
                  - cell "60.000" [ref=e232]:
                    - generic [ref=e233]: "60.000"
                  - cell "Kgs" [ref=e234]:
                    - generic [ref=e235]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e236]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e238]
                  - cell "Pending" [ref=e239]:
                    - button "Pending" [disabled] [ref=e240] [cursor=pointer]
                  - cell "OBVT2607120003" [ref=e241]:
                    - button "OBVT2607120003" [ref=e242] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e243]:
                    - button "e-Docket" [ref=e244] [cursor=pointer]
                    - button "Completed" [ref=e245] [cursor=pointer]
                  - cell "View Bag Details" [ref=e246]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e247]:
                    - button "Manifest" [ref=e249] [cursor=pointer]
                  - cell "View Receipt" [ref=e250]:
                    - button "View Receipt" [ref=e252] [cursor=pointer]
                  - cell "Additional Charges" [ref=e253]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e254]:
                    - button "Shipment Information Report" [disabled] [ref=e256]
                  - cell "Back to Town shipment details" [ref=e257]:
                    - generic [ref=e258]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e259]:
                    - link "Edit Master Air Waybill" [ref=e260] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3751&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e261]
                    - img "Copy Master Air Waybill" [ref=e263] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e264] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e265] [cursor=pointer]
                - row "UNK-26071204 312-34456402 12 Jul 2026 BLR PAT 6E MABPL 22 220.000 Kgs AWB ASI submitted Successfully Pending Submit e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e266]:
                  - cell [ref=e267]
                  - cell "UNK-26071204" [ref=e268]:
                    - generic [ref=e269] [cursor=pointer]: UNK-26071204
                  - cell "312-34456402" [ref=e270]:
                    - link "312-34456402" [ref=e271] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3750
                  - cell "12 Jul 2026" [ref=e272]
                  - cell "BLR" [ref=e273]
                  - cell "PAT" [ref=e274]
                  - cell "6E" [ref=e275]
                  - cell "MABPL" [ref=e276]
                  - cell "22" [ref=e277]:
                    - generic [ref=e278]: "22"
                  - cell "220.000" [ref=e279]:
                    - generic [ref=e280]: "220.000"
                  - cell "Kgs" [ref=e281]:
                    - generic [ref=e282]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e283]:
                    - button "AWB ASI submitted Successfully" [ref=e285] [cursor=pointer]
                  - cell "Pending" [ref=e286]:
                    - button "Pending" [disabled] [ref=e287]
                  - cell "Submit" [ref=e288]:
                    - button "Submit" [disabled] [ref=e289]
                  - cell "e-Docket Document Submission Pending" [ref=e290]:
                    - button "e-Docket" [ref=e291] [cursor=pointer]
                    - button "Document Submission Pending" [ref=e292] [cursor=pointer]
                  - cell "View Bag Details" [ref=e293]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e294]:
                    - button "Manifest" [ref=e296] [cursor=pointer]
                  - cell "View Receipt" [ref=e297]:
                    - button "View Receipt" [ref=e299] [cursor=pointer]
                  - cell "Additional Charges" [ref=e300]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e301]:
                    - button "Shipment Information Report" [disabled] [ref=e303]
                  - cell "Back to Town shipment details" [ref=e304]:
                    - generic [ref=e305]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e306]:
                    - link "Edit Master Air Waybill" [ref=e307] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3750&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e308]
                    - img "Copy Master Air Waybill" [ref=e310] [cursor=pointer]
                    - button "Delete Master Air Waybill" [ref=e311] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e312] [cursor=pointer]
                - row "UNK-26071203 312-84384322 12 Jul 2026 BLR PAT 6E MABPL 22 220.000 Kgs AWB ASI submitted Successfully 753.000 Submit e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Can Not Delete Master Airwaybill QR Code Generation and Print" [ref=e313]:
                  - cell [ref=e314]
                  - cell "UNK-26071203" [ref=e315]:
                    - generic [ref=e316] [cursor=pointer]: UNK-26071203
                  - cell "312-84384322" [ref=e317]:
                    - link "312-84384322" [ref=e318] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3749
                  - cell "12 Jul 2026" [ref=e319]
                  - cell "BLR" [ref=e320]
                  - cell "PAT" [ref=e321]
                  - cell "6E" [ref=e322]
                  - cell "MABPL" [ref=e323]
                  - cell "22" [ref=e324]:
                    - generic [ref=e325]: "22"
                  - cell "220.000" [ref=e326]:
                    - generic [ref=e327]: "220.000"
                  - cell "Kgs" [ref=e328]:
                    - generic [ref=e329]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e330]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e332]
                  - cell "753.000" [ref=e333]:
                    - link "753.000" [ref=e334] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl06$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "Submit" [ref=e335]:
                    - button "Submit" [disabled] [ref=e336]
                  - cell "e-Docket Document Submission Pending" [ref=e337]:
                    - button "e-Docket" [ref=e338] [cursor=pointer]
                    - button "Document Submission Pending" [ref=e339] [cursor=pointer]
                  - cell "View Bag Details" [ref=e340]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e341]:
                    - button "Manifest" [ref=e343] [cursor=pointer]
                  - cell "View Receipt" [ref=e344]:
                    - button "View Receipt" [ref=e346] [cursor=pointer]
                  - cell "Additional Charges" [ref=e347]:
                    - button "Additional Charges" [ref=e348] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e349]:
                    - button "Shipment Information Report" [ref=e351] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e352]:
                    - generic [ref=e353]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Can Not Delete Master Airwaybill QR Code Generation and Print" [ref=e354]:
                    - img "Edit Master Air Waybill" [ref=e356]
                    - img "Copy Master Air Waybill" [ref=e358] [cursor=pointer]
                    - button "Can Not Delete Master Airwaybill" [disabled] [ref=e359] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e360] [cursor=pointer]
                - row "UNK-26071202 516-84384311 12 Jul 2026 BLR PAT QP MABPL 12 284.580 Kgs AWB ASI submitted Successfully 410.000 OBVT2607120001 e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e361]:
                  - cell [ref=e362]
                  - cell "UNK-26071202" [ref=e363]:
                    - generic [ref=e364] [cursor=pointer]: UNK-26071202
                  - cell "516-84384311" [ref=e365]:
                    - link "516-84384311" [ref=e366] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3748
                  - cell "12 Jul 2026" [ref=e367]
                  - cell "BLR" [ref=e368]
                  - cell "PAT" [ref=e369]
                  - cell "QP" [ref=e370]
                  - cell "MABPL" [ref=e371]
                  - cell "12" [ref=e372]:
                    - generic [ref=e373]: "12"
                  - cell "284.580" [ref=e374]:
                    - generic [ref=e375]: "284.580"
                  - cell "Kgs" [ref=e376]:
                    - generic [ref=e377]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e378]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e380]
                  - cell "410.000" [ref=e381]:
                    - link "410.000" [ref=e382] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl07$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607120001" [ref=e383]:
                    - button "OBVT2607120001" [ref=e384] [cursor=pointer]
                  - cell "e-Docket Document Submission Pending" [ref=e385]:
                    - button "e-Docket" [ref=e386] [cursor=pointer]
                    - button "Document Submission Pending" [ref=e387] [cursor=pointer]
                  - cell "View Bag Details" [ref=e388]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e389]:
                    - button "Manifest" [ref=e391] [cursor=pointer]
                  - cell "View Receipt" [ref=e392]:
                    - button "View Receipt" [ref=e394] [cursor=pointer]
                  - cell "Additional Charges" [ref=e395]:
                    - button "Additional Charges" [ref=e396] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e397]:
                    - button "Shipment Information Report" [ref=e399] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e400]:
                    - generic [ref=e401]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e402]:
                    - img "Edit Master Air Waybill" [ref=e404]
                    - img "Copy Master Air Waybill" [ref=e406] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e407] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e408] [cursor=pointer]
                - row "UNK-26071201 312-47047000 12 Jul 2026 BLR BOM 6E MABPL 20 200.000 Kgs AWB ASI submitted Successfully 375.000 OBVT2607120001 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e409]:
                  - cell [ref=e410]
                  - cell "UNK-26071201" [ref=e411]:
                    - generic [ref=e412] [cursor=pointer]: UNK-26071201
                  - cell "312-47047000" [ref=e413]:
                    - link "312-47047000" [ref=e414] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3747
                  - cell "12 Jul 2026" [ref=e415]
                  - cell "BLR" [ref=e416]
                  - cell "BOM" [ref=e417]
                  - cell "6E" [ref=e418]
                  - cell "MABPL" [ref=e419]
                  - cell "20" [ref=e420]:
                    - generic [ref=e421]: "20"
                  - cell "200.000" [ref=e422]:
                    - generic [ref=e423]: "200.000"
                  - cell "Kgs" [ref=e424]:
                    - generic [ref=e425]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e426]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e428]
                  - cell "375.000" [ref=e429]:
                    - link "375.000" [ref=e430] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl08$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607120001" [ref=e431]:
                    - button "OBVT2607120001" [ref=e432] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e433]:
                    - button "e-Docket" [ref=e434] [cursor=pointer]
                    - button "Completed" [ref=e435] [cursor=pointer]
                  - cell "View Bag Details" [ref=e436]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e437]:
                    - button "Manifest" [ref=e439] [cursor=pointer]
                  - cell "View Receipt" [ref=e440]:
                    - button "View Receipt" [ref=e442] [cursor=pointer]
                  - cell "Additional Charges" [ref=e443]:
                    - button "Additional Charges" [ref=e444] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e445]:
                    - button "Shipment Information Report" [ref=e447] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e448]:
                    - generic [ref=e449]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e450]:
                    - img "Edit Master Air Waybill" [ref=e452]
                    - img "Copy Master Air Waybill" [ref=e454] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e455] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e456] [cursor=pointer]
                - row "UNK-26071153 312-10478436 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607120002 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e457]:
                  - cell [ref=e458]
                  - cell "UNK-26071153" [ref=e459]:
                    - generic [ref=e460] [cursor=pointer]: UNK-26071153
                  - cell "312-10478436" [ref=e461]:
                    - link "312-10478436" [ref=e462] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3746
                  - cell "11 Jul 2026" [ref=e463]
                  - cell "BLR" [ref=e464]
                  - cell "DEL" [ref=e465]
                  - cell "6E" [ref=e466]
                  - cell "MABPL" [ref=e467]
                  - cell "10" [ref=e468]:
                    - generic [ref=e469]: "10"
                  - cell "60.000" [ref=e470]:
                    - generic [ref=e471]: "60.000"
                  - cell "Kgs" [ref=e472]:
                    - generic [ref=e473]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e474]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e476]
                  - cell "211.000" [ref=e477]:
                    - link "211.000" [ref=e478] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl09$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607120002" [ref=e479]:
                    - button "OBVT2607120002" [ref=e480] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e481]:
                    - button "e-Docket" [ref=e482] [cursor=pointer]
                    - button "Completed" [ref=e483] [cursor=pointer]
                  - cell "View Bag Details" [ref=e484]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e485]:
                    - button "Manifest" [ref=e487] [cursor=pointer]
                  - cell "View Receipt" [ref=e488]:
                    - button "View Receipt" [ref=e490] [cursor=pointer]
                  - cell "Additional Charges" [ref=e491]:
                    - button "Additional Charges" [ref=e492] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e493]:
                    - button "Shipment Information Report" [ref=e495] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e496]:
                    - generic [ref=e497]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e498]:
                    - img "Edit Master Air Waybill" [ref=e500]
                    - img "Copy Master Air Waybill" [ref=e502] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e503] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e504] [cursor=pointer]
                - row "UNK-26071152 312-12790562 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607110052 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e505]:
                  - cell [ref=e506]
                  - cell "UNK-26071152" [ref=e507]:
                    - generic [ref=e508] [cursor=pointer]: UNK-26071152
                  - cell "312-12790562" [ref=e509]:
                    - link "312-12790562" [ref=e510] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3745
                  - cell "11 Jul 2026" [ref=e511]
                  - cell "BLR" [ref=e512]
                  - cell "DEL" [ref=e513]
                  - cell "6E" [ref=e514]
                  - cell "MABPL" [ref=e515]
                  - cell "10" [ref=e516]:
                    - generic [ref=e517]: "10"
                  - cell "60.000" [ref=e518]:
                    - generic [ref=e519]: "60.000"
                  - cell "Kgs" [ref=e520]:
                    - generic [ref=e521]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e522]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e524]
                  - cell "211.000" [ref=e525]:
                    - link "211.000" [ref=e526] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl10$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607110052" [ref=e527]:
                    - button "OBVT2607110052" [ref=e528] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e529]:
                    - button "e-Docket" [ref=e530] [cursor=pointer]
                    - button "Completed" [ref=e531] [cursor=pointer]
                  - cell "View Bag Details" [ref=e532]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e533]:
                    - button "Manifest" [ref=e535] [cursor=pointer]
                  - cell "View Receipt" [ref=e536]:
                    - button "View Receipt" [ref=e538] [cursor=pointer]
                  - cell "Additional Charges" [ref=e539]:
                    - button "Additional Charges" [ref=e540] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e541]:
                    - button "Shipment Information Report" [ref=e543] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e544]:
                    - generic [ref=e545]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e546]:
                    - img "Edit Master Air Waybill" [ref=e548]
                    - img "Copy Master Air Waybill" [ref=e550] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e551] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e552] [cursor=pointer]
                - row "UNK-26071151 312-18576865 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607110051 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e553]:
                  - cell [ref=e554]
                  - cell "UNK-26071151" [ref=e555]:
                    - generic [ref=e556] [cursor=pointer]: UNK-26071151
                  - cell "312-18576865" [ref=e557]:
                    - link "312-18576865" [ref=e558] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3744
                  - cell "11 Jul 2026" [ref=e559]
                  - cell "BLR" [ref=e560]
                  - cell "DEL" [ref=e561]
                  - cell "6E" [ref=e562]
                  - cell "MABPL" [ref=e563]
                  - cell "10" [ref=e564]:
                    - generic [ref=e565]: "10"
                  - cell "60.000" [ref=e566]:
                    - generic [ref=e567]: "60.000"
                  - cell "Kgs" [ref=e568]:
                    - generic [ref=e569]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e570]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e572]
                  - cell "211.000" [ref=e573]:
                    - link "211.000" [ref=e574] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl11$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607110051" [ref=e575]:
                    - button "OBVT2607110051" [ref=e576] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e577]:
                    - button "e-Docket" [ref=e578] [cursor=pointer]
                    - button "Completed" [ref=e579] [cursor=pointer]
                  - cell "View Bag Details" [ref=e580]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e581]:
                    - button "Manifest" [ref=e583] [cursor=pointer]
                  - cell "View Receipt" [ref=e584]:
                    - button "View Receipt" [ref=e586] [cursor=pointer]
                  - cell "Additional Charges" [ref=e587]:
                    - button "Additional Charges" [ref=e588] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e589]:
                    - button "Shipment Information Report" [ref=e591] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e592]:
                    - generic [ref=e593]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e594]:
                    - img "Edit Master Air Waybill" [ref=e596]
                    - img "Copy Master Air Waybill" [ref=e598] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e599] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e600] [cursor=pointer]
                - row "UNK-26071150 312-15501964 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607110050 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e601]:
                  - cell [ref=e602]
                  - cell "UNK-26071150" [ref=e603]:
                    - generic [ref=e604] [cursor=pointer]: UNK-26071150
                  - cell "312-15501964" [ref=e605]:
                    - link "312-15501964" [ref=e606] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3743
                  - cell "11 Jul 2026" [ref=e607]
                  - cell "BLR" [ref=e608]
                  - cell "DEL" [ref=e609]
                  - cell "6E" [ref=e610]
                  - cell "MABPL" [ref=e611]
                  - cell "10" [ref=e612]:
                    - generic [ref=e613]: "10"
                  - cell "60.000" [ref=e614]:
                    - generic [ref=e615]: "60.000"
                  - cell "Kgs" [ref=e616]:
                    - generic [ref=e617]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e618]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e620]
                  - cell "Pending" [ref=e621]:
                    - button "Pending" [disabled] [ref=e622] [cursor=pointer]
                  - cell "OBVT2607110050" [ref=e623]:
                    - button "OBVT2607110050" [ref=e624] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e625]:
                    - button "e-Docket" [ref=e626] [cursor=pointer]
                    - button "Completed" [ref=e627] [cursor=pointer]
                  - cell "View Bag Details" [ref=e628]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e629]:
                    - button "Manifest" [ref=e631] [cursor=pointer]
                  - cell "View Receipt" [ref=e632]:
                    - button "View Receipt" [ref=e634] [cursor=pointer]
                  - cell "Additional Charges" [ref=e635]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e636]:
                    - button "Shipment Information Report" [disabled] [ref=e638]
                  - cell "Back to Town shipment details" [ref=e639]:
                    - generic [ref=e640]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e641]:
                    - link "Edit Master Air Waybill" [ref=e642] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3743&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e643]
                    - img "Copy Master Air Waybill" [ref=e645] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e646] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e647] [cursor=pointer]
                - row "UNK-26071149 312-10512121 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607110049 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e648]:
                  - cell [ref=e649]
                  - cell "UNK-26071149" [ref=e650]:
                    - generic [ref=e651] [cursor=pointer]: UNK-26071149
                  - cell "312-10512121" [ref=e652]:
                    - link "312-10512121" [ref=e653] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3742
                  - cell "11 Jul 2026" [ref=e654]
                  - cell "BLR" [ref=e655]
                  - cell "DEL" [ref=e656]
                  - cell "6E" [ref=e657]
                  - cell "MABPL" [ref=e658]
                  - cell "10" [ref=e659]:
                    - generic [ref=e660]: "10"
                  - cell "60.000" [ref=e661]:
                    - generic [ref=e662]: "60.000"
                  - cell "Kgs" [ref=e663]:
                    - generic [ref=e664]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e665]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e667]
                  - cell "Pending" [ref=e668]:
                    - button "Pending" [disabled] [ref=e669] [cursor=pointer]
                  - cell "OBVT2607110049" [ref=e670]:
                    - button "OBVT2607110049" [ref=e671] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e672]:
                    - button "e-Docket" [ref=e673] [cursor=pointer]
                    - button "Completed" [ref=e674] [cursor=pointer]
                  - cell "View Bag Details" [ref=e675]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e676]:
                    - button "Manifest" [ref=e678] [cursor=pointer]
                  - cell "View Receipt" [ref=e679]:
                    - button "View Receipt" [ref=e681] [cursor=pointer]
                  - cell "Additional Charges" [ref=e682]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e683]:
                    - button "Shipment Information Report" [disabled] [ref=e685]
                  - cell "Back to Town shipment details" [ref=e686]:
                    - generic [ref=e687]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e688]:
                    - link "Edit Master Air Waybill" [ref=e689] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3742&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e690]
                    - img "Copy Master Air Waybill" [ref=e692] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e693] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e694] [cursor=pointer]
                - row "UNK-26071148 312-19373874 11 Jul 2026 BLR DEL 6E MABPL 3 30.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607110047 e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e695]:
                  - cell [ref=e696]
                  - cell "UNK-26071148" [ref=e697]:
                    - generic [ref=e698] [cursor=pointer]: UNK-26071148
                  - cell "312-19373874" [ref=e699]:
                    - link "312-19373874" [ref=e700] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3741
                  - cell "11 Jul 2026" [ref=e701]
                  - cell "BLR" [ref=e702]
                  - cell "DEL" [ref=e703]
                  - cell "6E" [ref=e704]
                  - cell "MABPL" [ref=e705]
                  - cell "3" [ref=e706]:
                    - generic [ref=e707]: "3"
                  - cell "30.000" [ref=e708]:
                    - generic [ref=e709]: "30.000"
                  - cell "Kgs" [ref=e710]:
                    - generic [ref=e711]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e712]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e714]
                  - cell "211.000" [ref=e715]:
                    - link "211.000" [ref=e716] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl14$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607110047" [ref=e717]:
                    - button "OBVT2607110047" [ref=e718] [cursor=pointer]
                  - cell "e-Docket Document Submission Pending" [ref=e719]:
                    - button "e-Docket" [ref=e720] [cursor=pointer]
                    - button "Document Submission Pending" [ref=e721] [cursor=pointer]
                  - cell "View Bag Details" [ref=e722]:
                    - button "View Bag Details" [ref=e723] [cursor=pointer]
                  - cell "Manifest" [ref=e724]:
                    - button "Manifest" [ref=e726] [cursor=pointer]
                  - cell "View Receipt" [ref=e727]:
                    - button "View Receipt" [ref=e729] [cursor=pointer]
                  - cell "Additional Charges" [ref=e730]:
                    - button "Additional Charges" [ref=e731] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e732]:
                    - button "Shipment Information Report" [ref=e734] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e735]:
                    - generic [ref=e736]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e737]:
                    - img "Edit Master Air Waybill" [ref=e739]
                    - img "Copy Master Air Waybill" [ref=e741] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e742] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e743] [cursor=pointer]
                - row "UNK-26071147 312-12462590 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607110046 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e744]:
                  - cell [ref=e745]
                  - cell "UNK-26071147" [ref=e746]:
                    - generic [ref=e747] [cursor=pointer]: UNK-26071147
                  - cell "312-12462590" [ref=e748]:
                    - link "312-12462590" [ref=e749] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3740
                  - cell "11 Jul 2026" [ref=e750]
                  - cell "BLR" [ref=e751]
                  - cell "DEL" [ref=e752]
                  - cell "6E" [ref=e753]
                  - cell "MABPL" [ref=e754]
                  - cell "10" [ref=e755]:
                    - generic [ref=e756]: "10"
                  - cell "60.000" [ref=e757]:
                    - generic [ref=e758]: "60.000"
                  - cell "Kgs" [ref=e759]:
                    - generic [ref=e760]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e761]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e763]
                  - cell "Pending" [ref=e764]:
                    - button "Pending" [disabled] [ref=e765] [cursor=pointer]
                  - cell "OBVT2607110046" [ref=e766]:
                    - button "OBVT2607110046" [ref=e767] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e768]:
                    - button "e-Docket" [ref=e769] [cursor=pointer]
                    - button "Completed" [ref=e770] [cursor=pointer]
                  - cell "View Bag Details" [ref=e771]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e772]:
                    - button "Manifest" [ref=e774] [cursor=pointer]
                  - cell "View Receipt" [ref=e775]:
                    - button "View Receipt" [ref=e777] [cursor=pointer]
                  - cell "Additional Charges" [ref=e778]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e779]:
                    - button "Shipment Information Report" [disabled] [ref=e781]
                  - cell "Back to Town shipment details" [ref=e782]:
                    - generic [ref=e783]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e784]:
                    - link "Edit Master Air Waybill" [ref=e785] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3740&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e786]
                    - img "Copy Master Air Waybill" [ref=e788] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e789] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e790] [cursor=pointer]
                - row "UNK-26071146 312-56756733 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607110045 e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e791]:
                  - cell [ref=e792]
                  - cell "UNK-26071146" [ref=e793]:
                    - generic [ref=e794] [cursor=pointer]: UNK-26071146
                  - cell "312-56756733" [ref=e795]:
                    - link "312-56756733" [ref=e796] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3739
                  - cell "11 Jul 2026" [ref=e797]
                  - cell "BLR" [ref=e798]
                  - cell "DEL" [ref=e799]
                  - cell "6E" [ref=e800]
                  - cell "MABPL" [ref=e801]
                  - cell "10" [ref=e802]:
                    - generic [ref=e803]: "10"
                  - cell "60.000" [ref=e804]:
                    - generic [ref=e805]: "60.000"
                  - cell "Kgs" [ref=e806]:
                    - generic [ref=e807]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e808]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e810]
                  - cell "211.000" [ref=e811]:
                    - link "211.000" [ref=e812] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl16$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607110045" [ref=e813]:
                    - button "OBVT2607110045" [ref=e814] [cursor=pointer]
                  - cell "e-Docket Document Submission Pending" [ref=e815]:
                    - button "e-Docket" [ref=e816] [cursor=pointer]
                    - button "Document Submission Pending" [ref=e817] [cursor=pointer]
                  - cell "View Bag Details" [ref=e818]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e819]:
                    - button "Manifest" [ref=e821] [cursor=pointer]
                  - cell "View Receipt" [ref=e822]:
                    - button "View Receipt" [ref=e824] [cursor=pointer]
                  - cell "Additional Charges" [ref=e825]:
                    - button "Additional Charges" [ref=e826] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e827]:
                    - button "Shipment Information Report" [ref=e829] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e830]:
                    - generic [ref=e831]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e832]:
                    - img "Edit Master Air Waybill" [ref=e834]
                    - img "Copy Master Air Waybill" [ref=e836] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e837] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e838] [cursor=pointer]
                - row "Page 1 of 15 Go To Page Go Previous Previous | Next Next" [ref=e839]:
                  - cell "Page 1 of 15 Go To Page Go Previous Previous | Next Next" [ref=e840]:
                    - table [ref=e841]:
                      - rowgroup [ref=e842]:
                        - row "Page 1 of 15 Go To Page Go Previous Previous | Next Next" [ref=e843]:
                          - cell "Page 1 of 15" [ref=e844]
                          - cell "Go To Page Go Previous Previous | Next Next" [ref=e845]:
                            - table [ref=e846]:
                              - rowgroup [ref=e847]:
                                - row "Go To Page Go Previous Previous | Next Next" [ref=e848]:
                                  - cell "Go To Page" [ref=e849]
                                  - cell [ref=e850]
                                  - cell [ref=e851]:
                                    - textbox [ref=e852]
                                  - cell [ref=e853]
                                  - cell "Go" [ref=e854]:
                                    - button "Go" [ref=e855] [cursor=pointer]
                                  - cell [ref=e856]
                                  - cell
                                  - cell "Previous" [ref=e857]:
                                    - button "Previous" [disabled] [ref=e858]
                                  - cell [ref=e859]
                                  - cell "Previous" [ref=e860]
                                  - cell [ref=e861]
                                  - cell "|" [ref=e862]
                                  - cell [ref=e863]
                                  - cell "Next" [ref=e864]:
                                    - link "Next" [ref=e865] [cursor=pointer]:
                                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl18$BtnNext", "", true, "", "", false, true))
                                  - cell [ref=e866]
                                  - cell "Next" [ref=e867]:
                                    - button "Next" [ref=e868] [cursor=pointer]
                        - row [ref=e869]:
                          - cell [ref=e870]
          - generic [ref=e871]:
            - img [ref=e874]
            - generic [ref=e875]:
              - link "Generate Token" [ref=e878] [cursor=pointer]:
                - /url: javascript:void(0);
                - button "Generate Token" [ref=e880]
              - link [ref=e882] [cursor=pointer]:
                - /url: javascript:void(0);
    - generic [ref=e883]:
      - generic [ref=e884]: Powered by Kale Logistics Solutions
      - generic [ref=e885] [cursor=pointer]: Terms & Conditions
      - text: Current Version - V3.0.0.0
    - text: X X X X
  - status [ref=e886]
  - status [ref=e887]
  - status [ref=e888]
  - status [ref=e889]
  - status [ref=e890]
  - status [ref=e891]
  - text: X X X X
```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | 
  3   | import { BasePage } from "../BasePage";
  4   | import { test, expect } from '../../fixtures/pages.fixture';
  5   | 
  6   | 
  7   | export class ACSAwbListPage extends BasePage{
  8   | 
  9   |  
  10  |    readonly ASILink: Locator;
  11  |     readonly proceed: Locator;
  12  |     readonly yesButton: Locator;
  13  |     readonly okButton: Locator;
  14  |     readonly docketButton: Locator;
  15  |     readonly docTemplates: Locator;
  16  |     readonly uploadButton: Locator;
  17  |     readonly Upload: Locator;
  18  |     readonly chkRecord: Locator
  19  |     readonly Submit: Locator;
  20  |     readonly Ok: Locator;
  21  |     readonly VehToken: Locator;
  22  |     readonly txtBox1: Locator               
  23  |     readonly txtDriverLicNo: Locator;
  24  |     readonly txtDriverName: Locator
  25  |     readonly txtDriverMobNo: Locator;
  26  |     readonly txtAgentMobNo: Locator;
  27  |     readonly txtRemarks: Locator
  28  |     readonly GenerateToken: Locator;
  29  |     readonly OkButton: Locator;
  30  |     readonly CancelButton: Locator;
  31  |     readonly txtVehTokenNo: Locator;
  32  |     readonly logoutButton: Locator;
  33  |     readonly confirmLogoutButton: Locator;
  34  | 
  35  | 
  36  |      constructor(page: Page) {
  37  |     
  38  |             super(page);
  39  |         
  40  | 
  41  | 
  42  |    this.ASILink=page.locator('//*[@id="ctl00_hldPage_grdMAWB_ctl02_lnkASI"]');
  43  |    this.proceed = page.getByRole('button', { name: 'Proceed' });
  44  |    this.yesButton = page.getByRole('button', { name: 'Yes', exact: true });
  45  |    this.okButton = page.getByRole('button', { name: 'Ok', exact: true });
  46  |    this.docketButton = page.locator('#ctl00_hldPage_grdMAWB_ctl02_imgDocket');
  47  |   this.docTemplates=page.locator('#IframEdocket1').contentFrame().locator('#ctl00_hldPage_ddlistDocTemplates');
  48  |    this.uploadButton=page.locator('#IframEdocket1').contentFrame().locator('#ctl00_hldPage_fuctlUploadDocs');
  49  |    this.Upload =page.locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Upload' });
  50  |    this.chkRecord =page.locator('#IframEdocket1').contentFrame().locator('#ctl00_hldPage_rptCSDUploadedDocument_ctl01_chkRecord');
  51  |    this.Submit =page.locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Submit' });
  52  |    this.Ok =page.locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Ok' });
  53  |    this.VehToken =page.locator('//*[@id="ctl00_hldPage_grdMAWB_ctl02_lnkVTNoMAWBWise"]');
  54  |    this.txtBox1 =page.getByRole('textbox').nth(1);
  55  |    this.txtBox1 =page.getByRole('textbox').nth(1);
  56  |    this.txtDriverLicNo =page.locator('#txtDriverLicNo');
  57  |    this.txtDriverName =page.locator('#txtDriverName');
  58  |    this.txtDriverMobNo =page.locator('#txtDriverMobNo');
  59  |    this.txtAgentMobNo =page.locator('#txtAgentMobNo');
  60  |    this.txtRemarks =page.locator('#txtRemarks');
  61  |    this.GenerateToken =page.getByRole('button', { name: 'Generate Token' });
  62  |    this.OkButton =page.getByRole('button', { name: 'Ok', exact: true });
  63  |    this.CancelButton =page.getByRole('button', { name: 'Cancel', exact: true });
  64  |    this.txtVehTokenNo =page.locator("//*[@id='txtVehTokenNo']");
  65  | 
  66  | 
  67  |    //log out
  68  |    this.logoutButton = page.locator('//*[@class="menu"]');
  69  |    this.confirmLogoutButton = page.locator("//*[@id='ctl00_LinkButton6']");
  70  | 
  71  | 
  72  |      }
  73  | 
  74  |        async completeAWBProcess(awbData: any)  { 
  75  | 
  76  |             await this.page.waitForTimeout(500);
  77  |             await this.click(this.ASILink);
  78  |             await this.click(this.proceed);
  79  |             await this.click(this.yesButton);
  80  |             await this.click(this.okButton);
  81  |             await this.page.waitForTimeout(200);
  82  |             await this.click(this.docketButton);
  83  |             await this.docTemplates.selectOption('172');
  84  |             await this.page.waitForTimeout(500);
  85  |             await this.uploadButton.setInputFiles('src/data/pf claim.pdf');
  86  |             await this.page.waitForTimeout(200);
  87  |             await this.Upload.click();
  88  |             await this.chkRecord.waitFor({ state: 'visible' });
  89  |             await this.chkRecord.check();
  90  |             await this.Submit.click();
  91  |             await this.Ok.click();
  92  |             await this.page.reload();
  93  |             await this.page.waitForTimeout(1000);
> 94  |             await this.VehToken.click();
      |                                 ^ Error: locator.click: Test timeout of 180000ms exceeded.
  95  |            
  96  |             await this.txtDriverLicNo.fill(awbData.driverLicenseNo);
  97  |              await this.txtBox1.fill(awbData.driverName);
  98  |             await this.txtDriverName.fill(awbData.driverName);
  99  |             await this.txtDriverMobNo.fill(awbData.driverMobileNo);
  100 |             await this.txtAgentMobNo.fill(awbData.agentMobileNo);
  101 |             await this.txtRemarks.fill(awbData.remarks);
  102 |             await this.GenerateToken.click();
  103 |             await this.OkButton.click();
  104 |             await expect(this.CancelButton).toBeVisible();
  105 |             await this.CancelButton.click();
  106 | 
  107 |                             
  108 |            
  109 |        }
  110 | 
  111 |        async getVehicleToken() {
  112 |           await this.VehToken.click();
  113 |     const vehicleToken = await this.txtVehTokenNo.innerText();
  114 |     
  115 |     await this.page.screenshot({ path: 'screenshots/ACS_VT_Created.png' });
  116 |     console.log("Vehicle Token Successfully generated VT = : " + vehicleToken);
  117 | 
  118 |     return vehicleToken.trim();
  119 | 
  120 | 
  121 |   }
  122 | 
  123 |   async logout() {
  124 |     await this.logoutButton.click();
  125 |     await this.confirmLogoutButton.click();
  126 |    // await expect()
  127 |   }
  128 |       
  129 | }
```