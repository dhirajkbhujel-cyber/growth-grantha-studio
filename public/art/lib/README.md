# Growth Grantha cartoon asset library

The user's own 3D cartoon assets (characters, icons, scenes), cut out to transparent PNG at 2x. Reuse them in any video;
do not redraw them. Originals: `_sheets/`. Rebuild: `python3 scripts/build_asset_library.py <characters.png> <icons.png> <scenes.png>`.
New sheet on a white background: `python3 scripts/extract_assets.py <sheet> <out_dir>` makes numbered cut-outs + a contact sheet,
then add named boxes to `scripts/build_asset_library.py`.

In a scene: `import {Art} from '../../components/Art';` then `<Art name="characters/owner_thinking" h={300} float={3} />`.
The art has a light 3D style; it sits well on the dark green Growth Grantha background (`src/scenes/ham/Scenes.tsx` kit).

## characters

Cast: `owner_*` = business owner (cardboard-box head, dark green suit, gold tie); `custA_*` = Customer A / corporate buyer (navy suit, glasses); `custB_*` = Customer B / small shopkeeper (green cap and apron).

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
