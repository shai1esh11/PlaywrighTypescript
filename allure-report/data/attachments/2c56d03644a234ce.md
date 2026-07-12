# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\AWBFlow.spec.ts >> BIAL AWB End to End Flow
- Location: tests\e2e\AWBFlow.spec.ts:14:5

# Error details

```
Test timeout of 300000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 300000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'e-AWB' }) to be visible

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
                - row "UNK-26071210 312-12138206 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending Submit e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e125]:
                  - cell [ref=e126]
                  - cell "UNK-26071210" [ref=e127]:
                    - generic [ref=e128] [cursor=pointer]: UNK-26071210
                  - cell "312-12138206" [ref=e129]:
                    - link "312-12138206" [ref=e130] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3756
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
                  - cell "AWB ASI submitted Successfully" [ref=e142]:
                    - button "AWB ASI submitted Successfully" [ref=e144] [cursor=pointer]
                  - cell "Pending" [ref=e145]:
                    - button "Pending" [ref=e146] [cursor=pointer]
                  - cell "Submit" [ref=e147]:
                    - button "Submit" [ref=e148] [cursor=pointer]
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
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3756&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e167]
                    - img "Copy Master Air Waybill" [ref=e169] [cursor=pointer]
                    - button "Delete Master Air Waybill" [ref=e170] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e171] [cursor=pointer]
                - row "UNK-26071209 312-18661296 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607120005 e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e172]:
                  - cell [ref=e173]
                  - cell "UNK-26071209" [ref=e174]:
                    - generic [ref=e175] [cursor=pointer]: UNK-26071209
                  - cell "312-18661296" [ref=e176]:
                    - link "312-18661296" [ref=e177] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3755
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
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e191]
                  - cell "Pending" [ref=e192]:
                    - button "Pending" [disabled] [ref=e193] [cursor=pointer]
                  - cell "OBVT2607120005" [ref=e194]:
                    - button "OBVT2607120005" [ref=e195] [cursor=pointer]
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
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e212]:
                    - link "Edit Master Air Waybill" [ref=e213] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3755&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e214]
                    - img "Copy Master Air Waybill" [ref=e216] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e217] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e218] [cursor=pointer]
                - row "UNK-26071208 312-17915645 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending Submit e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e219]:
                  - cell [ref=e220]
                  - cell "UNK-26071208" [ref=e221]:
                    - generic [ref=e222] [cursor=pointer]: UNK-26071208
                  - cell "312-17915645" [ref=e223]:
                    - link "312-17915645" [ref=e224] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3754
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
                    - button "AWB ASI submitted Successfully" [ref=e238] [cursor=pointer]
                  - cell "Pending" [ref=e239]:
                    - button "Pending" [ref=e240] [cursor=pointer]
                  - cell "Submit" [ref=e241]:
                    - button "Submit" [ref=e242] [cursor=pointer]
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
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e259]:
                    - link "Edit Master Air Waybill" [ref=e260] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3754&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e261]
                    - img "Copy Master Air Waybill" [ref=e263] [cursor=pointer]
                    - button "Delete Master Air Waybill" [ref=e264] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e265] [cursor=pointer]
                - row "UNK-26071207 312-18800235 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607120004 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e266]:
                  - cell [ref=e267]
                  - cell "UNK-26071207" [ref=e268]:
                    - generic [ref=e269] [cursor=pointer]: UNK-26071207
                  - cell "312-18800235" [ref=e270]:
                    - link "312-18800235" [ref=e271] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3753
                  - cell "12 Jul 2026" [ref=e272]
                  - cell "BLR" [ref=e273]
                  - cell "DEL" [ref=e274]
                  - cell "6E" [ref=e275]
                  - cell "MABPL" [ref=e276]
                  - cell "10" [ref=e277]:
                    - generic [ref=e278]: "10"
                  - cell "60.000" [ref=e279]:
                    - generic [ref=e280]: "60.000"
                  - cell "Kgs" [ref=e281]:
                    - generic [ref=e282]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e283]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e285]
                  - cell "Pending" [ref=e286]:
                    - button "Pending" [disabled] [ref=e287] [cursor=pointer]
                  - cell "OBVT2607120004" [ref=e288]:
                    - button "OBVT2607120004" [ref=e289] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e290]:
                    - button "e-Docket" [ref=e291] [cursor=pointer]
                    - button "Completed" [ref=e292] [cursor=pointer]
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
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e306]:
                    - link "Edit Master Air Waybill" [ref=e307] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3753&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e308]
                    - img "Copy Master Air Waybill" [ref=e310] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e311] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e312] [cursor=pointer]
                - row "UNK-26071206 312-12644726 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending Submit e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e313]:
                  - cell [ref=e314]
                  - cell "UNK-26071206" [ref=e315]:
                    - generic [ref=e316] [cursor=pointer]: UNK-26071206
                  - cell "312-12644726" [ref=e317]:
                    - link "312-12644726" [ref=e318] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3752
                  - cell "12 Jul 2026" [ref=e319]
                  - cell "BLR" [ref=e320]
                  - cell "DEL" [ref=e321]
                  - cell "6E" [ref=e322]
                  - cell "MABPL" [ref=e323]
                  - cell "10" [ref=e324]:
                    - generic [ref=e325]: "10"
                  - cell "60.000" [ref=e326]:
                    - generic [ref=e327]: "60.000"
                  - cell "Kgs" [ref=e328]:
                    - generic [ref=e329]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e330]:
                    - button "AWB ASI submitted Successfully" [ref=e332] [cursor=pointer]
                  - cell "Pending" [ref=e333]:
                    - button "Pending" [ref=e334] [cursor=pointer]
                  - cell "Submit" [ref=e335]:
                    - button "Submit" [ref=e336] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e337]:
                    - button "e-Docket" [ref=e338] [cursor=pointer]
                    - button "Completed" [ref=e339] [cursor=pointer]
                  - cell "View Bag Details" [ref=e340]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e341]:
                    - button "Manifest" [ref=e343] [cursor=pointer]
                  - cell "View Receipt" [ref=e344]:
                    - button "View Receipt" [ref=e346] [cursor=pointer]
                  - cell "Additional Charges" [ref=e347]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e348]:
                    - button "Shipment Information Report" [disabled] [ref=e350]
                  - cell "Back to Town shipment details" [ref=e351]:
                    - generic [ref=e352]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e353]:
                    - link "Edit Master Air Waybill" [ref=e354] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3752&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e355]
                    - img "Copy Master Air Waybill" [ref=e357] [cursor=pointer]
                    - button "Delete Master Air Waybill" [ref=e358] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e359] [cursor=pointer]
                - row "UNK-26071205 312-11841546 12 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607120003 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e360]:
                  - cell [ref=e361]
                  - cell "UNK-26071205" [ref=e362]:
                    - generic [ref=e363] [cursor=pointer]: UNK-26071205
                  - cell "312-11841546" [ref=e364]:
                    - link "312-11841546" [ref=e365] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3751
                  - cell "12 Jul 2026" [ref=e366]
                  - cell "BLR" [ref=e367]
                  - cell "DEL" [ref=e368]
                  - cell "6E" [ref=e369]
                  - cell "MABPL" [ref=e370]
                  - cell "10" [ref=e371]:
                    - generic [ref=e372]: "10"
                  - cell "60.000" [ref=e373]:
                    - generic [ref=e374]: "60.000"
                  - cell "Kgs" [ref=e375]:
                    - generic [ref=e376]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e377]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e379]
                  - cell "Pending" [ref=e380]:
                    - button "Pending" [disabled] [ref=e381] [cursor=pointer]
                  - cell "OBVT2607120003" [ref=e382]:
                    - button "OBVT2607120003" [ref=e383] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e384]:
                    - button "e-Docket" [ref=e385] [cursor=pointer]
                    - button "Completed" [ref=e386] [cursor=pointer]
                  - cell "View Bag Details" [ref=e387]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e388]:
                    - button "Manifest" [ref=e390] [cursor=pointer]
                  - cell "View Receipt" [ref=e391]:
                    - button "View Receipt" [ref=e393] [cursor=pointer]
                  - cell "Additional Charges" [ref=e394]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e395]:
                    - button "Shipment Information Report" [disabled] [ref=e397]
                  - cell "Back to Town shipment details" [ref=e398]:
                    - generic [ref=e399]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e400]:
                    - link "Edit Master Air Waybill" [ref=e401] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3751&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e402]
                    - img "Copy Master Air Waybill" [ref=e404] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e405] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e406] [cursor=pointer]
                - row "UNK-26071204 312-34456402 12 Jul 2026 BLR PAT 6E MABPL 22 220.000 Kgs AWB ASI submitted Successfully Pending Submit e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e407]:
                  - cell [ref=e408]
                  - cell "UNK-26071204" [ref=e409]:
                    - generic [ref=e410] [cursor=pointer]: UNK-26071204
                  - cell "312-34456402" [ref=e411]:
                    - link "312-34456402" [ref=e412] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3750
                  - cell "12 Jul 2026" [ref=e413]
                  - cell "BLR" [ref=e414]
                  - cell "PAT" [ref=e415]
                  - cell "6E" [ref=e416]
                  - cell "MABPL" [ref=e417]
                  - cell "22" [ref=e418]:
                    - generic [ref=e419]: "22"
                  - cell "220.000" [ref=e420]:
                    - generic [ref=e421]: "220.000"
                  - cell "Kgs" [ref=e422]:
                    - generic [ref=e423]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e424]:
                    - button "AWB ASI submitted Successfully" [ref=e426] [cursor=pointer]
                  - cell "Pending" [ref=e427]:
                    - button "Pending" [disabled] [ref=e428]
                  - cell "Submit" [ref=e429]:
                    - button "Submit" [disabled] [ref=e430]
                  - cell "e-Docket Document Submission Pending" [ref=e431]:
                    - button "e-Docket" [ref=e432] [cursor=pointer]
                    - button "Document Submission Pending" [ref=e433] [cursor=pointer]
                  - cell "View Bag Details" [ref=e434]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e435]:
                    - button "Manifest" [ref=e437] [cursor=pointer]
                  - cell "View Receipt" [ref=e438]:
                    - button "View Receipt" [ref=e440] [cursor=pointer]
                  - cell "Additional Charges" [ref=e441]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e442]:
                    - button "Shipment Information Report" [disabled] [ref=e444]
                  - cell "Back to Town shipment details" [ref=e445]:
                    - generic [ref=e446]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Delete Master Air Waybill QR Code Generation and Print" [ref=e447]:
                    - link "Edit Master Air Waybill" [ref=e448] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3750&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e449]
                    - img "Copy Master Air Waybill" [ref=e451] [cursor=pointer]
                    - button "Delete Master Air Waybill" [ref=e452] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e453] [cursor=pointer]
                - row "UNK-26071203 312-84384322 12 Jul 2026 BLR PAT 6E MABPL 22 220.000 Kgs AWB ASI submitted Successfully 753.000 Submit e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Can Not Delete Master Airwaybill QR Code Generation and Print" [ref=e454]:
                  - cell [ref=e455]
                  - cell "UNK-26071203" [ref=e456]:
                    - generic [ref=e457] [cursor=pointer]: UNK-26071203
                  - cell "312-84384322" [ref=e458]:
                    - link "312-84384322" [ref=e459] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3749
                  - cell "12 Jul 2026" [ref=e460]
                  - cell "BLR" [ref=e461]
                  - cell "PAT" [ref=e462]
                  - cell "6E" [ref=e463]
                  - cell "MABPL" [ref=e464]
                  - cell "22" [ref=e465]:
                    - generic [ref=e466]: "22"
                  - cell "220.000" [ref=e467]:
                    - generic [ref=e468]: "220.000"
                  - cell "Kgs" [ref=e469]:
                    - generic [ref=e470]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e471]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e473]
                  - cell "753.000" [ref=e474]:
                    - link "753.000" [ref=e475] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl09$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "Submit" [ref=e476]:
                    - button "Submit" [disabled] [ref=e477]
                  - cell "e-Docket Document Submission Pending" [ref=e478]:
                    - button "e-Docket" [ref=e479] [cursor=pointer]
                    - button "Document Submission Pending" [ref=e480] [cursor=pointer]
                  - cell "View Bag Details" [ref=e481]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e482]:
                    - button "Manifest" [ref=e484] [cursor=pointer]
                  - cell "View Receipt" [ref=e485]:
                    - button "View Receipt" [ref=e487] [cursor=pointer]
                  - cell "Additional Charges" [ref=e488]:
                    - button "Additional Charges" [ref=e489] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e490]:
                    - button "Shipment Information Report" [ref=e492] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e493]:
                    - generic [ref=e494]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Can Not Delete Master Airwaybill QR Code Generation and Print" [ref=e495]:
                    - img "Edit Master Air Waybill" [ref=e497]
                    - img "Copy Master Air Waybill" [ref=e499] [cursor=pointer]
                    - button "Can Not Delete Master Airwaybill" [disabled] [ref=e500] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e501] [cursor=pointer]
                - row "UNK-26071202 516-84384311 12 Jul 2026 BLR PAT QP MABPL 12 284.580 Kgs AWB ASI submitted Successfully 410.000 OBVT2607120001 e-Docket Document Submission Pending View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e502]:
                  - cell [ref=e503]
                  - cell "UNK-26071202" [ref=e504]:
                    - generic [ref=e505] [cursor=pointer]: UNK-26071202
                  - cell "516-84384311" [ref=e506]:
                    - link "516-84384311" [ref=e507] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3748
                  - cell "12 Jul 2026" [ref=e508]
                  - cell "BLR" [ref=e509]
                  - cell "PAT" [ref=e510]
                  - cell "QP" [ref=e511]
                  - cell "MABPL" [ref=e512]
                  - cell "12" [ref=e513]:
                    - generic [ref=e514]: "12"
                  - cell "284.580" [ref=e515]:
                    - generic [ref=e516]: "284.580"
                  - cell "Kgs" [ref=e517]:
                    - generic [ref=e518]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e519]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e521]
                  - cell "410.000" [ref=e522]:
                    - link "410.000" [ref=e523] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl10$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607120001" [ref=e524]:
                    - button "OBVT2607120001" [ref=e525] [cursor=pointer]
                  - cell "e-Docket Document Submission Pending" [ref=e526]:
                    - button "e-Docket" [ref=e527] [cursor=pointer]
                    - button "Document Submission Pending" [ref=e528] [cursor=pointer]
                  - cell "View Bag Details" [ref=e529]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e530]:
                    - button "Manifest" [ref=e532] [cursor=pointer]
                  - cell "View Receipt" [ref=e533]:
                    - button "View Receipt" [ref=e535] [cursor=pointer]
                  - cell "Additional Charges" [ref=e536]:
                    - button "Additional Charges" [ref=e537] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e538]:
                    - button "Shipment Information Report" [ref=e540] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e541]:
                    - generic [ref=e542]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e543]:
                    - img "Edit Master Air Waybill" [ref=e545]
                    - img "Copy Master Air Waybill" [ref=e547] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e548] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e549] [cursor=pointer]
                - row "UNK-26071201 312-47047000 12 Jul 2026 BLR BOM 6E MABPL 20 200.000 Kgs AWB ASI submitted Successfully 375.000 OBVT2607120001 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e550]:
                  - cell [ref=e551]
                  - cell "UNK-26071201" [ref=e552]:
                    - generic [ref=e553] [cursor=pointer]: UNK-26071201
                  - cell "312-47047000" [ref=e554]:
                    - link "312-47047000" [ref=e555] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3747
                  - cell "12 Jul 2026" [ref=e556]
                  - cell "BLR" [ref=e557]
                  - cell "BOM" [ref=e558]
                  - cell "6E" [ref=e559]
                  - cell "MABPL" [ref=e560]
                  - cell "20" [ref=e561]:
                    - generic [ref=e562]: "20"
                  - cell "200.000" [ref=e563]:
                    - generic [ref=e564]: "200.000"
                  - cell "Kgs" [ref=e565]:
                    - generic [ref=e566]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e567]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e569]
                  - cell "375.000" [ref=e570]:
                    - link "375.000" [ref=e571] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl11$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607120001" [ref=e572]:
                    - button "OBVT2607120001" [ref=e573] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e574]:
                    - button "e-Docket" [ref=e575] [cursor=pointer]
                    - button "Completed" [ref=e576] [cursor=pointer]
                  - cell "View Bag Details" [ref=e577]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e578]:
                    - button "Manifest" [ref=e580] [cursor=pointer]
                  - cell "View Receipt" [ref=e581]:
                    - button "View Receipt" [ref=e583] [cursor=pointer]
                  - cell "Additional Charges" [ref=e584]:
                    - button "Additional Charges" [ref=e585] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e586]:
                    - button "Shipment Information Report" [ref=e588] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e589]:
                    - generic [ref=e590]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e591]:
                    - img "Edit Master Air Waybill" [ref=e593]
                    - img "Copy Master Air Waybill" [ref=e595] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e596] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e597] [cursor=pointer]
                - row "UNK-26071153 312-10478436 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607120002 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e598]:
                  - cell [ref=e599]
                  - cell "UNK-26071153" [ref=e600]:
                    - generic [ref=e601] [cursor=pointer]: UNK-26071153
                  - cell "312-10478436" [ref=e602]:
                    - link "312-10478436" [ref=e603] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3746
                  - cell "11 Jul 2026" [ref=e604]
                  - cell "BLR" [ref=e605]
                  - cell "DEL" [ref=e606]
                  - cell "6E" [ref=e607]
                  - cell "MABPL" [ref=e608]
                  - cell "10" [ref=e609]:
                    - generic [ref=e610]: "10"
                  - cell "60.000" [ref=e611]:
                    - generic [ref=e612]: "60.000"
                  - cell "Kgs" [ref=e613]:
                    - generic [ref=e614]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e615]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e617]
                  - cell "211.000" [ref=e618]:
                    - link "211.000" [ref=e619] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl12$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607120002" [ref=e620]:
                    - button "OBVT2607120002" [ref=e621] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e622]:
                    - button "e-Docket" [ref=e623] [cursor=pointer]
                    - button "Completed" [ref=e624] [cursor=pointer]
                  - cell "View Bag Details" [ref=e625]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e626]:
                    - button "Manifest" [ref=e628] [cursor=pointer]
                  - cell "View Receipt" [ref=e629]:
                    - button "View Receipt" [ref=e631] [cursor=pointer]
                  - cell "Additional Charges" [ref=e632]:
                    - button "Additional Charges" [ref=e633] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e634]:
                    - button "Shipment Information Report" [ref=e636] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e637]:
                    - generic [ref=e638]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e639]:
                    - img "Edit Master Air Waybill" [ref=e641]
                    - img "Copy Master Air Waybill" [ref=e643] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e644] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e645] [cursor=pointer]
                - row "UNK-26071152 312-12790562 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607110052 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e646]:
                  - cell [ref=e647]
                  - cell "UNK-26071152" [ref=e648]:
                    - generic [ref=e649] [cursor=pointer]: UNK-26071152
                  - cell "312-12790562" [ref=e650]:
                    - link "312-12790562" [ref=e651] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3745
                  - cell "11 Jul 2026" [ref=e652]
                  - cell "BLR" [ref=e653]
                  - cell "DEL" [ref=e654]
                  - cell "6E" [ref=e655]
                  - cell "MABPL" [ref=e656]
                  - cell "10" [ref=e657]:
                    - generic [ref=e658]: "10"
                  - cell "60.000" [ref=e659]:
                    - generic [ref=e660]: "60.000"
                  - cell "Kgs" [ref=e661]:
                    - generic [ref=e662]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e663]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e665]
                  - cell "211.000" [ref=e666]:
                    - link "211.000" [ref=e667] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl13$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607110052" [ref=e668]:
                    - button "OBVT2607110052" [ref=e669] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e670]:
                    - button "e-Docket" [ref=e671] [cursor=pointer]
                    - button "Completed" [ref=e672] [cursor=pointer]
                  - cell "View Bag Details" [ref=e673]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e674]:
                    - button "Manifest" [ref=e676] [cursor=pointer]
                  - cell "View Receipt" [ref=e677]:
                    - button "View Receipt" [ref=e679] [cursor=pointer]
                  - cell "Additional Charges" [ref=e680]:
                    - button "Additional Charges" [ref=e681] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e682]:
                    - button "Shipment Information Report" [ref=e684] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e685]:
                    - generic [ref=e686]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e687]:
                    - img "Edit Master Air Waybill" [ref=e689]
                    - img "Copy Master Air Waybill" [ref=e691] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e692] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e693] [cursor=pointer]
                - row "UNK-26071151 312-18576865 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully 211.000 OBVT2607110051 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e694]:
                  - cell [ref=e695]
                  - cell "UNK-26071151" [ref=e696]:
                    - generic [ref=e697] [cursor=pointer]: UNK-26071151
                  - cell "312-18576865" [ref=e698]:
                    - link "312-18576865" [ref=e699] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3744
                  - cell "11 Jul 2026" [ref=e700]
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
                  - cell "211.000" [ref=e714]:
                    - link "211.000" [ref=e715] [cursor=pointer]:
                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl14$lnkMAWBTSPAmount", "", true, "", "", false, true))
                  - cell "OBVT2607110051" [ref=e716]:
                    - button "OBVT2607110051" [ref=e717] [cursor=pointer]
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
                    - button "Additional Charges" [ref=e729] [cursor=pointer]
                  - cell "Shipment Information Report" [ref=e730]:
                    - button "Shipment Information Report" [ref=e732] [cursor=pointer]
                  - cell "Back to Town shipment details" [ref=e733]:
                    - generic [ref=e734]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e735]:
                    - img "Edit Master Air Waybill" [ref=e737]
                    - img "Copy Master Air Waybill" [ref=e739] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e740] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e741] [cursor=pointer]
                - row "UNK-26071150 312-15501964 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607110050 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e742]:
                  - cell [ref=e743]
                  - cell "UNK-26071150" [ref=e744]:
                    - generic [ref=e745] [cursor=pointer]: UNK-26071150
                  - cell "312-15501964" [ref=e746]:
                    - link "312-15501964" [ref=e747] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3743
                  - cell "11 Jul 2026" [ref=e748]
                  - cell "BLR" [ref=e749]
                  - cell "DEL" [ref=e750]
                  - cell "6E" [ref=e751]
                  - cell "MABPL" [ref=e752]
                  - cell "10" [ref=e753]:
                    - generic [ref=e754]: "10"
                  - cell "60.000" [ref=e755]:
                    - generic [ref=e756]: "60.000"
                  - cell "Kgs" [ref=e757]:
                    - generic [ref=e758]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e759]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e761]
                  - cell "Pending" [ref=e762]:
                    - button "Pending" [disabled] [ref=e763] [cursor=pointer]
                  - cell "OBVT2607110050" [ref=e764]:
                    - button "OBVT2607110050" [ref=e765] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e766]:
                    - button "e-Docket" [ref=e767] [cursor=pointer]
                    - button "Completed" [ref=e768] [cursor=pointer]
                  - cell "View Bag Details" [ref=e769]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e770]:
                    - button "Manifest" [ref=e772] [cursor=pointer]
                  - cell "View Receipt" [ref=e773]:
                    - button "View Receipt" [ref=e775] [cursor=pointer]
                  - cell "Additional Charges" [ref=e776]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e777]:
                    - button "Shipment Information Report" [disabled] [ref=e779]
                  - cell "Back to Town shipment details" [ref=e780]:
                    - generic [ref=e781]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e782]:
                    - link "Edit Master Air Waybill" [ref=e783] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3743&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e784]
                    - img "Copy Master Air Waybill" [ref=e786] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e787] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e788] [cursor=pointer]
                - row "UNK-26071149 312-10512121 11 Jul 2026 BLR DEL 6E MABPL 10 60.000 Kgs AWB ASI submitted Successfully Pending OBVT2607110049 e-Docket Completed View Bag Details Manifest View Receipt Additional Charges Shipment Information Report Back to Town shipment details Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e789]:
                  - cell [ref=e790]
                  - cell "UNK-26071149" [ref=e791]:
                    - generic [ref=e792] [cursor=pointer]: UNK-26071149
                  - cell "312-10512121" [ref=e793]:
                    - link "312-10512121" [ref=e794] [cursor=pointer]:
                      - /url: AWBView.aspx?awbid=3742
                  - cell "11 Jul 2026" [ref=e795]
                  - cell "BLR" [ref=e796]
                  - cell "DEL" [ref=e797]
                  - cell "6E" [ref=e798]
                  - cell "MABPL" [ref=e799]
                  - cell "10" [ref=e800]:
                    - generic [ref=e801]: "10"
                  - cell "60.000" [ref=e802]:
                    - generic [ref=e803]: "60.000"
                  - cell "Kgs" [ref=e804]:
                    - generic [ref=e805]: Kgs
                  - cell "AWB ASI submitted Successfully" [ref=e806]:
                    - button "AWB ASI submitted Successfully" [disabled] [ref=e808]
                  - cell "Pending" [ref=e809]:
                    - button "Pending" [disabled] [ref=e810] [cursor=pointer]
                  - cell "OBVT2607110049" [ref=e811]:
                    - button "OBVT2607110049" [ref=e812] [cursor=pointer]
                  - cell "e-Docket Completed" [ref=e813]:
                    - button "e-Docket" [ref=e814] [cursor=pointer]
                    - button "Completed" [ref=e815] [cursor=pointer]
                  - cell "View Bag Details" [ref=e816]:
                    - button "View Bag Details" [disabled]
                  - cell "Manifest" [ref=e817]:
                    - button "Manifest" [ref=e819] [cursor=pointer]
                  - cell "View Receipt" [ref=e820]:
                    - button "View Receipt" [ref=e822] [cursor=pointer]
                  - cell "Additional Charges" [ref=e823]:
                    - button "Additional Charges" [disabled]
                  - cell "Shipment Information Report" [ref=e824]:
                    - button "Shipment Information Report" [disabled] [ref=e826]
                  - cell "Back to Town shipment details" [ref=e827]:
                    - generic [ref=e828]:
                      - button "Back to Town shipment details" [disabled]
                  - cell "Edit Master Air Waybill Copy Master Air Waybill Cannot Delete Master Air Waybill QR Code Generation and Print" [ref=e829]:
                    - link "Edit Master Air Waybill" [ref=e830] [cursor=pointer]:
                      - /url: AWBCreateQuickASI.aspx?mode=edit&awbid=3742&operation=mawb
                      - img "Edit Master Air Waybill" [ref=e831]
                    - img "Copy Master Air Waybill" [ref=e833] [cursor=pointer]
                    - button "Cannot Delete Master Air Waybill" [disabled] [ref=e834] [cursor=pointer]
                    - button "QR Code Generation and Print" [ref=e835] [cursor=pointer]
                - row "Page 1 of 15 Go To Page Go Previous Previous | Next Next" [ref=e836]:
                  - cell "Page 1 of 15 Go To Page Go Previous Previous | Next Next" [ref=e837]:
                    - table [ref=e838]:
                      - rowgroup [ref=e839]:
                        - row "Page 1 of 15 Go To Page Go Previous Previous | Next Next" [ref=e840]:
                          - cell "Page 1 of 15" [ref=e841]
                          - cell "Go To Page Go Previous Previous | Next Next" [ref=e842]:
                            - table [ref=e843]:
                              - rowgroup [ref=e844]:
                                - row "Go To Page Go Previous Previous | Next Next" [ref=e845]:
                                  - cell "Go To Page" [ref=e846]
                                  - cell [ref=e847]
                                  - cell [ref=e848]:
                                    - textbox [ref=e849]
                                  - cell [ref=e850]
                                  - cell "Go" [ref=e851]:
                                    - button "Go" [ref=e852] [cursor=pointer]
                                  - cell [ref=e853]
                                  - cell
                                  - cell "Previous" [ref=e854]:
                                    - button "Previous" [disabled] [ref=e855]
                                  - cell [ref=e856]
                                  - cell "Previous" [ref=e857]
                                  - cell [ref=e858]
                                  - cell "|" [ref=e859]
                                  - cell [ref=e860]
                                  - cell "Next" [ref=e861]:
                                    - link "Next" [ref=e862] [cursor=pointer]:
                                      - /url: javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$hldPage$grdMAWB$ctl18$BtnNext", "", true, "", "", false, true))
                                  - cell [ref=e863]
                                  - cell "Next" [ref=e864]:
                                    - button "Next" [ref=e865] [cursor=pointer]
                        - row [ref=e866]:
                          - cell [ref=e867]
          - generic [ref=e868]:
            - img [ref=e871]
            - generic [ref=e872]:
              - link "Generate Token" [ref=e875] [cursor=pointer]:
                - /url: javascript:void(0);
                - button "Generate Token" [ref=e877]
              - link [ref=e879] [cursor=pointer]:
                - /url: javascript:void(0);
    - generic [ref=e880]:
      - generic [ref=e881]: Powered by Kale Logistics Solutions
      - generic [ref=e882] [cursor=pointer]: Terms & Conditions
      - text: Current Version - V3.0.0.0
    - text: X X X X
  - status [ref=e883]
  - status [ref=e884]
  - status [ref=e885]
  - status [ref=e886]
  - status [ref=e887]
  - status [ref=e888]
  - text: X X X X
```

# Test source

```ts
  1  | import { Locator } from '@playwright/test';
  2  | 
  3  | export class BrowserActions {
  4  | 
  5  |     static async click(locator: Locator) {
> 6  |         await locator.waitFor({ state: 'visible' });
     |                       ^ Error: locator.waitFor: Test timeout of 300000ms exceeded.
  7  |         await locator.scrollIntoViewIfNeeded();
  8  |         await locator.click();
  9  |     }
  10 | 
  11 |     static async doubleClick(locator: Locator) {
  12 |         await locator.waitFor({ state: 'visible' });
  13 |         await locator.dblclick();
  14 |     }
  15 | 
  16 |     static async fill(locator: Locator, value: string) {
  17 |         await locator.waitFor({ state: 'visible' });
  18 |         await locator.scrollIntoViewIfNeeded();
  19 |         await locator.fill(value);
  20 |     }
  21 | 
  22 |     static async getText(locator: Locator) {
  23 |         await locator.waitFor({ state: 'visible' });
  24 |         return await locator.textContent();
  25 |     }
  26 |      static async waitForVisible(locator:Locator){
  27 | 
  28 |         await locator.waitFor({
  29 |             state:'visible'
  30 |         });
  31 |     }
  32 |      static async selectOption(locator:Locator, value:string){
  33 |         await locator.waitFor({ state: 'visible' });
  34 |         await locator.selectOption({
  35 |             value:value});
  36 |         }
  37 | 
  38 |      static async scrollIntoElement(locator:Locator){
  39 |         await locator.waitFor({ state: 'visible' });
  40 |         await locator.scrollIntoViewIfNeeded();
  41 |     }
  42 | 
  43 |     static async overlayClick(locator: Locator) {
  44 |          await locator.waitFor({ state: 'visible' });
  45 |          await locator.scrollIntoViewIfNeeded();
  46 |     const page = locator.page();
  47 | 
  48 |     const overlay = page.locator('.ui-widget-overlay.ui-front');
  49 | 
  50 |     if (await overlay.count() > 0) {
  51 |         await overlay.waitFor({ state: 'hidden', timeout: 1000 }).catch(() => {});
  52 |     }
  53 | 
  54 |    
  55 |     
  56 |     await locator.click();
  57 | }
  58 | 
  59 |      
  60 |  static async EitherOrClick(locator:Locator, locator2:Locator){
  61 | 
  62 |     const success = locator;
  63 |     const error = locator2;
  64 | 
  65 | const result = await Promise.race([
  66 |   success.waitFor({ state: 'visible' }).then(() => 'success'),
  67 |   error.waitFor({ state: 'visible' }).then(() => 'error')
  68 | ]);
  69 | 
  70 | if (result === 'success') {
  71 |   console.log('Success flow');
  72 |   await locator.click();
  73 | } else {
  74 |   await locator2.click();
  75 | }
  76 | 
  77 |  }
  78 | 
  79 | }
```