# Growth Grantha cartoon asset library

The user's own 3D cartoon assets (characters, icons, scenes), cut out to transparent PNG at 2x. Reuse them in any video;
do not redraw them. Originals: `_sheets/`. Rebuild (all sheets in `_sheets/`): `python3 scripts/build_asset_library.py`.
New sheet on a white background: `python3 scripts/extract_assets.py <sheet> <out_dir>` makes numbered cut-outs + a contact sheet,
then add named boxes to `scripts/build_asset_library.py`.

In a scene: `import {Art} from '../../components/Art';` then `<Art name="characters/owner_thinking" h={300} float={3} />`.
The art has a light 3D style; it sits well on the dark green Growth Grantha background (`src/scenes/ham/Scenes.tsx` kit).

## characters
- Home-loan couple (navy blazer + green cardigan; mode "ai"): `hl_couple_dreaming`, `hl_couple_keys`, `hl_couple_worried_bills`, `hl_couple_reviewing_loan`, `hl_man_explaining`; `hl_banker_woman`
- Toy-shop owner (dhaka topi, beard, navy blazer; mode "ai"): `toyowner_box_puzzled`, `toyowner_report`, `toyowner_calculator`, `toyowner_shelf`, `toyowner_pointing`; child: `kid_brick_house`
- Young entrepreneur, navy blazer (Dell/working-capital sheet, mode "ai"): `entre_wallet_empty`, `entre_thinking`, `entre_pointing`, `entre_phone_cheer`, `entre_handshake_supplier` (with topi shopkeeper/supplier), `entre_with_advisor` (woman in green blazer + sari)

Cast: `owner_*` = business owner (cardboard-box head, dark green suit, gold tie); `custA_*` = Customer A / corporate buyer (navy suit, glasses); `custB_*` = Customer B / small shopkeeper (green cap and apron). Real-estate set: `landowner_*` (Nepali topi, daura), `engineer`, `banker`, `shopkeeper`, `investor`, `family`, and owner interaction scenes (`owner_pay_landowner`, `owner_magnify_land`, ...). Wealth-creation set: `ramesh_*` = Ramesh, box-head in everyday clothes (green shirt), from struggling with bills to a small repair shop with his family. Digital-lending set: `owner_phone_tap`, `owner_question`, `owner_follow` ..., `ramesh_loan_*` (office worker, tie and backpack), `suresh_*` (brown sweater), `banker_desk`, `doctor`, `family_hospital`; `scenes/*` from loan_panels.png are whole rounded panels.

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
- `characters/owner_open_hand`
- `characters/owner_phone_tap`
- `characters/owner_question`
- `characters/owner_phone_approved`
- `characters/owner_follow`
- `characters/ramesh_loan_stress`
- `characters/ramesh_loan_reading_bill`
- `characters/ramesh_loan_phone_happy`
- `characters/banker_desk`
- `characters/doctor`
- `characters/suresh_tired`
- `characters/suresh_wallet`
- `characters/suresh_cash_cycle`
- `characters/suresh_head_hands`
- `characters/suresh_phone`
- `characters/family_hospital`


## icons
- Home loan (mode "ai"/"ai-u2"): `house_modern_green`, `bank_classic_green`, `house_key_gold`, `cash_npr_stack`, `home_loan_contract`, `calendar_green_navy`, `calculator_navy_green`, `wallet_family_home`, `house_construction`, `growth_board`, `interest_coins_arrow`, `house_coins_down`
- Toy bricks / product profitability (mode "ai"): `bricks_pile`, `brick_toy_box`, `pallet_boxes`, `toy_factory`, `toy_basket`, `cash_green_coins`, `calculator_navy`, `report_pie_bars`, `chart_down_red`, `chart_up_green`, `scissors_ribbon`, `scale_brick_coins`
- Working capital (mode "ai"): `desktop_pc_green`, `motherboard_ram`, `boxes_three`, `truck_green_box`, `invoice_green`, `calendar_check_gold`, `phone_bank_card`, `cash_npr_coins`, `invoice_customer_in`, `invoice_supplier_out`, `wallet_green_cash`, `cash_cycle_gold`
- `box_closed`, `box_open`, `box_checked`, `boxes_stack`, `box_invoices`, `box_coins`, `box_invoice_coins`, `boxes_pallet2`, `invoice_doc`, `invoice_stack`, `ledger_green`, `calculator_cream`, `checklist_clip`, `bank_label`, `coins_rupee`, `cash_stacks`, `money_bag_rupee`, `rupee_cycle`, `chart_arrow_bars`, `chart_line_bars`, `pie_green`, `donut_green`, `erp_laptop`, `cloud_network`, `gears`, `sync_arrows`, `padlock`, `shield_check`, `question_gold`, `target_arrow`, `report_chart`, `calendar_check2`, `magnifier_gold`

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
- `icons/phone_loan_hand`
- `icons/bank_green`
- `icons/house_green`
- `icons/land_deed_plot`
- `icons/phone_transfer`
- `icons/bank_passbook`
- `icons/laptop_analytics`
- `icons/banker_moneybag`
- `icons/transfer_arrows`
- `icons/scale_green`
- `icons/loan_contract_chain`
- `icons/calendar_checks`
- `icons/check_badge`
- `icons/nepal_map`
- `icons/phone_approved_cash`
- `icons/calendar_due`
- `icons/calendar_checklist_coins`
- `icons/cart_boxes`
- `icons/hospital_icon`
- `icons/medical_bill`
- `icons/calculator_slim`
- `icons/receipt_percent`
- `icons/coins_percent`
- `icons/coins_gear`
- `icons/warning_notice`
- `icons/credit_gauge`
- `icons/debt_cycle`
- `icons/liquidity_bridge`
- `icons/follow_button`
- `icons/comment_bubble`
- `icons/phone_bank_coins`
- `icons/cash_bundle`
- `icons/calendar_plain`
- `icons/calculator_plain`
- `icons/bars_up`
- `icons/bank_temple`
- `icons/house_two`
- `icons/land_fence`
- `icons/cart_empty`
- `icons/laptop`
- `icons/checklist_magnifier`


## scenes
- Home loan photos (kept whole): `ph_family_new_home`, `ph_couple_keys_handover`, `ph_couple_bank_meeting`, `ph_house_construction`, `ph_desk_calculator_keys`, `ph_parents_planning`; illustrated: `hl_family_dream_house`, `hl_couple_signing_loan`, `hl_house_two_stacks`, `hl_calendar_coins_compare`, `hl_loan_path_house`, `hl_family_planning_laptop`
- Toy-company story (illustrative, kept whole): `lg_child_brick_house`, `lg_exec_worried_warehouse`, `lg_brick_machine_line`, `lg_exec_meeting`, `lg_exec_sorting_boxes`, `lg_exec_relaxed_growth`; photos: `ph_child_parent_bricks`, `ph_hands_bricks`, `ph_brick_factory`, `ph_toy_store_shelves`, `ph_owner_reviewing_docs`, `ph_owner_with_accountant`
- Working capital panels (kept whole): `dl_warehouse_cash_locked`, `dl_online_order`, `dl_assembly_line`, `dl_supplier_delivery`, `dl_shop_qr_payment`, `dl_owner_cashflow_think`
- Realistic photos (kept whole): `ph_pc_assembly_floor`, `ph_technician_pc`, `ph_warehouse_pcs`, `ph_shop_owner` (topi, Boudha view), `ph_qr_payment_box`, `ph_shop_handshake`
- Bank / credit creation (fake-checker sheets, mode "checker"): `bk_bank_money`, `bk_nrb`, `bk_deposit_vs_currency`, `bk_question_bank`, `bk_credit_network`, `bk_loan_application`, `bk_loan_approved_phone`, `bk_printer_zero`, `bk_balance_sheet`, `bk_nepal_sectors`, `bk_repay_balances`, `bk_regulation`, `bk_money_vs_wealth`, `bk_productive`, `bk_bubble`, `bk_withdraw_queue`, `bk_bank_run`, `bk_pillars`, `bk_money_to_gold`, `bk_banks_growth`, `bk_printer_phone`, `bk_bubble_cracked`, `bk_liquidity_alarm`, `bk_money_neq_farm`, `bk_cash_queue`, `bk_teller_cash`, `bk_nepal_map_green`, `bk_network_people`, `bk_loan_desk`, `bk_balance_sheet_big`, `bk_pillars_white`
- `owner_dilemma`, `team_paperwork`, `automation_robot`, `capital_locked`, `capital_to_bank`, `analyst_magnifier`, `business_growth`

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
- `scenes/owner_no_collateral_phone`
- `scenes/bank_network_phone`
- `scenes/ramesh_loan_hospital_bill`
- `scenes/bridge_to_payday`
- `scenes/suresh_deficit_cycle`
- `scenes/calculator_bill_desk`
- `scenes/fast_vs_decision`
- `scenes/phone_to_schedule`
- `scenes/future_to_present`
- `scenes/owner_balancing`

## Ford case study (user's sheets `_sheets/ford_*.png`, Dec 2026; illustrative, contain the Ford logo: use only for the Ford story)
- `scenes/ph_ford_cars`, `scenes/ph_ford_financing_doc`, `scenes/ph_ford_assembly_robots`, `scenes/ph_cfo_laptop_desk`, `scenes/fd_one_ford_icons`
- `scenes/fd_ford_hq_car`, `scenes/fd_capital_debt`, `scenes/fd_accounting_to_leadership`, `scenes/fd_accounting_leadership_puzzle`, `scenes/fd_robots_car`
- `scenes/fd_rev_profit`, `scenes/fd_dashboard_monitor`, `scenes/fd_chess_target`, `scenes/fd_gear_calc_coins` (₹ coins), `scenes/fd_scale_cart_chart`, `scenes/fd_records_or_dashboard`

## Cost of Psychology / Social Invoice (user's sheets `_sheets/psy_*.png`, Dec 2026)
- `scenes/psy_social_invoice` (whole poster, text baked in), `scenes/psy_wedding_mandap_family` (top band: couple at mandap)
- icons: `icons/psy_couple`, `icons/psy_family_three_gen`, `icons/psy_mandap`, `icons/psy_invoice_blank`, `icons/psy_loan_approved`,
  `icons/psy_cash_coins` (₹), `icons/psy_calculator`, `icons/psy_brain_wallet`, `icons/psy_status_thoughts`, `icons/psy_savings_jar` (₹),
  `icons/psy_growth_coins`, `icons/psy_house`, `icons/psy_education_books`, `icons/psy_parents_shield`, `icons/psy_freedom_mountain`,
  `icons/psy_calendar_check`, `icons/psy_budget_checklist`, `icons/psy_piggy_bank` (₹), `icons/psy_target`, `icons/psy_scale_money_family`, `icons/psy_growth_plant`

## Digital Service Tax (user's sheets `_sheets/dst_*.png`, Dec 2026; platform logos supplied by the user)
- storyboard panels kept whole: `scenes/dst_sb01` … `scenes/dst_sb20`
- art: `scenes/dst_phone`, `scenes/dst_logo_{facebook,instagram,youtube,google,netflix}`, `scenes/dst_nepal_map`, `scenes/dst_intl_company`,
  `scenes/dst_digital_transaction`, `scenes/dst_economic_act`, `scenes/dst_timeline`, `scenes/dst_calculator`, `scenes/dst_fin_statement`,
  `scenes/dst_rev30_card`, `scenes/dst_rev31_card`, `scenes/dst_threshold_bar`, `scenes/dst_netflix_invoice`, `scenes/dst_vat_dst_coins`,
  `scenes/dst_consumer_phone`, `scenes/dst_corporate_office`, `scenes/dst_cloud_hosting`, `scenes/dst_business_software`, `scenes/dst_data_flow`,
  `scenes/dst_id_signals`, `scenes/dst_ird_nepal`, `scenes/dst_world_usa_nepal`, `scenes/dst_tax_gap`, `scenes/dst_nepal_dst_card`,
  `scenes/dst_foreign_tax_card`, `scenes/dst_gauge_2767`, `scenes/dst_etr_table`, `scenes/dst_persp_{legal,financial,economic}`,
  `scenes/dst_gov_revenue`, `scenes/dst_business_case`, `scenes/dst_consumer_group`, `scenes/dst_gg_wordmark`

## Ram & Shyam home loan (user's sheets `_sheets/rs_*.png`, Dec 2026; Ram = navy shirt, Shyam = mustard shirt)
- characters/people: `scenes/rs_ram_shyam`, `scenes/rs_ram`, `scenes/rs_shyam`, `scenes/rs_family`, `scenes/rs_banker_desk`
- icons: `scenes/rs_house_modern`, `scenes/rs_bank`, `scenes/rs_loan_doc_check`, `scenes/rs_calculator`, `scenes/rs_calendar`, `scenes/rs_clock`,
  `scenes/rs_wallet`, `scenes/rs_cash_stacks`, `scenes/rs_jar_{future,emergency,education}`, `scenes/rs_growth_coins`, `scenes/rs_rate_updown`,
  `scenes/rs_{grocery,electricity,water,bus,books,hospital,medicine}`, `scenes/rs_invest_board`, `scenes/rs_card_{house_coins,bank_rate,calendar_clock}`, `scenes/rs_scale_rate_time`
- story panels (numbers baked in): `scenes/rs_loan_docs_pair`, `scenes/rs_two_houses`, `scenes/rs_bank_approval`, `scenes/rs_ram_emi_slip` (77,530),
  `scenes/rs_shyam_emi_slip` (73,376), `scenes/rs_calc_4154`, `scenes/rs_years_20_30`, `scenes/rs_stack_186`, `scenes/rs_stack_264`, `scenes/rs_budget_man`,
  `scenes/rs_think_1cr_90` / `scenes/rs_loan_approved_90` (show 90.30 L; exact is 90.29 L), `scenes/rs_invest_path`, `scenes/rs_spend_path`, `scenes/rs_life_timeline`

## Simple Money Formula (user's sheets `_sheets/mf_*.png`, Dec 2026; office worker in white shirt + navy tie)
- worker: `scenes/mf_worker_laptop`, `scenes/mf_worker_shocked` (from `mf_a_clean.png`, speech bubbles removed), `scenes/mf_pose_{point,think,cheer,present}`, `scenes/mf_worker_income`
- money character: `scenes/mf_money_sleeping`, `scenes/mf_money_sleep_green`, `scenes/mf_money_working`, `scenes/mf_sleep_to_work`
- text art: `scenes/mf_bubble_you_work`, `scenes/mf_bubble_money_sleeps`, `scenes/mf_title_formula`, `scenes/mf_step{1..5}_banner`, `scenes/mf_reinvest_tagline`,
  `scenes/mf_formula_freedom`, `scenes/mf_tagline_money_work`
- icons: `scenes/mf_bulb`, `scenes/mf_journey`, `scenes/mf_c_{work,chart,property,relax}`, `scenes/mf_share_chart`, `scenes/mf_skill_knowledge_effort`, `scenes/mf_cash_stack`,
  `scenes/mf_shop`, `scenes/mf_house`, `scenes/mf_income_split`, `scenes/mf_jars`, `scenes/mf_wallet_calc_bank`, `scenes/mf_assets_row`, `scenes/mf_asset_{shares,fd,business,rental}`,
  `scenes/mf_reinvest_cycle`, `scenes/mf_growth_bars`, `scenes/mf_wealth_jar`, `scenes/mf_shield`, `scenes/mf_{earn_skill,save_discipline,grow_art}`,
  `scenes/mf_bars_income_expense`, `scenes/mf_clock_freedom`, `scenes/mf_man_cheer`, `scenes/mf_man_dreaming` (blue-shirt man)

## 6 Financial Mindsets (`gm_story.png`, `gm_assets.png`)
- `scenes/gm_*` (50): storyboard panels and asset crops from the user's sheets (rect mode), e.g.
  `gm_rich_suit_thinking`, `gm_saver_green`, `gm_entrepreneur_customers`; full list in `GM_STORY` / `GM_ASSETS`
  in `scripts/build_asset_library.py`. Used in `projects/six-mindsets`.

## Job vs Business (`jb_story.png`)
- `scenes/jb_*` (15): storyboard panels without their header strips (age25_friends, job_first_step, salary_credited,
  money_flow, business_start, business_expenses, six_months_no_profit, year3_salary, business_profit_chart,
  job_building_wealth, business_success, business_risk, 7years_side_by_side, real_comparison, which_path).
  Used in `projects/job-vs-business` with the generic dark scene type `dk-panel` (`src/scenes/film/DarkPanel.tsx`).

## SSF Medical Claim (`ssf_sheet.png`)
- `scenes/ssf_*` (24): reusable employee poses (standing, question, sick, fist, laptop), doctor, hospital, patient in bed,
  and the info panels (salary_contribution, hook_title, eligibility, opd_ipd, opd_benefit, ipd_benefit, example, 60months,
  critical, documents, network_hospital, direct_settlement, portal, claim_steps, attention, key_message).
  Used in `projects/ssf-medical-claim` (`dk-panel`).

## CFO Perspective (`cfo_people/charts/badges/board/cards.png`)
- `scenes/cfo_*` (45): executives (report, folder, ops gear, sales briefcase, women with arms crossed / calculator), props
  (invoices+clock, handshake contract, laptop dashboard, wallet, receipts, target), dark chart tiles `cfo_ch_*`, gold title
  badges `cfo_b_*` (finance/leadership problem, explaining variance, owning the cause, shared accountability, action plan, ...),
  boardroom panels `cfo_bd_*`, chart cards `cfo_c_*` (incl. accountability hierarchy). Used in `projects/cfo-perspective`.

## Salary investment options (`inv_icons/years/badges/story/chars/charts.png`)
- `scenes/inv_*` (45): finance props (salary cash, RD jar + calendar, bank + passbook, FD lock + certificate, retirement piggy,
  EPF contribution, family umbrella, MF portfolio, stock laptop, IPO phone, govt bond, gold + insurance), 10/20/30-year cards,
  number badges `inv_b_*`, story panels `inv_st_*` (salary credited, bank RD/FD, advisor, IPO at home, family documents, happy family),
  standing characters `inv_ch_*` (employee, payslip woman, banker in topi, fund manager, investor at desk, insurance agent,
  elderly couple, family under umbrella, saver with jar), chart cards `inv_cc_*` (RD, NAV, stock, gold, SSF %, monthly).
  Used in `projects/salary-invest-11`.

## First 5,000 (`ff_info.png`, `ff_story.png`)
- `scenes/ff_*` (28): flat illustrated young professional (dreamer, planner checklist, handshake, delivery done, accounts,
  no-loan, burnout, balance, confident), income mountain / staircase (NPR 5K→100K), customers math, income creation vs scaling,
  revenue–cost–profit, cash-flow cycle and chart, funnel, risk vs opportunity scale, shield checklist, target, skill icons,
  5-step flow, revenue/profit/cash venn, start-small checklist, motto strip (Think Big / Start Small / Manage Risk / Scale Smart).
  Used in `projects/first-5000` (card theme, navy palette).

## Biratnagar Jute Mills (`jm_future.png`, `jm_history.png`, `jm_photos.png`, `jm_title.png`)
- `scenes/jm_*` (45): photo-style mill exterior / machinery / jute field / old production floor (`jm_ph_*`), aerial land (`jm_land_67`),
  1947 labour movement, timeline, ownership donut, govt share 16→46.5%, weak reasons, performance decline, loan growth,
  legacy liability, land split, old building / machinery / missing spare parts / staff, revival investment, value-added
  products, eco packaging, India market map, contract farming, investment models, incentives, cost / production / unit
  economics cards, risks, stakeholders, conclusion, supply chain, brownfield vs greenfield, opportunities, challenges,
  title hero (`jm_hero`, `jm_hero_mill`). Used in `projects/jute-mill` (16:9 `doc` scenes).

## Business Clinic EP01 (`bc_clinic01.png`, 5x5 grid, upscaled x2 with `scripts/crop_upscale.py`)
- `scenes/bc_*` (25): Nepali shop owner in blue shirt (shop front, QR sale, stressed at desk, confused cartoon, tax doubt cartoon,
  issuing bill, confident), customer leaving, finance team (meeting, happy), phone payment success, printer error, bank / sales /
  bill documents, three records, bill under magnifier, matched records, verified stack, bill warning, payment flow,
  exceptions dashboard, mess-to-files, cash/bank/QR, book/shield/growth. Landscape crops: use `"cardShape": "wide"`.

## Business Clinic EP02 (`bc_clinic02.png`), Cinema Popcorn (`gg_cinema_popcorn.png`), Working Capital (`gg_working_capital.png`)
- `scenes/bc2_*` (25): retail owner (worried, cash drawer), ten generic products, warehouse, finance team, margin / holding-period
  charts, cash locked in a box, dusty boxes + calendar, cash cycle, inventory bottleneck, dashboards, handshake.
- `scenes/cin_*` (22): cinema hall, Rs. 400 ticket, Rs. 500 popcorn, confused customer, Financial Funda, revenue sharing,
  popcorn counter, ticket / popcorn contribution tables, contribution bars + 50% / 84% donuts, captive market, limited
  alternatives, business lesson, acquisition vs profit product, product-wise analysis, three roles, revenue vs profit driver,
  revenue mix, insights, phone Follow. Off-white backgrounds were whitened for the white flow style.
- `scenes/wc_*` (27): glasses-wearing navy-suit presenter (think, idea, arms crossed, clipboard, presenting, bulb), supplier
  handshake (dhaka topi), thumbs-up customer, warehouse, truck, operating cycle, bank, cash + coins, shelves, team, calendar,
  profit easel, calculator, Day 0/15/30/75 timeline, CCC formula (30 + 45 − 15 = 60), optimize inventory / faster receivable /
  optimize payable icons, right use / wrong use of loans, Profit ≠ Cash scale.

## One Crore investment (`gg_one_crore.png`)
- `scenes/oc_*` (19): presenter poses (think, idea, present, clipboard, fist), Rs 1,00,00,000 cash pile, real estate, NEPSE laptop,
  business shop, bank + FD certificate, pros/risk cards for each option (re/share/biz/fd_card), thinking about 4 options,
  return-vs-risk balance, diversification wheel, 4 decision factors, "तपाईंको रोजाइ?" poll clipboard.
- `scripts/clean_edges.py <png>...` removes neighbour slivers along crop edges.

## Emotional Finance (`gg_emotional_finance.png`)
- `scenes/ef_*` (21): emotion puppets (लोभ/डर/अहंकार/खुसी), thinking with heart-vs-money balance, income up / wealth flat,
  money flying from wallet, greed BUY, fear SELL, ego car + loan, salary excitement shopping, sad online shopping, happy box,
  worried expenses, logic vs emotion brain, blue brain with 3 questions, question cards 1-3, emotion (short) vs years (long),
  breaking free, financial plan, slogan "पैसाको निर्णय भावनाले होइन, विवेकले गर्नुहोस्।", emotion poll + Comment Below.

## Stock Broker (`gg_stock_broker.png`)
- `scenes/sb_*` (20): profit/commission/loss investors, Share Brokerage office, active vs slow market offices, Nepal brokerage
  commission slab table (0.36%-0.24%), commission distribution pie (Broker/NEPSE/SEBON), market cycle, trading volume bars,
  active/slow market examples (48 L / 9.6 L), operating profit/loss tables, happy/worried/sad broker, credit/liquidity/
  financing/regulatory risk icons, key takeaway (profit -> reserve -> sustainability).
  (Prefix `sb_`, not `bk_`: `bk_*` is the earlier banking set.)

## Income Sources 2027 (`gg_income_2027_a.png`, `gg_income_2027_b.png`)
- `scenes/is_*` (24): hook "2027 मा पैसा कमाउने TOP 5", numbered panels 01-05 (AI & Automation, Content Creation, Freelancing &
  Remote Jobs, Online Business, Investment & Asset Income with risk note), AI man + robot, creator, freelancer (Upwork/Fiverr),
  online shop man, investor, thinking man, learn -> idea, skill books, growth man, goal target, money plant, TOP 5 badge,
  Build Skills / Create Value / Earn Better cards + slogan, key-skills strip, learning journey strip.

## FD: Saving or Investment (`gg_fd_saving.png`)
- `scenes/fs_*` (28): glasses man in green jacket (think, idea, ok + cash, laptop, writing, presenting), bank, "FD Saving or
  Investment?" bubble, piggy vs investment, Saving vs Investment, saving/investment jars, salary, bills, NPR 1,00,000 bag,
  safe, bank desk FD, FD details card, calculator 1,00,000 x 5% = 5,000, total 1,05,000 card, coin plant, FD low risk card,
  Low Risk ≠ Zero Risk, FD 5% < inflation 7%, "Saving builds capital" / "Investment helps it grow", Learn/Earn/Grow badges.
  (Prefix `fs_`: `fd_*` is an earlier set.)

## Cash vs Digital Payment (`gg_digital_payment.png`)
- `scenes/dp_*` (28): navy-suit glasses man (think, phone + cash, stressed at laptop, idea, thumbs-up shield, scanning QR),
  पसल shop with QR Pay, payment successful / failed phones, mobile banking / digital wallet "service unavailable",
  network + server down, cyberattack, data theft, system disruption, bank with lock shield, vault, "4 Financial Safety Tips",
  tip cards 01-04 (emergency cash, multiple payment options, never share OTP/PIN, verify before you pay), QR pay at shop /
  restaurant, supermarket, technology vs risk-management scale, phone + wallet man, "Digital for Convenience. Cash for Backup."
