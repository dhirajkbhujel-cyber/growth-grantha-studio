# Growth Grantha cartoon asset library

The user's own 3D cartoon assets (characters, icons, scenes), cut out to transparent PNG at 2x. Reuse them in any video;
do not redraw them. Originals: `_sheets/`. Rebuild (all sheets in `_sheets/`): `python3 scripts/build_asset_library.py`.
New sheet on a white background: `python3 scripts/extract_assets.py <sheet> <out_dir>` makes numbered cut-outs + a contact sheet,
then add named boxes to `scripts/build_asset_library.py`.

In a scene: `import {Art} from '../../components/Art';` then `<Art name="characters/owner_thinking" h={300} float={3} />`.
The art has a light 3D style; it sits well on the dark green Growth Grantha background (`src/scenes/ham/Scenes.tsx` kit).

## characters

Cast: `owner_*` = business owner (cardboard-box head, dark green suit, gold tie); `custA_*` = Customer A / corporate buyer (navy suit, glasses); `custB_*` = Customer B / small shopkeeper (green cap and apron). Real-estate set: `landowner_*` (Nepali topi, daura), `engineer`, `banker`, `shopkeeper`, `investor`, `family`, and owner interaction scenes (`owner_pay_landowner`, `owner_magnify_land`, ...). Wealth-creation set: `ramesh_*` = Ramesh, box-head in everyday clothes (green shirt), from struggling with bills to a small repair shop with his family.

- `characters/owner_full_arms_crossed`
- `characters/custA_full_briefcase`
- `characters/custB_full_arms_crossed`
- `characters/owner_presenting`
- `characters/owner_thinking`
- `characters/owner_celebrate`
- `characters/owner_shocked`
- `characters/owner_laptop`
- `characters/owner_two_customers`
- `characters/owner_handshake_custA`
- `characters/owner_laptop_cheer`
- `characters/custA_arms_crossed`
- `characters/custA_thumbsup_vip`
- `characters/custA_looking_up`
- `characters/custA_thinking`
- `characters/custB_presenting`
- `characters/custB_thumbsup`
- `characters/custB_clipboard`
- `characters/custB_cheer`
- `characters/custA_full_briefcase`
- `characters/custB_full_arms_crossed`
- `characters/owner_handshake_custA`
- `characters/custA_arms_crossed`
- `characters/custA_thumbsup_vip`
- `characters/custA_looking_up`
- `characters/custA_thinking`
- `characters/custB_presenting`
- `characters/custB_thumbsup`
- `characters/custB_clipboard`
- `characters/custB_cheer`
- `characters/owner_full_welcome`
- `characters/owner_full_point_up`
- `characters/owner_full_presenting`
- `characters/owner_full_clipboard`
- `characters/owner_full_thinking`
- `characters/owner_full_surprised`
- `characters/owner_full_cheer`
- `characters/owner_full_laptop`
- `characters/landowner_thumbsup`
- `characters/landowner_deed`
- `characters/engineer`
- `characters/banker`
- `characters/shopkeeper`
- `characters/investor`
- `characters/family`
- `characters/owner_handshake_landowner`
- `characters/owner_pay_landowner`
- `characters/owner_calculator_desk`
- `characters/owner_magnify_land`
- `characters/owner_map`
- `characters/owner_chart_board`
- `characters/owner_laptop_alarm`
- `characters/owner_growth_arrow`
- `characters/owner_apartment`
- `characters/owner_house_vs_apartment`
- `characters/ramesh_bills_stress`
- `characters/ramesh_calculator_worried`
- `characters/ramesh_training`
- `characters/ramesh_job_offer`
- `characters/ramesh_savings_12months`
- `characters/ramesh_customer_payment`
- `characters/ramesh_family`
- `characters/ramesh_staircase`
- `characters/ramesh_family_worried`
- `characters/ramesh_class_training`
- `characters/ramesh_worker_cap`
- `characters/ramesh_counter_customer`
- `characters/ramesh_customers_queue`
- `characters/ramesh_climb_steps`
- `characters/ramesh_family_shop`


## icons

Finance and business icons (3D, gold/green).

- `icons/checklist`
- `icons/boxes_pallet`
- `icons/bar_chart`
- `icons/calculator`
- `icons/document_table`
- `icons/bank`
- `icons/invoice_unpaid`
- `icons/invoice_paid`
- `icons/calendar`
- `icons/clock`
- `icons/cash_cycle`
- `icons/truck`
- `icons/fuel_pump`
- `icons/headset`
- `icons/folder_docs`
- `icons/vip_badge`
- `icons/question`
- `icons/open_box`
- `icons/arrow_cash_in`
- `icons/arrow_cash_out`
- `icons/dashboard`
- `icons/table_blank`
- `icons/waterfall_chart`
- `icons/scale`
- `icons/price_tag`
- `icons/checklist_doc`
- `icons/chart_up`
- `icons/chart_down`
- `icons/calendar_clock`
- `icons/tick`
- `icons/cross`
- `icons/divider_brand`
- `icons/land_plot`
- `icons/land_deed`
- `icons/cash_coins`
- `icons/calculator_dark`
- `icons/bank_classic`
- `icons/loan_document`
- `icons/interest_growth`
- `icons/price_tags_property`
- `icons/ledger_book`
- `icons/ledger_open`
- `icons/timeline_5`
- `icons/chart_up_gold`
- `icons/map_pin`
- `icons/emergency_fund`
- `icons/equipment_set`
- `icons/reinvest_cycle`
- `icons/tile_house_rent`
- `icons/tile_food`
- `icons/tile_education`
- `icons/tile_transport`
- `icons/tile_health`
- `icons/tile_edu_training`
- `icons/tile_employment`
- `icons/tile_market_demand`
- `icons/tile_fin_discipline`
- `icons/income_expense_scale`
- `icons/calculator_green`
- `icons/pie_chart`
- `icons/coins_stack`
- `icons/bars_growth`
- `icons/banner_surplus_creation`
- `icons/banner_opportunity`
- `icons/bills_list`
- `icons/wallet_empty`
- `icons/calculator_orange`
- `icons/training_certificate`
- `icons/tools_laptop`
- `icons/apprenticeship_badge`
- `icons/job_contract`
- `icons/annual_savings_calendar`
- `icons/savings_jar`
- `icons/coins_growth`
- `icons/monitor_dashboard`
- `icons/emergency_shield`
- `icons/safe_cash_medkit`
- `icons/equipment_receipt`
- `icons/equipment_tools`
- `icons/reinvest_cycle_arrows`


## scenes

Small story scenes and grouped props. Note: in `owner_dashboard_review`, `owner_scale` and `meeting_three` the green-suit person is a glasses-wearing human, not the box-head owner.

- `scenes/custA_clipboard_thumbsup`
- `scenes/warehouse`
- `scenes/delivery_truck_open`
- `scenes/invoice_pending`
- `scenes/calendar_due`
- `scenes/clock_coins`
- `scenes/bank_building`
- `scenes/money_bag_cash`
- `scenes/fuel_nozzle`
- `scenes/support_agent`
- `scenes/custB_handshake_custA`
- `scenes/custB_warehouse`
- `scenes/custB_clipboard_warehouse`
- `scenes/invoice_paid_phone`
- `scenes/cash_return`
- `scenes/delivery_truck`
- `scenes/meeting_three`
- `scenes/terms_icons`
- `scenes/owner_dashboard_review`
- `scenes/owner_scale`
- `scenes/volume_leak`
- `scenes/custB_growth`
- `scenes/custA_clipboard_thumbsup`
- `scenes/custB_handshake_custA`
- `scenes/custB_warehouse`
- `scenes/custB_clipboard_warehouse`
- `scenes/custB_growth`
- `scenes/excavator`
- `scenes/road_roller`
- `scenes/hospital`
- `scenes/school`
- `scenes/shops`
- `scenes/neighborhood`
- `scenes/house_single_storey`
- `scenes/apartment_tower`
- `scenes/blueprint_regulation`
- `scenes/dashboard_people`
- `scenes/sector_icons`
- `scenes/arrows_gold`
- `scenes/waterfall_blocks`
- `scenes/land_compare`
- `scenes/workshop_shop`
- `scenes/repair_shop`
