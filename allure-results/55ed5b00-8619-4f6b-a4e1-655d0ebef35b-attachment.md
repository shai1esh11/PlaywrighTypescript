# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\AWBFlow.spec.ts >> BIAL AWB End to End Flow
- Location: tests\e2e\AWBFlow.spec.ts:14:5

# Error details

```
Error: locator.scrollIntoViewIfNeeded: Element is not attached to the DOM
Call log:
  - attempting scroll into view action
    - waiting for element to be stable

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - table [ref=e4]:
    - rowgroup [ref=e5]:
      - row "Ground Handling System Welcome KALE | Home | Support | Search | Change Password | Logout" [ref=e6]:
        - cell "Ground Handling System" [ref=e7]:
          - img "Ground Handling System" [ref=e8]
        - cell "Welcome KALE | Home | Support | Search | Change Password | Logout" [ref=e9]:
          - table [ref=e10]:
            - rowgroup [ref=e11]:
              - row [ref=e12]:
                - cell [ref=e13]
                - cell [ref=e14]
              - row "Welcome KALE | Home | Support | Search | Change Password | Logout" [ref=e15]:
                - cell "Welcome KALE |" [ref=e16]:
                  - text: Welcome
                  - strong [ref=e17]: KALE
                  - text: "|"
                  - strong
                - cell "Home | Support | Search | Change Password | Logout" [ref=e18]:
                  - link "Home" [ref=e19] [cursor=pointer]:
                    - /url: javascript:__doPostBack('customerHeader1$uxlnkbtnHome','')
                  - text: "|"
                  - link "Support" [ref=e20] [cursor=pointer]:
                    - /url: javascript:__doPostBack('customerHeader1$uxlnkbtnSupport','')
                  - text: "| Search |"
                  - link "Change Password" [ref=e21] [cursor=pointer]:
                    - /url: javascript:__doPostBack('customerHeader1$uxlnkbtnchangepassword','')
                  - text: "|"
                  - link "Logout" [ref=e22] [cursor=pointer]:
                    - /url: javascript:__doPostBack('customerHeader1$uxlnkbtnlogout','')
  - generic:
    - link "Green":
      - /url: "?thm=green"
    - link "Blue":
      - /url: "?thm=blue"
    - link "Orange":
      - /url: "?thm=orange"
    - link "Grey":
      - /url: "?thm=gray"
  - generic [ref=e23]:
    - list [ref=e25]:
      - listitem:
        - link "VCT" [ref=e26] [cursor=pointer]:
          - /url: "#"
      - listitem:
        - link "Exports" [ref=e27] [cursor=pointer]:
          - /url: "#"
      - listitem:
        - link "Imports" [ref=e28] [cursor=pointer]:
          - /url: "#"
      - listitem:
        - link "Billing" [ref=e29] [cursor=pointer]:
          - /url: "#"
      - listitem:
        - link "Masters" [ref=e30] [cursor=pointer]:
          - /url: "#"
      - listitem:
        - link "System Setup" [ref=e31] [cursor=pointer]:
          - /url: "#"
      - listitem:
        - link "EDI" [ref=e32] [cursor=pointer]:
          - /url: "#"
      - listitem:
        - link "Moreexpand" [ref=e34] [cursor=pointer]:
          - /url: "#"
          - text: More
          - img "expand" [ref=e35]
    - button "Pricing Engine" [ref=e37] [cursor=pointer]
    - list [ref=e40]:
      - listitem:
        - img "collapse" [ref=e41]
      - listitem:
        - link "VCT Generation" [ref=e42] [cursor=pointer]:
          - /url: javascript:loadPage('Exports/VCTGeneration_V3.aspx?menuId=991&RefMenuCode=§§KAMYOK§§','VCT Generation');
      - listitem:
        - link "VCT Acceptance" [ref=e43] [cursor=pointer]:
          - /url: javascript:loadPage('Exports/VCTAcceptance.aspx?menuId=990&RefMenuCode=§§KARKAB§§','VCT Acceptance');
  - table [ref=e44]:
    - rowgroup [ref=e45]:
      - row [ref=e46]:
        - cell [ref=e47]:
          - iframe [active] [ref=e48]:
            - generic [ref=f2e3]:
              - generic:
                - table [ref=f2e5]:
                  - rowgroup [ref=f2e6]:
                    - row "Submit Home New Edit Data Search Save Data Delete Data Print Data Cancel Shipment acceptance done." [ref=f2e7]:
                      - cell [ref=f2e8]
                      - cell "Submit Home New Edit Data Search Save Data Delete Data Print Data Cancel" [ref=f2e9]:
                        - table [ref=f2e10]:
                          - rowgroup [ref=f2e11]:
                            - row "Submit Home New Edit Data Search Save Data Delete Data Print Data Cancel" [ref=f2e12]:
                              - cell "Submit" [ref=f2e13]:
                                - button "Submit" [ref=f2e14] [cursor=pointer]
                              - cell "Home" [ref=f2e15]:
                                - button "Home" [ref=f2e17] [cursor=pointer]
                              - cell [ref=f2e18]:
                                - img [ref=f2e19]
                              - cell "New" [ref=f2e20]:
                                - img "New" [ref=f2e21]
                              - cell [ref=f2e22]:
                                - img [ref=f2e23]
                              - cell "Edit Data" [ref=f2e24]:
                                - img "Edit Data" [ref=f2e25]
                              - cell [ref=f2e26]:
                                - img [ref=f2e27]
                              - cell "Search" [ref=f2e28]:
                                - button "Search" [ref=f2e30] [cursor=pointer]
                              - cell [ref=f2e31]:
                                - img [ref=f2e32]
                              - cell "Save Data" [ref=f2e33]:
                                - img "Save Data" [ref=f2e34]
                              - cell [ref=f2e35]:
                                - img [ref=f2e36]
                              - cell "Delete Data" [ref=f2e37]:
                                - img "Delete Data" [ref=f2e38]
                              - cell [ref=f2e39]:
                                - img [ref=f2e40]
                              - cell "Print Data" [ref=f2e41]:
                                - button "Print Data" [ref=f2e43] [cursor=pointer]
                              - cell [ref=f2e44]:
                                - img [ref=f2e45]
                              - cell "Cancel" [ref=f2e46]:
                                - button "Cancel" [ref=f2e48] [cursor=pointer]
                              - cell [ref=f2e49]:
                                - img [ref=f2e50]
                      - cell "Shipment acceptance done." [ref=f2e51]
                      - cell [ref=f2e52]
                      - cell
                      - cell [ref=f2e53]
                - table [ref=f2e54]:
                  - rowgroup [ref=f2e55]:
                    - row "VCT Acceptance" [ref=f2e56]:
                      - cell "VCT Acceptance" [ref=f2e57]
                      - cell [ref=f2e58]
                    - row [ref=f2e59]:
                      - cell [ref=f2e60]
                      - cell [ref=f2e61]
                      - cell [ref=f2e62]
              - group [ref=f2e66]:
                - generic [ref=f2e67]:
                  - table [ref=f2e68]:
                    - rowgroup [ref=f2e69]:
                      - row "VCT No. DA21TT2322 Gate-In Date & Time Door Dock-In Date & Time Dock-Out Date & Time Gate-Out Date & Time" [ref=f2e70]:
                        - cell "VCT No. DA21TT2322" [ref=f2e71]:
                          - group "VCT No. DA21TT2322" [ref=f2e72]:
                            - generic [ref=f2e73]: VCT No. DA21TT2322
                            - table [ref=f2e74]:
                              - rowgroup [ref=f2e75]:
                                - row "OBVT2607120007 Search" [ref=f2e76]:
                                  - cell "OBVT2607120007" [ref=f2e77]:
                                    - textbox [ref=f2e78]: OBVT2607120007
                                  - cell "Search" [ref=f2e79]:
                                    - button "Search" [ref=f2e80] [cursor=pointer]
                        - cell "Gate-In Date & Time" [ref=f2e81]:
                          - group "Gate-In Date & Time" [ref=f2e82]:
                            - generic [ref=f2e83]: Gate-In Date & Time
                            - table [ref=f2e84]:
                              - rowgroup [ref=f2e85]:
                                - row "Submit HH:MM Gate In" [ref=f2e86]:
                                  - cell "Submit" [ref=f2e87]:
                                    - table [ref=f2e88]:
                                      - rowgroup [ref=f2e89]:
                                        - row "Submit" [ref=f2e90]:
                                          - cell [ref=f2e91]:
                                            - textbox [ref=f2e92]
                                          - cell "Submit" [ref=f2e93]:
                                            - button "Submit" [ref=f2e94] [cursor=pointer]
                                  - cell "HH:MM" [ref=f2e95]:
                                    - textbox [ref=f2e97]: HH:MM
                                  - cell "Gate In" [ref=f2e98]:
                                    - button "Gate In" [ref=f2e99] [cursor=pointer]
                        - cell "Door Dock-In Date & Time" [ref=f2e100]:
                          - group "Door Dock-In Date & Time" [ref=f2e101]:
                            - generic [ref=f2e102]: Door Dock-In Date & Time
                            - table [ref=f2e103]:
                              - rowgroup [ref=f2e104]:
                                - row "Door 2 12/07/2026 Submit 18:57 Dock In" [ref=f2e105]:
                                  - cell "Door 2" [ref=f2e106]:
                                    - table [ref=f2e108]:
                                      - rowgroup [ref=f2e109]:
                                        - row "Door 2" [ref=f2e110]:
                                          - cell "Door 2" [ref=f2e111]:
                                            - combobox [ref=f2e112]:
                                              - option "Select"
                                              - option "Door 1"
                                              - option "Door 2" [selected]
                                              - option "Door 3"
                                              - option "Door 4"
                                              - option "Door 5"
                                  - cell "12/07/2026 Submit" [ref=f2e113]:
                                    - table [ref=f2e114]:
                                      - rowgroup [ref=f2e115]:
                                        - row "12/07/2026 Submit" [ref=f2e116]:
                                          - cell "12/07/2026" [ref=f2e117]:
                                            - textbox [ref=f2e118]: 12/07/2026
                                          - cell "Submit" [ref=f2e119]:
                                            - button "Submit" [ref=f2e120] [cursor=pointer]
                                  - cell "18:57" [ref=f2e121]:
                                    - textbox [ref=f2e123]: 18:57
                                  - cell "Dock In" [ref=f2e124]:
                                    - button "Dock In" [disabled] [ref=f2e125]
                        - cell "Dock-Out Date & Time" [ref=f2e126]:
                          - group "Dock-Out Date & Time" [ref=f2e127]:
                            - generic [ref=f2e128]: Dock-Out Date & Time
                            - table [ref=f2e129]:
                              - rowgroup [ref=f2e130]:
                                - row "Submit HH:MM Dock Out" [ref=f2e131]:
                                  - cell "Submit" [ref=f2e132]:
                                    - table [ref=f2e133]:
                                      - rowgroup [ref=f2e134]:
                                        - row "Submit" [ref=f2e135]:
                                          - cell [ref=f2e136]:
                                            - textbox [ref=f2e137]
                                          - cell "Submit" [ref=f2e138]:
                                            - button "Submit" [ref=f2e139] [cursor=pointer]
                                  - cell "HH:MM" [ref=f2e140]:
                                    - textbox [ref=f2e142]: HH:MM
                                  - cell "Dock Out" [ref=f2e143]:
                                    - button "Dock Out" [ref=f2e144] [cursor=pointer]
                        - cell "Gate-Out Date & Time" [ref=f2e145]:
                          - group "Gate-Out Date & Time" [ref=f2e146]:
                            - generic [ref=f2e147]: Gate-Out Date & Time
                            - table [ref=f2e148]:
                              - rowgroup [ref=f2e149]:
                                - row "Submit HH:MM Gate Out" [ref=f2e150]:
                                  - cell "Submit" [ref=f2e151]:
                                    - table [ref=f2e152]:
                                      - rowgroup [ref=f2e153]:
                                        - row "Submit" [ref=f2e154]:
                                          - cell [ref=f2e155]:
                                            - textbox [ref=f2e156]
                                          - cell "Submit" [ref=f2e157]:
                                            - button "Submit" [ref=f2e158] [cursor=pointer]
                                  - cell "HH:MM" [ref=f2e159]:
                                    - textbox [ref=f2e161]: HH:MM
                                  - cell "Gate Out" [ref=f2e162]:
                                    - button "Gate Out" [ref=f2e163] [cursor=pointer]
                        - cell [ref=f2e164]:
                          - group [ref=f2e165]:
                            - table [ref=f2e166]:
                              - rowgroup [ref=f2e167]:
                                - row "Dock-In" [ref=f2e168]:
                                  - cell "Dock-In" [ref=f2e169]
                            - table [ref=f2e170]:
                              - rowgroup [ref=f2e171]:
                                - row "Vehicle Sealed" [ref=f2e172]:
                                  - cell "Vehicle Sealed" [ref=f2e173]:
                                    - checkbox [disabled] [ref=f2e175]
                                    - text: Vehicle Sealed
                  - table [ref=f2e176]:
                    - rowgroup [ref=f2e177]:
                      - row [ref=f2e178]:
                        - cell [ref=f2e179]
                      - row "Cargo Details Accepted Cargo List Show All Cargo Acceptance 100%" [ref=f2e180]:
                        - cell "Cargo Details Accepted Cargo List Show All" [ref=f2e181]:
                          - group "Cargo Details" [ref=f2e182]:
                            - generic [ref=f2e183]: Cargo Details
                            - table [ref=f2e184]:
                              - rowgroup [ref=f2e185]:
                                - 'row "AWB No./BUP NOP Accepted NPR Remaining NPX Commodity Is Secured Notify 312-12757382 10 10 0 345 COURIER BAG-CBV Non-Secured Airline Notify TOTAL: ULD- 0 AWB- 1" [ref=f2e186]':
                                  - 'cell "AWB No./BUP NOP Accepted NPR Remaining NPX Commodity Is Secured Notify 312-12757382 10 10 0 345 COURIER BAG-CBV Non-Secured Airline Notify TOTAL: ULD- 0 AWB- 1" [ref=f2e187]':
                                    - table [ref=f2e190]:
                                      - rowgroup [ref=f2e191]:
                                        - row "AWB No./BUP NOP Accepted NPR Remaining NPX Commodity Is Secured Notify" [ref=f2e192]:
                                          - columnheader [ref=f2e193]
                                          - columnheader "AWB No./BUP" [ref=f2e194]
                                          - columnheader "NOP" [ref=f2e195]
                                          - columnheader "Accepted NPR" [ref=f2e196]
                                          - columnheader "Remaining NPX" [ref=f2e197]
                                          - columnheader "Commodity" [ref=f2e198]
                                          - columnheader "Is Secured" [ref=f2e199]
                                          - columnheader "Notify" [ref=f2e200]
                                        - row "312-12757382 10 10 0 345 COURIER BAG-CBV Non-Secured Airline Notify" [ref=f2e201]:
                                          - cell [ref=f2e202]:
                                            - checkbox [checked] [ref=f2e203]
                                          - cell "312-12757382" [ref=f2e204]
                                          - cell "10" [ref=f2e205]
                                          - cell "10" [ref=f2e206]
                                          - cell "0" [ref=f2e207]
                                          - cell "345 COURIER BAG-CBV" [ref=f2e208]:
                                            - table [ref=f2e209]:
                                              - rowgroup [ref=f2e210]:
                                                - row "345 COURIER BAG-CBV" [ref=f2e211]:
                                                  - cell "345 COURIER BAG-CBV" [ref=f2e212]:
                                                    - table [ref=f2e213]:
                                                      - rowgroup [ref=f2e214]:
                                                        - row "345 COURIER BAG-CBV" [ref=f2e215]:
                                                          - cell "345" [ref=f2e216]:
                                                            - textbox "Commodity" [ref=f2e217]: "345"
                                                          - cell [ref=f2e218]:
                                                            - img [ref=f2e219]
                                                          - cell [ref=f2e220]
                                                          - cell "COURIER BAG-CBV" [ref=f2e221]:
                                                            - generic [ref=f2e222]: COURIER BAG-CBV
                                          - cell "Non-Secured" [ref=f2e223]:
                                            - combobox [ref=f2e224]:
                                              - option "Non-Secured" [selected]
                                              - option "Secured"
                                              - option "Non-Secured (Ex)"
                                          - cell "Airline Notify" [ref=f2e225]:
                                            - button "Airline Notify" [ref=f2e226] [cursor=pointer]
                                        - 'row "TOTAL: ULD- 0 AWB- 1" [ref=f2e227]':
                                          - cell "TOTAL:" [ref=f2e228]
                                          - cell "ULD- 0 AWB- 1" [ref=f2e229]
                                          - cell [ref=f2e230]
                                          - cell [ref=f2e231]
                                          - cell [ref=f2e232]
                                          - cell [ref=f2e233]
                                          - cell [ref=f2e234]
                                          - cell [ref=f2e235]
                                - row "Accepted Part Accepted Pending" [ref=f2e236]:
                                  - cell "Accepted Part Accepted Pending" [ref=f2e237]:
                                    - table [ref=f2e239]:
                                      - rowgroup [ref=f2e240]:
                                        - row "Accepted Part Accepted Pending" [ref=f2e241]:
                                          - cell [ref=f2e242]
                                          - cell "Accepted" [ref=f2e244]
                                          - cell [ref=f2e245]
                                          - cell "Part Accepted" [ref=f2e247]
                                          - cell [ref=f2e248]
                                          - cell "Pending" [ref=f2e250]
                                          - cell [ref=f2e251]
                          - group "Accepted Cargo List Show All" [ref=f2e252]:
                            - generic [ref=f2e253]:
                              - text: Accepted Cargo List
                              - checkbox [ref=f2e254]
                              - text: Show All
                            - table [ref=f2e255]:
                              - rowgroup [ref=f2e256]:
                                - row "AWB No./House No. NPR Wt. Accepted By Accepted On Group ID 31212757382 10 60.00 KALE 12 Jul 26 18:57 Click for amendment Delete" [ref=f2e257]:
                                  - cell "AWB No./House No. NPR Wt. Accepted By Accepted On Group ID 31212757382 10 60.00 KALE 12 Jul 26 18:57 Click for amendment Delete" [ref=f2e258]:
                                    - table [ref=f2e260]:
                                      - rowgroup [ref=f2e261]:
                                        - row "AWB No./House No. NPR Wt. Accepted By Accepted On Group ID" [ref=f2e262]:
                                          - columnheader "AWB No./House No." [ref=f2e263]
                                          - columnheader "NPR" [ref=f2e264]
                                          - columnheader "Wt." [ref=f2e265]
                                          - columnheader "Accepted By" [ref=f2e266]
                                          - columnheader "Accepted On" [ref=f2e267]
                                          - columnheader "Group ID" [ref=f2e268]
                                          - columnheader [ref=f2e269]
                                        - row "31212757382 10 60.00 KALE 12 Jul 26 18:57 Click for amendment Delete" [ref=f2e270]:
                                          - cell "31212757382" [ref=f2e271]:
                                            - generic "Click for amendment" [ref=f2e272]: "31212757382"
                                          - cell "10" [ref=f2e273]:
                                            - generic "Click for amendment" [ref=f2e274]: "10"
                                          - cell "60.00" [ref=f2e275]:
                                            - generic "Click for amendment" [ref=f2e276]: "60.00"
                                          - cell "KALE" [ref=f2e277]:
                                            - generic "Click for amendment" [ref=f2e278]: KALE
                                          - cell "12 Jul 26 18:57" [ref=f2e279]:
                                            - generic "Click for amendment" [ref=f2e280]: 12 Jul 26 18:57
                                          - cell "Click for amendment" [ref=f2e281]:
                                            - generic "Click for amendment"
                                          - cell "Delete" [ref=f2e282]:
                                            - generic "Delete" [ref=f2e283]:
                                              - img [ref=f2e284]
                        - cell [ref=f2e285]
                        - cell "Cargo Acceptance 100%" [ref=f2e286]:
                          - group "Cargo Acceptance 100%" [ref=f2e287]:
                            - table [ref=f2e289]:
                              - rowgroup [ref=f2e290]:
                                - row "Cargo Acceptance 100%" [ref=f2e291]:
                                  - cell "Cargo Acceptance" [ref=f2e292]
                                  - cell [ref=f2e293]
                                  - cell "100%" [ref=f2e294]:
                                    - generic [ref=f2e296]: 100%
                            - table [ref=f2e297]:
                              - rowgroup [ref=f2e298]:
                                - row "AWB No. 312 12757382 HAWB No. Nature of goods Group Id COURIER BAG-CBV" [ref=f2e299]:
                                  - cell "AWB No. 312 12757382 HAWB No. Nature of goods Group Id COURIER BAG-CBV" [ref=f2e300]:
                                    - table [ref=f2e301]:
                                      - rowgroup [ref=f2e302]:
                                        - row "AWB No. 312 12757382 HAWB No. Nature of goods Group Id" [ref=f2e303]:
                                          - cell "AWB No. 312 12757382" [ref=f2e304]:
                                            - text: AWB No.
                                            - table [ref=f2e305]:
                                              - rowgroup [ref=f2e306]:
                                                - row:
                                                  - cell
                                                - row "312 12757382" [ref=f2e307]:
                                                  - cell "312" [ref=f2e308]:
                                                    - textbox [ref=f2e309]: "312"
                                                  - cell [ref=f2e310]
                                                  - cell "12757382" [ref=f2e311]:
                                                    - textbox [ref=f2e312]: "12757382"
                                                  - cell [ref=f2e313]
                                                  - cell [ref=f2e314]
                                                  - cell [ref=f2e315]
                                          - cell "HAWB No." [ref=f2e316]
                                          - cell "Nature of goods" [ref=f2e317]
                                          - cell [ref=f2e318]
                                          - cell "Group Id" [ref=f2e319]:
                                            - link "Group Id" [ref=f2e320] [cursor=pointer]:
                                              - /url: javascript:__doPostBack('ctl00$cp$lblGroupId','')
                                          - cell [ref=f2e321]
                                        - row "COURIER BAG-CBV" [ref=f2e322]:
                                          - cell [ref=f2e323]
                                          - cell "COURIER BAG-CBV" [ref=f2e324]:
                                            - textbox [disabled] [ref=f2e325]: COURIER BAG-CBV
                                          - cell [ref=f2e326]
                                          - cell [ref=f2e327]:
                                            - textbox [ref=f2e328]
                                - row [ref=f2e329]:
                                  - cell [ref=f2e330]
                                - row "Total Accepted Remaining Equipment NOP Wt. NPR Wt. NPX Wt. Europallet/Trolley Tare Wt. 10 60.00 10 60.00 0 0.00 Select 0" [ref=f2e331]:
                                  - cell "Total Accepted Remaining Equipment NOP Wt. NPR Wt. NPX Wt. Europallet/Trolley Tare Wt. 10 60.00 10 60.00 0 0.00 Select 0" [ref=f2e332]:
                                    - table [ref=f2e333]:
                                      - rowgroup [ref=f2e334]:
                                        - row "Total Accepted Remaining Equipment" [ref=f2e335]:
                                          - cell "Total" [ref=f2e336]
                                          - cell [ref=f2e337]
                                          - cell "Accepted" [ref=f2e338]
                                          - cell [ref=f2e339]
                                          - cell "Remaining" [ref=f2e340]
                                          - cell [ref=f2e341]
                                          - cell "Equipment" [ref=f2e342]
                                        - row "NOP Wt. NPR Wt. NPX Wt. Europallet/Trolley Tare Wt." [ref=f2e343]:
                                          - cell "NOP" [ref=f2e344]
                                          - cell "Wt." [ref=f2e345]
                                          - cell "NPR" [ref=f2e346]
                                          - cell "Wt." [ref=f2e347]
                                          - cell "NPX" [ref=f2e348]
                                          - cell "Wt." [ref=f2e349]
                                          - cell "Europallet/Trolley" [ref=f2e350]
                                          - cell "Tare Wt." [ref=f2e351]
                                        - row "10 60.00 10 60.00 0 0.00 Select 0" [ref=f2e352]:
                                          - cell "10" [ref=f2e353]:
                                            - textbox [disabled] [ref=f2e354]: "10"
                                          - cell "60.00" [ref=f2e355]:
                                            - textbox [disabled] [ref=f2e356]: "60.00"
                                          - cell "10" [ref=f2e357]:
                                            - textbox [disabled] [ref=f2e358]: "10"
                                          - cell "60.00" [ref=f2e359]:
                                            - textbox [disabled] [ref=f2e360]: "60.00"
                                          - cell "0" [ref=f2e361]:
                                            - textbox [ref=f2e362]: "0"
                                          - cell "0.00" [ref=f2e363]:
                                            - textbox [ref=f2e364]: "0.00"
                                          - cell "Select" [ref=f2e365]:
                                            - combobox [ref=f2e366]:
                                              - option "Select" [selected]
                                              - option "BIN"
                                              - option "Test Bin"
                                              - option "cms"
                                          - cell "0" [ref=f2e367]:
                                            - textbox [disabled] [ref=f2e368]: "0"
                                - row [ref=f2e369]:
                                  - cell [ref=f2e370]
                                - row "SHC Net Weight 0.00" [ref=f2e371]:
                                  - cell "SHC Net Weight 0.00" [ref=f2e372]:
                                    - table [ref=f2e373]:
                                      - rowgroup [ref=f2e374]:
                                        - row "SHC Net Weight 0.00" [ref=f2e375]:
                                          - cell "SHC" [ref=f2e376]
                                          - cell "Net Weight 0.00" [ref=f2e377]
                                - 'row "Volume NOP UOM Length Width Height Volume cm + - cm + - cm + - cm + - cm + - Dim. Total Pcs : 0 Dim. Total Chargeable Weight : 0 Dim. Total m3 : 0" [ref=f2e378]':
                                  - 'cell "Volume NOP UOM Length Width Height Volume cm + - cm + - cm + - cm + - cm + - Dim. Total Pcs : 0 Dim. Total Chargeable Weight : 0 Dim. Total m3 : 0" [ref=f2e379]':
                                    - text: Volume
                                    - generic "Calculate Volume" [ref=f2e380]:
                                      - table [ref=f2e382]:
                                        - rowgroup [ref=f2e383]:
                                          - row "NOP UOM Length Width Height Volume" [ref=f2e384]:
                                            - columnheader "NOP" [ref=f2e385]
                                            - columnheader "UOM" [ref=f2e386]
                                            - columnheader "Length" [ref=f2e387]
                                            - columnheader "Width" [ref=f2e388]
                                            - columnheader "Height" [ref=f2e389]
                                            - columnheader "Volume" [ref=f2e390]
                                            - columnheader [ref=f2e391]
                                            - columnheader [ref=f2e392]
                                          - row "cm + -" [ref=f2e393]:
                                            - cell [ref=f2e394]:
                                              - textbox [ref=f2e395]
                                            - cell "cm" [ref=f2e396]:
                                              - combobox [ref=f2e397]:
                                                - option "cm" [selected]
                                                - option "in"
                                            - cell [ref=f2e398]:
                                              - textbox [ref=f2e399]
                                            - cell [ref=f2e400]:
                                              - textbox [ref=f2e401]
                                            - cell [ref=f2e402]:
                                              - textbox [ref=f2e403]
                                            - cell [ref=f2e404]:
                                              - textbox [disabled] [ref=f2e405]
                                            - cell "+" [ref=f2e406]:
                                              - button "+" [ref=f2e407]
                                            - cell "-" [ref=f2e408]:
                                              - button "-" [ref=f2e409]
                                          - row "cm + -" [ref=f2e410]:
                                            - cell [ref=f2e411]:
                                              - textbox [ref=f2e412]
                                            - cell "cm" [ref=f2e413]:
                                              - combobox [ref=f2e414]:
                                                - option "cm" [selected]
                                                - option "in"
                                            - cell [ref=f2e415]:
                                              - textbox [ref=f2e416]
                                            - cell [ref=f2e417]:
                                              - textbox [ref=f2e418]
                                            - cell [ref=f2e419]:
                                              - textbox [ref=f2e420]
                                            - cell [ref=f2e421]:
                                              - textbox [disabled] [ref=f2e422]
                                            - cell "+" [ref=f2e423]:
                                              - button "+" [ref=f2e424]
                                            - cell "-" [ref=f2e425]:
                                              - button "-" [ref=f2e426]
                                          - row "cm + -" [ref=f2e427]:
                                            - cell [ref=f2e428]:
                                              - textbox [ref=f2e429]
                                            - cell "cm" [ref=f2e430]:
                                              - combobox [ref=f2e431]:
                                                - option "cm" [selected]
                                                - option "in"
                                            - cell [ref=f2e432]:
                                              - textbox [ref=f2e433]
                                            - cell [ref=f2e434]:
                                              - textbox [ref=f2e435]
                                            - cell [ref=f2e436]:
                                              - textbox [ref=f2e437]
                                            - cell [ref=f2e438]:
                                              - textbox [disabled] [ref=f2e439]
                                            - cell "+" [ref=f2e440]:
                                              - button "+" [ref=f2e441]
                                            - cell "-" [ref=f2e442]:
                                              - button "-" [ref=f2e443]
                                          - row "cm + -" [ref=f2e444]:
                                            - cell [ref=f2e445]:
                                              - textbox [ref=f2e446]
                                            - cell "cm" [ref=f2e447]:
                                              - combobox [ref=f2e448]:
                                                - option "cm" [selected]
                                                - option "in"
                                            - cell [ref=f2e449]:
                                              - textbox [ref=f2e450]
                                            - cell [ref=f2e451]:
                                              - textbox [ref=f2e452]
                                            - cell [ref=f2e453]:
                                              - textbox [ref=f2e454]
                                            - cell [ref=f2e455]:
                                              - textbox [disabled] [ref=f2e456]
                                            - cell "+" [ref=f2e457]:
                                              - button "+" [ref=f2e458]
                                            - cell "-" [ref=f2e459]:
                                              - button "-" [ref=f2e460]
                                          - row "cm + -" [ref=f2e461]:
                                            - cell [ref=f2e462]:
                                              - textbox [ref=f2e463]
                                            - cell "cm" [ref=f2e464]:
                                              - combobox [ref=f2e465]:
                                                - option "cm" [selected]
                                                - option "in"
                                            - cell [ref=f2e466]:
                                              - textbox [ref=f2e467]
                                            - cell [ref=f2e468]:
                                              - textbox [ref=f2e469]
                                            - cell [ref=f2e470]:
                                              - textbox [ref=f2e471]
                                            - cell [ref=f2e472]:
                                              - textbox [disabled] [ref=f2e473]
                                            - cell "+" [ref=f2e474]:
                                              - button "+" [ref=f2e475]
                                            - cell "-" [ref=f2e476]:
                                              - button "-" [ref=f2e477]
                                      - table [ref=f2e479]:
                                        - rowgroup [ref=f2e480]:
                                          - 'row "Dim. Total Pcs : 0 Dim. Total Chargeable Weight : 0 Dim. Total m3 : 0" [ref=f2e481]':
                                            - 'cell "Dim. Total Pcs : 0" [ref=f2e482]'
                                            - 'cell "Dim. Total Chargeable Weight : 0" [ref=f2e483]'
                                            - 'cell "Dim. Total m3 : 0" [ref=f2e484]':
                                              - generic [ref=f2e485]:
                                                - text: Dim. Total m
                                                - superscript [ref=f2e486]: "3"
                                                - text: ":"
                                              - text: "0"
                            - table [ref=f2e488]:
                              - rowgroup [ref=f2e489]:
                                - row [ref=f2e490]:
                                  - cell [ref=f2e491]:
                                    - textbox "Remark" [ref=f2e492]
                            - table [ref=f2e494]:
                              - rowgroup [ref=f2e495]:
                                - row "Amend Cargo Clear Revoke Accept Cargo Submit Complete" [ref=f2e496]:
                                  - cell "Amend Cargo" [ref=f2e497]:
                                    - button "Amend Cargo" [disabled] [ref=f2e498]
                                  - cell "Clear" [ref=f2e499]:
                                    - button "Clear" [ref=f2e500] [cursor=pointer]
                                  - cell [ref=f2e501]
                                  - cell "Revoke" [ref=f2e502]:
                                    - button "Revoke" [ref=f2e503] [cursor=pointer]
                                  - cell "Accept Cargo" [ref=f2e504]:
                                    - button "Accept Cargo" [ref=f2e505] [cursor=pointer]
                                  - cell "Submit" [ref=f2e506]:
                                    - button "Submit" [ref=f2e507] [cursor=pointer]
                                  - cell "Complete" [ref=f2e508]:
                                    - button "Complete" [ref=f2e509] [cursor=pointer]
  - generic [ref=e49]:
    - generic [ref=e50]: All Rights Reserved. © 2026 by Kale Logistics Solutions Private Limited
    - link "Ver. 12.0.0.2 Change Location" [ref=e52] [cursor=pointer]:
      - /url: javascript:__doPostBack('uxlnkLocation','')
```

# Test source

```ts
  1  | import { Locator } from '@playwright/test';
  2  | 
  3  | export class BrowserActions {
  4  | 
  5  |     static async click(locator: Locator) {
  6  |         await locator.waitFor({ state: 'visible' });
> 7  |         await locator.scrollIntoViewIfNeeded();
     |                       ^ Error: locator.scrollIntoViewIfNeeded: Element is not attached to the DOM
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