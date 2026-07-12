# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\AWBFlow.spec.ts >> @e2e BIAL AWB End to End Flow
- Location: tests\e2e\AWBFlow.spec.ts:16:5

# Error details

```
Test timeout of 300000ms exceeded.
```

```
Error: locator.click: Test timeout of 300000ms exceeded.
Call log:
  - waiting for locator('#IframEdocket1').contentFrame().getByRole('button', { name: 'Submit' })
    - locator resolved to <input type="submit" value="Submit" disabled="disabled" id="ctl00_hldPage_btnSubmit" name="ctl00$hldPage$btnSubmit" class="aspNetDisabled GreenBGTheme blue-butn-disable"/>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    484 × waiting for element to be visible, enabled and stable
        - element is not enabled
      - retrying click action
        - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
      - generic:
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
                  - row "UNK-26071220 312-18407200 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs Submit Advance Shipment Info Pending Submit e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e125]:
                    - cell [ref=e126]
                    - cell "UNK-26071220" [ref=e127]:
                      - generic [ref=e128] [cursor=pointer]: UNK-26071220
                    - cell "312-18407200" [ref=e129]:
                      - link "312-18407200" [ref=e130] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3766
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
                    - cell "Submit Advance Shipment Info" [ref=e142]:
                      - button "Submit Advance Shipment Info" [ref=e144] [cursor=pointer]
                    - cell "Pending" [ref=e145]:
                      - button "Pending" [disabled] [ref=e146] [cursor=pointer]
                    - cell "Submit" [ref=e147]:
                      - button "Submit" [disabled] [ref=e148]
                    - cell "e-Docket Document Submission Pending" [ref=e149]:
                      - button "e-Docket" [ref=e150] [cursor=pointer]
                      - button "Document Submission Pending" [ref=e151] [cursor=pointer]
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
                      - img "Edit Master Air Waybill" [ref=e167]
                      - img "Copy Master Air Waybill" [ref=e169] [cursor=pointer]
                      - button "Delete Master Air Waybill" [ref=e170] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e171] [cursor=pointer]
                  - row "UNK-26071219 312-17834213 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs Action completed from ACS. Awaiting ACK. from CTO system Pending Submit e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e172]:
                    - cell [ref=e173]
                    - cell "UNK-26071219" [ref=e174]:
                      - generic [ref=e175] [cursor=pointer]: UNK-26071219
                    - cell "312-17834213" [ref=e176]:
                      - link "312-17834213" [ref=e177] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3765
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
                    - cell "Action completed from ACS. Awaiting ACK. from CTO system" [ref=e189]:
                      - button "Action completed from ACS. Awaiting ACK. from CTO system" [ref=e191] [cursor=pointer]
                    - cell "Pending" [ref=e192]:
                      - button "Pending" [disabled] [ref=e193] [cursor=pointer]
                    - cell "Submit" [ref=e194]:
                      - button "Submit" [disabled] [ref=e195]
                    - cell "e-Docket Document Submission Pending" [ref=e196]:
                      - button "e-Docket" [ref=e197] [cursor=pointer]
                      - button "Document Submission Pending" [ref=e198] [cursor=pointer]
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
                      - img "Edit Master Air Waybill" [ref=e214]
                      - img "Copy Master Air Waybill" [ref=e216] [cursor=pointer]
                      - button "Delete Master Air Waybill" [ref=e217] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e218] [cursor=pointer]
                  - row "UNK-26071218 312-18358200 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607120012 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e219]:
                    - cell [ref=e220]
                    - cell "UNK-26071218" [ref=e221]:
                      - generic [ref=e222] [cursor=pointer]: UNK-26071218
                    - cell "312-18358200" [ref=e223]:
                      - link "312-18358200" [ref=e224] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3764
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
                    - cell "211.000" [ref=e239]:
                      - link "211.000" [ref=e240] [cursor=pointer]:
                        - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl04$lnkMAWBTSPAmount", "", true, "", "", false, true))
                    - cell "OBVT2607120012" [ref=e241]:
                      - button "OBVT2607120012" [ref=e242] [cursor=pointer]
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
                      - button "Additional Charges" [ref=e254] [cursor=pointer]
                    - cell "Shipment Information Report" [ref=e255]:
                      - button "Shipment Information Report" [ref=e257] [cursor=pointer]
                    - cell "Back to Town shipment details" [ref=e258]:
                      - generic [ref=e259]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e260]:
                      - img "Edit Master Air Waybill" [ref=e262]
                      - img "Copy Master Air Waybill" [ref=e264] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e265] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e266] [cursor=pointer]
                  - row "UNK-26071217 312-15445894 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending Submit e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e267]:
                    - cell [ref=e268]
                    - cell "UNK-26071217" [ref=e269]:
                      - generic [ref=e270] [cursor=pointer]: UNK-26071217
                    - cell "312-15445894" [ref=e271]:
                      - link "312-15445894" [ref=e272] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3763
                    - cell "12 Jul 2026" [ref=e273]
                    - cell "BLR" [ref=e274]
                    - cell "DEL" [ref=e275]
                    - cell "6E" [ref=e276]
                    - cell "MABPL" [ref=e277]
                    - cell "10" [ref=e278]:
                      - generic [ref=e279]: "10"
                    - cell "60.000" [ref=e280]:
                      - generic [ref=e281]: "60.000"
                    - cell "Kgs" [ref=e282]:
                      - generic [ref=e283]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e284]:
                      - button "AWB ASI submitted Successfully" [ref=e286] [cursor=pointer]
                    - cell "Pending" [ref=e287]:
                      - button "Pending" [ref=e288] [cursor=pointer]
                    - cell "Submit" [ref=e289]:
                      - button "Submit" [ref=e290] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e291]:
                      - button "e-Docket" [ref=e292] [cursor=pointer]
                      - button "Completed" [ref=e293] [cursor=pointer]
                    - cell "View Bag Details" [ref=e294]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e295]:
                      - button "Manifest" [ref=e297] [cursor=pointer]
                    - cell "View Receipt" [ref=e298]:
                      - button "View Receipt" [ref=e300] [cursor=pointer]
                    - cell "Additional Charges" [ref=e301]:
                      - button "Additional Charges" [disabled]
                    - cell "Shipment Information Report" [ref=e302]:
                      - button "Shipment Information Report" [disabled] [ref=e304]
                    - cell "Back to Town shipment details" [ref=e305]:
                      - generic [ref=e306]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e307]:
                      - img "Edit Master Air Waybill" [ref=e309]
                      - img "Copy Master Air Waybill" [ref=e311] [cursor=pointer]
                      - button "Delete Master Air Waybill" [ref=e312] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e313] [cursor=pointer]
                  - row "UNK-26071216 312-16793486 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607120011 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e314]:
                    - cell [ref=e315]
                    - cell "UNK-26071216" [ref=e316]:
                      - generic [ref=e317] [cursor=pointer]: UNK-26071216
                    - cell "312-16793486" [ref=e318]:
                      - link "312-16793486" [ref=e319] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3762
                    - cell "12 Jul 2026" [ref=e320]
                    - cell "BLR" [ref=e321]
                    - cell "DEL" [ref=e322]
                    - cell "6E" [ref=e323]
                    - cell "MABPL" [ref=e324]
                    - cell "10" [ref=e325]:
                      - generic [ref=e326]: "10"
                    - cell "60.000" [ref=e327]:
                      - generic [ref=e328]: "60.000"
                    - cell "Kgs" [ref=e329]:
                      - generic [ref=e330]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e331]:
                      - button "AWB ASI submitted Successfully" [disabled] [ref=e333]
                    - cell "211.000" [ref=e334]:
                      - link "211.000" [ref=e335] [cursor=pointer]:
                        - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl06$lnkMAWBTSPAmount", "", true, "", "", false, true))
                    - cell "OBVT2607120011" [ref=e336]:
                      - button "OBVT2607120011" [ref=e337] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e338]:
                      - button "e-Docket" [ref=e339] [cursor=pointer]
                      - button "Completed" [ref=e340] [cursor=pointer]
                    - cell "View Bag Details" [ref=e341]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e342]:
                      - button "Manifest" [ref=e344] [cursor=pointer]
                    - cell "View Receipt" [ref=e345]:
                      - button "View Receipt" [ref=e347] [cursor=pointer]
                    - cell "Additional Charges" [ref=e348]:
                      - button "Additional Charges" [ref=e349] [cursor=pointer]
                    - cell "Shipment Information Report" [ref=e350]:
                      - button "Shipment Information Report" [ref=e352] [cursor=pointer]
                    - cell "Back to Town shipment details" [ref=e353]:
                      - generic [ref=e354]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e355]:
                      - img "Edit Master Air Waybill" [ref=e357]
                      - img "Copy Master Air Waybill" [ref=e359] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e360] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e361] [cursor=pointer]
                  - row "UNK-26071215 312-16007983 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607120010 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e362]:
                    - cell [ref=e363]
                    - cell "UNK-26071215" [ref=e364]:
                      - generic [ref=e365] [cursor=pointer]: UNK-26071215
                    - cell "312-16007983" [ref=e366]:
                      - link "312-16007983" [ref=e367] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3761
                    - cell "12 Jul 2026" [ref=e368]
                    - cell "BLR" [ref=e369]
                    - cell "DEL" [ref=e370]
                    - cell "6E" [ref=e371]
                    - cell "MABPL" [ref=e372]
                    - cell "10" [ref=e373]:
                      - generic [ref=e374]: "10"
                    - cell "60.000" [ref=e375]:
                      - generic [ref=e376]: "60.000"
                    - cell "Kgs" [ref=e377]:
                      - generic [ref=e378]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e379]:
                      - button "AWB ASI submitted Successfully" [disabled] [ref=e381]
                    - cell "211.000" [ref=e382]:
                      - link "211.000" [ref=e383] [cursor=pointer]:
                        - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl07$lnkMAWBTSPAmount", "", true, "", "", false, true))
                    - cell "OBVT2607120010" [ref=e384]:
                      - button "OBVT2607120010" [ref=e385] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e386]:
                      - button "e-Docket" [ref=e387] [cursor=pointer]
                      - button "Completed" [ref=e388] [cursor=pointer]
                    - cell "View Bag Details" [ref=e389]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e390]:
                      - button "Manifest" [ref=e392] [cursor=pointer]
                    - cell "View Receipt" [ref=e393]:
                      - button "View Receipt" [ref=e395] [cursor=pointer]
                    - cell "Additional Charges" [ref=e396]:
                      - button "Additional Charges" [ref=e397] [cursor=pointer]
                    - cell "Shipment Information Report" [ref=e398]:
                      - button "Shipment Information Report" [ref=e400] [cursor=pointer]
                    - cell "Back to Town shipment details" [ref=e401]:
                      - generic [ref=e402]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e403]:
                      - img "Edit Master Air Waybill" [ref=e405]
                      - img "Copy Master Air Waybill" [ref=e407] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e408] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e409] [cursor=pointer]
                  - row "UNK-26071214 312-14827610 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607120008 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e410]:
                    - cell [ref=e411]
                    - cell "UNK-26071214" [ref=e412]:
                      - generic [ref=e413] [cursor=pointer]: UNK-26071214
                    - cell "312-14827610" [ref=e414]:
                      - link "312-14827610" [ref=e415] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3760
                    - cell "12 Jul 2026" [ref=e416]
                    - cell "BLR" [ref=e417]
                    - cell "DEL" [ref=e418]
                    - cell "6E" [ref=e419]
                    - cell "MABPL" [ref=e420]
                    - cell "10" [ref=e421]:
                      - generic [ref=e422]: "10"
                    - cell "60.000" [ref=e423]:
                      - generic [ref=e424]: "60.000"
                    - cell "Kgs" [ref=e425]:
                      - generic [ref=e426]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e427]:
                      - button "AWB ASI submitted Successfully" [disabled] [ref=e429]
                    - cell "211.000" [ref=e430]:
                      - link "211.000" [ref=e431] [cursor=pointer]:
                        - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl08$lnkMAWBTSPAmount", "", true, "", "", false, true))
                    - cell "OBVT2607120008" [ref=e432]:
                      - button "OBVT2607120008" [ref=e433] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e434]:
                      - button "e-Docket" [ref=e435] [cursor=pointer]
                      - button "Completed" [ref=e436] [cursor=pointer]
                    - cell "View Bag Details" [ref=e437]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e438]:
                      - button "Manifest" [ref=e440] [cursor=pointer]
                    - cell "View Receipt" [ref=e441]:
                      - button "View Receipt" [ref=e443] [cursor=pointer]
                    - cell "Additional Charges" [ref=e444]:
                      - button "Additional Charges" [ref=e445] [cursor=pointer]
                    - cell "Shipment Information Report" [ref=e446]:
                      - button "Shipment Information Report" [ref=e448] [cursor=pointer]
                    - cell "Back to Town shipment details" [ref=e449]:
                      - generic [ref=e450]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e451]:
                      - img "Edit Master Air Waybill" [ref=e453]
                      - img "Copy Master Air Waybill" [ref=e455] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e456] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e457] [cursor=pointer]
                  - row "UNK-26071213 312-15468250 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607120009 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e458]:
                    - cell [ref=e459]
                    - cell "UNK-26071213" [ref=e460]:
                      - generic [ref=e461] [cursor=pointer]: UNK-26071213
                    - cell "312-15468250" [ref=e462]:
                      - link "312-15468250" [ref=e463] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3759
                    - cell "12 Jul 2026" [ref=e464]
                    - cell "BLR" [ref=e465]
                    - cell "DEL" [ref=e466]
                    - cell "6E" [ref=e467]
                    - cell "MABPL" [ref=e468]
                    - cell "10" [ref=e469]:
                      - generic [ref=e470]: "10"
                    - cell "60.000" [ref=e471]:
                      - generic [ref=e472]: "60.000"
                    - cell "Kgs" [ref=e473]:
                      - generic [ref=e474]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e475]:
                      - button "AWB ASI submitted Successfully" [disabled] [ref=e477]
                    - cell "Pending" [ref=e478]:
                      - button "Pending" [disabled] [ref=e479] [cursor=pointer]
                    - cell "OBVT2607120009" [ref=e480]:
                      - button "OBVT2607120009" [ref=e481] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e482]:
                      - button "e-Docket" [ref=e483] [cursor=pointer]
                      - button "Completed" [ref=e484] [cursor=pointer]
                    - cell "View Bag Details" [ref=e485]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e486]:
                      - button "Manifest" [ref=e488] [cursor=pointer]
                    - cell "View Receipt" [ref=e489]:
                      - button "View Receipt" [ref=e491] [cursor=pointer]
                    - cell "Additional Charges" [ref=e492]:
                      - button "Additional Charges" [disabled]
                    - cell "Shipment Information Report" [ref=e493]:
                      - button "Shipment Information Report" [disabled] [ref=e495]
                    - cell "Back to Town shipment details" [ref=e496]:
                      - generic [ref=e497]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e498]:
                      - img "Edit Master Air Waybill" [ref=e500]
                      - img "Copy Master Air Waybill" [ref=e502] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e503] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e504] [cursor=pointer]
                  - row "UNK-26071212 312-12757382 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607120007 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e505]:
                    - cell [ref=e506]
                    - cell "UNK-26071212" [ref=e507]:
                      - generic [ref=e508] [cursor=pointer]: UNK-26071212
                    - cell "312-12757382" [ref=e509]:
                      - link "312-12757382" [ref=e510] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3758
                    - cell "12 Jul 2026" [ref=e511]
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
                    - cell "Pending" [ref=e525]:
                      - button "Pending" [disabled] [ref=e526] [cursor=pointer]
                    - cell "OBVT2607120007" [ref=e527]:
                      - button "OBVT2607120007" [ref=e528] [cursor=pointer]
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
                      - button "Additional Charges" [disabled]
                    - cell "Shipment Information Report" [ref=e540]:
                      - button "Shipment Information Report" [disabled] [ref=e542]
                    - cell "Back to Town shipment details" [ref=e543]:
                      - generic [ref=e544]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e545]:
                      - img "Edit Master Air Waybill" [ref=e547]
                      - img "Copy Master Air Waybill" [ref=e549] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e550] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e551] [cursor=pointer]
                  - row "UNK-26071210 312-12138206 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607120006 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e552]:
                    - cell [ref=e553]
                    - cell "UNK-26071210" [ref=e554]:
                      - generic [ref=e555] [cursor=pointer]: UNK-26071210
                    - cell "312-12138206" [ref=e556]:
                      - link "312-12138206" [ref=e557] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3756
                    - cell "12 Jul 2026" [ref=e558]
                    - cell "BLR" [ref=e559]
                    - cell "DEL" [ref=e560]
                    - cell "6E" [ref=e561]
                    - cell "MABPL" [ref=e562]
                    - cell "10" [ref=e563]:
                      - generic [ref=e564]: "10"
                    - cell "60.000" [ref=e565]:
                      - generic [ref=e566]: "60.000"
                    - cell "Kgs" [ref=e567]:
                      - generic [ref=e568]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e569]:
                      - button "AWB ASI submitted Successfully" [disabled] [ref=e571]
                    - cell "211.000" [ref=e572]:
                      - link "211.000" [ref=e573] [cursor=pointer]:
                        - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl11$lnkMAWBTSPAmount", "", true, "", "", false, true))
                    - cell "OBVT2607120006" [ref=e574]:
                      - button "OBVT2607120006" [ref=e575] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e576]:
                      - button "e-Docket" [ref=e577] [cursor=pointer]
                      - button "Completed" [ref=e578] [cursor=pointer]
                    - cell "View Bag Details" [ref=e579]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e580]:
                      - button "Manifest" [ref=e582] [cursor=pointer]
                    - cell "View Receipt" [ref=e583]:
                      - button "View Receipt" [ref=e585] [cursor=pointer]
                    - cell "Additional Charges" [ref=e586]:
                      - button "Additional Charges" [ref=e587] [cursor=pointer]
                    - cell "Shipment Information Report" [ref=e588]:
                      - button "Shipment Information Report" [ref=e590] [cursor=pointer]
                    - cell "Back to Town shipment details" [ref=e591]:
                      - generic [ref=e592]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e593]:
                      - img "Edit Master Air Waybill" [ref=e595]
                      - img "Copy Master Air Waybill" [ref=e597] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e598] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e599] [cursor=pointer]
                  - row "UNK-26071209 312-18661296 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607120005 e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e600]:
                    - cell [ref=e601]
                    - cell "UNK-26071209" [ref=e602]:
                      - generic [ref=e603] [cursor=pointer]: UNK-26071209
                    - cell "312-18661296" [ref=e604]:
                      - link "312-18661296" [ref=e605] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3755
                    - cell "12 Jul 2026" [ref=e606]
                    - cell "BLR" [ref=e607]
                    - cell "DEL" [ref=e608]
                    - cell "6E" [ref=e609]
                    - cell "MABPL" [ref=e610]
                    - cell "10" [ref=e611]:
                      - generic [ref=e612]: "10"
                    - cell "60.000" [ref=e613]:
                      - generic [ref=e614]: "60.000"
                    - cell "Kgs" [ref=e615]:
                      - generic [ref=e616]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e617]:
                      - button "AWB ASI submitted Successfully" [disabled] [ref=e619]
                    - cell "Pending" [ref=e620]:
                      - button "Pending" [disabled] [ref=e621] [cursor=pointer]
                    - cell "OBVT2607120005" [ref=e622]:
                      - button "OBVT2607120005" [ref=e623] [cursor=pointer]
                    - cell "e-Docket Document Submission Pending" [ref=e624]:
                      - button "e-Docket" [ref=e625] [cursor=pointer]
                      - button "Document Submission Pending" [ref=e626] [cursor=pointer]
                    - cell "View Bag Details" [ref=e627]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e628]:
                      - button "Manifest" [ref=e630] [cursor=pointer]
                    - cell "View Receipt" [ref=e631]:
                      - button "View Receipt" [ref=e633] [cursor=pointer]
                    - cell "Additional Charges" [ref=e634]:
                      - button "Additional Charges" [disabled]
                    - cell "Shipment Information Report" [ref=e635]:
                      - button "Shipment Information Report" [disabled] [ref=e637]
                    - cell "Back to Town shipment details" [ref=e638]:
                      - generic [ref=e639]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e640]:
                      - img "Edit Master Air Waybill" [ref=e642]
                      - img "Copy Master Air Waybill" [ref=e644] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e645] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e646] [cursor=pointer]
                  - row "UNK-26071208 312-17915645 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending Submit e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e647]:
                    - cell [ref=e648]
                    - cell "UNK-26071208" [ref=e649]:
                      - generic [ref=e650] [cursor=pointer]: UNK-26071208
                    - cell "312-17915645" [ref=e651]:
                      - link "312-17915645" [ref=e652] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3754
                    - cell "12 Jul 2026" [ref=e653]
                    - cell "BLR" [ref=e654]
                    - cell "DEL" [ref=e655]
                    - cell "6E" [ref=e656]
                    - cell "MABPL" [ref=e657]
                    - cell "10" [ref=e658]:
                      - generic [ref=e659]: "10"
                    - cell "60.000" [ref=e660]:
                      - generic [ref=e661]: "60.000"
                    - cell "Kgs" [ref=e662]:
                      - generic [ref=e663]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e664]:
                      - button "AWB ASI submitted Successfully" [ref=e666] [cursor=pointer]
                    - cell "Pending" [ref=e667]:
                      - button "Pending" [ref=e668] [cursor=pointer]
                    - cell "Submit" [ref=e669]:
                      - button "Submit" [ref=e670] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e671]:
                      - button "e-Docket" [ref=e672] [cursor=pointer]
                      - button "Completed" [ref=e673] [cursor=pointer]
                    - cell "View Bag Details" [ref=e674]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e675]:
                      - button "Manifest" [ref=e677] [cursor=pointer]
                    - cell "View Receipt" [ref=e678]:
                      - button "View Receipt" [ref=e680] [cursor=pointer]
                    - cell "Additional Charges" [ref=e681]:
                      - button "Additional Charges" [disabled]
                    - cell "Shipment Information Report" [ref=e682]:
                      - button "Shipment Information Report" [disabled] [ref=e684]
                    - cell "Back to Town shipment details" [ref=e685]:
                      - generic [ref=e686]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e687]:
                      - img "Edit Master Air Waybill" [ref=e689]
                      - img "Copy Master Air Waybill" [ref=e691] [cursor=pointer]
                      - button "Delete Master Air Waybill" [ref=e692] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e693] [cursor=pointer]
                  - row "UNK-26071207 312-18800235 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607120004 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e694]:
                    - cell [ref=e695]
                    - cell "UNK-26071207" [ref=e696]:
                      - generic [ref=e697] [cursor=pointer]: UNK-26071207
                    - cell "312-18800235" [ref=e698]:
                      - link "312-18800235" [ref=e699] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3753
                    - cell "12 Jul 2026" [ref=e700]
                    - cell "BLR" [ref=e701]
                    - cell "DEL" [ref=e702]
                    - cell "6E" [ref=e703]
                    - cell "MABPL" [ref=e704]
                    - cell "10" [ref=e705]:
                      - generic [ref=e706]: "10"
                    - cell "60.000" [ref=e707]:
                      - generic [ref=e708]: "60.000"
                    - cell "Kgs" [ref=e709]:
                      - generic [ref=e710]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e711]:
                      - button "AWB ASI submitted Successfully" [disabled] [ref=e713]
                    - cell "Pending" [ref=e714]:
                      - button "Pending" [disabled] [ref=e715] [cursor=pointer]
                    - cell "OBVT2607120004" [ref=e716]:
                      - button "OBVT2607120004" [ref=e717] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e718]:
                      - button "e-Docket" [ref=e719] [cursor=pointer]
                      - button "Completed" [ref=e720] [cursor=pointer]
                    - cell "View Bag Details" [ref=e721]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e722]:
                      - button "Manifest" [ref=e724] [cursor=pointer]
                    - cell "View Receipt" [ref=e725]:
                      - button "View Receipt" [ref=e727] [cursor=pointer]
                    - cell "Additional Charges" [ref=e728]:
                      - button "Additional Charges" [disabled]
                    - cell "Shipment Information Report" [ref=e729]:
                      - button "Shipment Information Report" [disabled] [ref=e731]
                    - cell "Back to Town shipment details" [ref=e732]:
                      - generic [ref=e733]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e734]:
                      - img "Edit Master Air Waybill" [ref=e736]
                      - img "Copy Master Air Waybill" [ref=e738] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e739] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e740] [cursor=pointer]
                  - row "UNK-26071206 312-12644726 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending Submit e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e741]:
                    - cell [ref=e742]
                    - cell "UNK-26071206" [ref=e743]:
                      - generic [ref=e744] [cursor=pointer]: UNK-26071206
                    - cell "312-12644726" [ref=e745]:
                      - link "312-12644726" [ref=e746] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3752
                    - cell "12 Jul 2026" [ref=e747]
                    - cell "BLR" [ref=e748]
                    - cell "DEL" [ref=e749]
                    - cell "6E" [ref=e750]
                    - cell "MABPL" [ref=e751]
                    - cell "10" [ref=e752]:
                      - generic [ref=e753]: "10"
                    - cell "60.000" [ref=e754]:
                      - generic [ref=e755]: "60.000"
                    - cell "Kgs" [ref=e756]:
                      - generic [ref=e757]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e758]:
                      - button "AWB ASI submitted Successfully" [ref=e760] [cursor=pointer]
                    - cell "Pending" [ref=e761]:
                      - button "Pending" [ref=e762] [cursor=pointer]
                    - cell "Submit" [ref=e763]:
                      - button "Submit" [ref=e764] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e765]:
                      - button "e-Docket" [ref=e766] [cursor=pointer]
                      - button "Completed" [ref=e767] [cursor=pointer]
                    - cell "View Bag Details" [ref=e768]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e769]:
                      - button "Manifest" [ref=e771] [cursor=pointer]
                    - cell "View Receipt" [ref=e772]:
                      - button "View Receipt" [ref=e774] [cursor=pointer]
                    - cell "Additional Charges" [ref=e775]:
                      - button "Additional Charges" [disabled]
                    - cell "Shipment Information Report" [ref=e776]:
                      - button "Shipment Information Report" [disabled] [ref=e778]
                    - cell "Back to Town shipment details" [ref=e779]:
                      - generic [ref=e780]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e781]:
                      - img "Edit Master Air Waybill" [ref=e783]
                      - img "Copy Master Air Waybill" [ref=e785] [cursor=pointer]
                      - button "Delete Master Air Waybill" [ref=e786] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e787] [cursor=pointer]
                  - row "UNK-26071205 312-11841546 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607120003 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e788]:
                    - cell [ref=e789]
                    - cell "UNK-26071205" [ref=e790]:
                      - generic [ref=e791] [cursor=pointer]: UNK-26071205
                    - cell "312-11841546" [ref=e792]:
                      - link "312-11841546" [ref=e793] [cursor=pointer]:
                        - /url: AWBView.aspx?awbid=3751
                    - cell "12 Jul 2026" [ref=e794]
                    - cell "BLR" [ref=e795]
                    - cell "DEL" [ref=e796]
                    - cell "6E" [ref=e797]
                    - cell "MABPL" [ref=e798]
                    - cell "10" [ref=e799]:
                      - generic [ref=e800]: "10"
                    - cell "60.000" [ref=e801]:
                      - generic [ref=e802]: "60.000"
                    - cell "Kgs" [ref=e803]:
                      - generic [ref=e804]: Kgs
                    - cell "AWB ASI submitted Successfully" [ref=e805]:
                      - button "AWB ASI submitted Successfully" [disabled] [ref=e807]
                    - cell "Pending" [ref=e808]:
                      - button "Pending" [disabled] [ref=e809] [cursor=pointer]
                    - cell "OBVT2607120003" [ref=e810]:
                      - button "OBVT2607120003" [ref=e811] [cursor=pointer]
                    - cell "e-Docket Completed" [ref=e812]:
                      - button "e-Docket" [ref=e813] [cursor=pointer]
                      - button "Completed" [ref=e814] [cursor=pointer]
                    - cell "View Bag Details" [ref=e815]:
                      - button "View Bag Details" [disabled]
                    - cell "Manifest" [ref=e816]:
                      - button "Manifest" [ref=e818] [cursor=pointer]
                    - cell "View Receipt" [ref=e819]:
                      - button "View Receipt" [ref=e821] [cursor=pointer]
                    - cell "Additional Charges" [ref=e822]:
                      - button "Additional Charges" [disabled]
                    - cell "Shipment Information Report" [ref=e823]:
                      - button "Shipment Information Report" [disabled] [ref=e825]
                    - cell "Back to Town shipment details" [ref=e826]:
                      - generic [ref=e827]:
                        - button "Back to Town shipment details" [disabled]
                    - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e828]:
                      - img "Edit Master Air Waybill" [ref=e830]
                      - img "Copy Master Air Waybill" [ref=e832] [cursor=pointer]
                      - button "Cannot Delete Master Air Waybill" [disabled] [ref=e833] [cursor=pointer]
                      - button "QR Code Generation and Print" [ref=e834] [cursor=pointer]
                  - row "Page 1 of 16 Go To Page Go Previous Previous | Next Next" [ref=e835]:
                    - cell "Page 1 of 16 Go To Page Go Previous Previous | Next Next" [ref=e836]:
                      - table [ref=e837]:
                        - rowgroup [ref=e838]:
                          - row "Page 1 of 16 Go To Page Go Previous Previous | Next Next" [ref=e839]:
                            - cell "Page 1 of 16" [ref=e840]
                            - cell "Go To Page Go Previous Previous | Next Next" [ref=e841]:
                              - table [ref=e842]:
                                - rowgroup [ref=e843]:
                                  - row "Go To Page Go Previous Previous | Next Next" [ref=e844]:
                                    - cell "Go To Page" [ref=e845]
                                    - cell [ref=e846]
                                    - cell [ref=e847]:
                                      - textbox [ref=e848]
                                    - cell [ref=e849]
                                    - cell "Go" [ref=e850]:
                                      - button "Go" [ref=e851] [cursor=pointer]
                                    - cell [ref=e852]
                                    - cell
                                    - cell "Previous" [ref=e853]:
                                      - button "Previous" [disabled] [ref=e854]
                                    - cell [ref=e855]
                                    - cell "Previous" [ref=e856]
                                    - cell [ref=e857]
                                    - cell "|" [ref=e858]
                                    - cell [ref=e859]
                                    - cell "Next" [ref=e860]:
                                      - link "Next" [ref=e861] [cursor=pointer]:
                                        - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl18$BtnNext", "", true, "", "", false, true))
                                    - cell [ref=e862]
                                    - cell "Next" [ref=e863]:
                                      - button "Next" [ref=e864] [cursor=pointer]
                          - row [ref=e865]:
                            - cell [ref=e866]
            - generic [ref=e867]:
              - img [ref=e870]
              - generic [ref=e871]:
                - link "Generate Token" [ref=e874] [cursor=pointer]:
                  - /url: javascript:void(0);
                  - button "Generate Token" [ref=e876]
                - link [ref=e878] [cursor=pointer]:
                  - /url: javascript:void(0);
        - dialog [ref=e879]:
          - document [ref=e880]:
            - generic [ref=e881]:
              - generic [ref=e882]:
                - button "Close" [ref=e883] [cursor=pointer]: Close X
                - heading "e-Docket" [level=5] [ref=e884]
              - iframe [active] [ref=e886]:
                - generic [ref=f5e2]:
                  - generic [ref=f5e4]:
                    - generic [ref=f5e5]: "Instructions:"
                    - generic [ref=f5e6]: File size not to exceed 2MB
                    - generic [ref=f5e7]: ▪ Allowed formats-JPG,PDF,PNG
                    - generic [ref=f5e8]:
                      - generic [ref=f5e9]:
                        - table [ref=f5e10]:
                          - rowgroup [ref=f5e11]:
                            - row "-----Select Document Type----- Choose File -----Select Document Type----- Choose File -----Select Document Type----- Choose File -----Select Document Type----- Choose File -----Select Document Type----- Choose File" [ref=f5e12]:
                              - cell "-----Select Document Type----- Choose File -----Select Document Type----- Choose File -----Select Document Type----- Choose File -----Select Document Type----- Choose File -----Select Document Type----- Choose File" [ref=f5e13]:
                                - table [ref=f5e14]:
                                  - rowgroup [ref=f5e15]:
                                    - row "-----Select Document Type----- Choose File" [ref=f5e16]:
                                      - cell "-----Select Document Type-----" [ref=f5e17]:
                                        - combobox "Select document type" [ref=f5e18]:
                                          - option "-----Select Document Type-----" [selected]
                                          - option "Air Waybill (AWB)"
                                          - option "Cargo Manifest"
                                          - option "Cargo Security Declaration (CSD)"
                                          - option "Checklist"
                                          - option "Cremation Certificate"
                                          - option "Death Certificate"
                                          - option "Drug License copy"
                                          - option "Embalming Certificate"
                                          - option "Health Certificate from Veterinarian"
                                          - option "ID Proof"
                                          - option "Indemnity Form"
                                          - option "Instruction for Dispatch of Goods (IDG)"
                                          - option "Insurance Copy"
                                          - option "Lithium Battery Declaration"
                                          - option "Material Safety Data Sheet (MSDS)"
                                          - option "Non-Dangerous Goods Declaration"
                                          - option "Others"
                                          - option "Packing Certificate"
                                          - option "Packing List"
                                          - option "Proforma Invoice"
                                          - option "Shipper’s Declaration for Dangerous Goods (DGD)"
                                          - option "Tax Invoice"
                                          - option "Temperature Declaration (if temp sensitive)"
                                          - option "Test Report (UN38.3)"
                                          - option "Vaccination Records"
                                          - option "Weight Slip"
                                      - cell "Choose File" [ref=f5e19]:
                                        - button "Choose File" [ref=f5e20] [cursor=pointer]
                                      - cell [ref=f5e21]
                                    - row "-----Select Document Type----- Choose File" [ref=f5e22]:
                                      - cell "-----Select Document Type-----" [ref=f5e23]:
                                        - combobox "Select document type" [ref=f5e24]:
                                          - option "-----Select Document Type-----" [selected]
                                          - option "Air Waybill (AWB)"
                                          - option "Cargo Manifest"
                                          - option "Cargo Security Declaration (CSD)"
                                          - option "Checklist"
                                          - option "Cremation Certificate"
                                          - option "Death Certificate"
                                          - option "Drug License copy"
                                          - option "Embalming Certificate"
                                          - option "Health Certificate from Veterinarian"
                                          - option "ID Proof"
                                          - option "Indemnity Form"
                                          - option "Instruction for Dispatch of Goods (IDG)"
                                          - option "Insurance Copy"
                                          - option "Lithium Battery Declaration"
                                          - option "Material Safety Data Sheet (MSDS)"
                                          - option "Non-Dangerous Goods Declaration"
                                          - option "Others"
                                          - option "Packing Certificate"
                                          - option "Packing List"
                                          - option "Proforma Invoice"
                                          - option "Shipper’s Declaration for Dangerous Goods (DGD)"
                                          - option "Tax Invoice"
                                          - option "Temperature Declaration (if temp sensitive)"
                                          - option "Test Report (UN38.3)"
                                          - option "Vaccination Records"
                                          - option "Weight Slip"
                                      - cell "Choose File" [ref=f5e25]:
                                        - button "Choose File" [ref=f5e26] [cursor=pointer]
                                      - cell [ref=f5e27]
                                    - row "-----Select Document Type----- Choose File" [ref=f5e28]:
                                      - cell "-----Select Document Type-----" [ref=f5e29]:
                                        - combobox "Select document type" [ref=f5e30]:
                                          - option "-----Select Document Type-----" [selected]
                                          - option "Air Waybill (AWB)"
                                          - option "Cargo Manifest"
                                          - option "Cargo Security Declaration (CSD)"
                                          - option "Checklist"
                                          - option "Cremation Certificate"
                                          - option "Death Certificate"
                                          - option "Drug License copy"
                                          - option "Embalming Certificate"
                                          - option "Health Certificate from Veterinarian"
                                          - option "ID Proof"
                                          - option "Indemnity Form"
                                          - option "Instruction for Dispatch of Goods (IDG)"
                                          - option "Insurance Copy"
                                          - option "Lithium Battery Declaration"
                                          - option "Material Safety Data Sheet (MSDS)"
                                          - option "Non-Dangerous Goods Declaration"
                                          - option "Others"
                                          - option "Packing Certificate"
                                          - option "Packing List"
                                          - option "Proforma Invoice"
                                          - option "Shipper’s Declaration for Dangerous Goods (DGD)"
                                          - option "Tax Invoice"
                                          - option "Temperature Declaration (if temp sensitive)"
                                          - option "Test Report (UN38.3)"
                                          - option "Vaccination Records"
                                          - option "Weight Slip"
                                      - cell "Choose File" [ref=f5e31]:
                                        - button "Choose File" [ref=f5e32] [cursor=pointer]
                                      - cell [ref=f5e33]
                                    - row "-----Select Document Type----- Choose File" [ref=f5e34]:
                                      - cell "-----Select Document Type-----" [ref=f5e35]:
                                        - combobox "Select document type" [ref=f5e36]:
                                          - option "-----Select Document Type-----" [selected]
                                          - option "Air Waybill (AWB)"
                                          - option "Cargo Manifest"
                                          - option "Cargo Security Declaration (CSD)"
                                          - option "Checklist"
                                          - option "Cremation Certificate"
                                          - option "Death Certificate"
                                          - option "Drug License copy"
                                          - option "Embalming Certificate"
                                          - option "Health Certificate from Veterinarian"
                                          - option "ID Proof"
                                          - option "Indemnity Form"
                                          - option "Instruction for Dispatch of Goods (IDG)"
                                          - option "Insurance Copy"
                                          - option "Lithium Battery Declaration"
                                          - option "Material Safety Data Sheet (MSDS)"
                                          - option "Non-Dangerous Goods Declaration"
                                          - option "Others"
                                          - option "Packing Certificate"
                                          - option "Packing List"
                                          - option "Proforma Invoice"
                                          - option "Shipper’s Declaration for Dangerous Goods (DGD)"
                                          - option "Tax Invoice"
                                          - option "Temperature Declaration (if temp sensitive)"
                                          - option "Test Report (UN38.3)"
                                          - option "Vaccination Records"
                                          - option "Weight Slip"
                                      - cell "Choose File" [ref=f5e37]:
                                        - button "Choose File" [ref=f5e38] [cursor=pointer]
                                      - cell [ref=f5e39]
                                    - row "-----Select Document Type----- Choose File" [ref=f5e40]:
                                      - cell "-----Select Document Type-----" [ref=f5e41]:
                                        - combobox "Select document type" [ref=f5e42]:
                                          - option "-----Select Document Type-----" [selected]
                                          - option "Air Waybill (AWB)"
                                          - option "Cargo Manifest"
                                          - option "Cargo Security Declaration (CSD)"
                                          - option "Checklist"
                                          - option "Cremation Certificate"
                                          - option "Death Certificate"
                                          - option "Drug License copy"
                                          - option "Embalming Certificate"
                                          - option "Health Certificate from Veterinarian"
                                          - option "ID Proof"
                                          - option "Indemnity Form"
                                          - option "Instruction for Dispatch of Goods (IDG)"
                                          - option "Insurance Copy"
                                          - option "Lithium Battery Declaration"
                                          - option "Material Safety Data Sheet (MSDS)"
                                          - option "Non-Dangerous Goods Declaration"
                                          - option "Others"
                                          - option "Packing Certificate"
                                          - option "Packing List"
                                          - option "Proforma Invoice"
                                          - option "Shipper’s Declaration for Dangerous Goods (DGD)"
                                          - option "Tax Invoice"
                                          - option "Temperature Declaration (if temp sensitive)"
                                          - option "Test Report (UN38.3)"
                                          - option "Vaccination Records"
                                          - option "Weight Slip"
                                      - cell "Choose File" [ref=f5e43]:
                                        - button "Choose File" [ref=f5e44] [cursor=pointer]
                                      - cell [ref=f5e45]
                        - table [ref=f5e46]:
                          - rowgroup [ref=f5e47]:
                            - row "Clear Upload" [ref=f5e48]:
                              - cell "Clear Upload" [ref=f5e49]:
                                - button "Clear" [ref=f5e52] [cursor=pointer]
                                - button "Upload" [ref=f5e55] [cursor=pointer]
                      - table [ref=f5e57]:
                        - rowgroup [ref=f5e58]:
                          - row:
                            - cell
                          - row "Document Name Document Template Created Date Doc Status Doc Remarks Actions pf_claim.pdf Cargo Manifest 12 Jul 2026 Document submission Pending Delete document" [ref=f5e59]:
                            - cell "Document Name Document Template Created Date Doc Status Doc Remarks Actions pf_claim.pdf Cargo Manifest 12 Jul 2026 Document submission Pending Delete document" [ref=f5e60]:
                              - table [ref=f5e63]:
                                - rowgroup [ref=f5e64]:
                                  - row "Document Name Document Template Created Date Doc Status Doc Remarks Actions" [ref=f5e65]:
                                    - cell [ref=f5e66]:
                                      - checkbox [ref=f5e67] [cursor=pointer]
                                    - cell "Document Name" [ref=f5e68]
                                    - cell "Document Template" [ref=f5e69]
                                    - cell "Created Date" [ref=f5e70]
                                    - cell "Doc Status" [ref=f5e71]
                                    - cell "Doc Remarks" [ref=f5e72]
                                    - cell "Actions" [ref=f5e73]
                                  - row "pf_claim.pdf Cargo Manifest 12 Jul 2026 Document submission Pending Delete document" [ref=f5e74]:
                                    - cell [ref=f5e75]:
                                      - checkbox [checked] [active] [ref=f5e76]
                                    - cell "pf_claim.pdf" [ref=f5e77]:
                                      - link "pf_claim.pdf" [ref=f5e78] [cursor=pointer]:
                                        - /url: javascript:__doPostBack('ctl00$hldPage$rptCSDUploadedDocument$ctl01$lnkDoc','')
                                    - cell "Cargo Manifest" [ref=f5e79]
                                    - cell "12 Jul 2026" [ref=f5e80]
                                    - cell "Document submission Pending" [ref=f5e81]:
                                      - button "Document submission Pending" [ref=f5e82] [cursor=pointer]
                                    - cell [ref=f5e83]
                                    - cell "Delete document" [ref=f5e84]:
                                      - button "Delete document" [ref=f5e85] [cursor=pointer]
                          - row "Close Submit" [ref=f5e86]:
                            - cell "Close Submit" [ref=f5e87]:
                              - generic [ref=f5e89]:
                                - button "Close" [ref=f5e90] [cursor=pointer]
                                - button "Submit" [disabled] [ref=f5e91]
                  - text: X X
    - generic [ref=e888]:
      - generic [ref=e889]: Powered by Kale Logistics Solutions
      - generic [ref=e890] [cursor=pointer]: Terms & Conditions
      - text: Current Version - V3.0.0.0
    - text: X X X X
  - status [ref=e891]
  - status [ref=e892]
  - status [ref=e893]
  - status [ref=e894]
  - status [ref=e895]
  - status [ref=e896]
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
> 90  |             await this.Submit.click();
      |                               ^ Error: locator.click: Test timeout of 300000ms exceeded.
  91  |             await this.Ok.click();
  92  |             await this.page.reload();
  93  |             await this.page.waitForTimeout(1000);
  94  |             await this.VehToken.click();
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