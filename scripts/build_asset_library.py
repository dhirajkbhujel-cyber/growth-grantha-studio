#!/usr/bin/env python3
"""Build the reusable cartoon asset library (public/art/lib) from the user's own asset sheets
(white background). Each object is cut out to a transparent PNG at 2x.

  python3 scripts/build_asset_library.py

Pass sheet file names to rebuild only those (e.g. `lego_icons.png`).
Reads the original sheets from public/art/lib/_sheets (copy a new sheet there first, then add its boxes to SHEETS).
Boxes are (x0, y0, x1, y1) in sheet pixels.
"""
import json
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from extract_assets import cutout  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/art/lib'

CHAR = {
    'owner_full_arms_crossed': (91, 14, 291, 451),
    'custA_full_briefcase': (356, 0, 578, 448),
    'custB_full_arms_crossed': (656, 21, 843, 447),
    'owner_presenting': (17, 453, 321, 679),
    'owner_thinking': (17, 679, 222, 903),
    'owner_celebrate': (331, 452, 593, 683),
    'owner_shocked': (657, 455, 898, 683),
    'owner_laptop': (280, 684, 578, 899),
    'owner_two_customers': (579, 680, 917, 893),
    'owner_handshake_custA': (61, 892, 460, 1145),
    'owner_laptop_cheer': (521, 890, 870, 1146),
    'custA_arms_crossed': (27, 1138, 231, 1389),
    'custA_thumbsup_vip': (246, 1138, 469, 1389),
    'custA_looking_up': (497, 1138, 697, 1389),
    'custA_thinking': (723, 1141, 934, 1389),
    'custB_presenting': (18, 1391, 281, 1651),
    'custB_thumbsup': (271, 1385, 462, 1651),
    'custB_clipboard': (483, 1388, 694, 1651),
    'custB_cheer': (705, 1385, 926, 1651),
}
ICON = {
    'checklist': (22, 6, 225, 242), 'boxes_pallet': (222, 9, 474, 224), 'bar_chart': (463, 19, 654, 226),
    'calculator': (662, 27, 829, 229), 'document_table': (844, 18, 1015, 230), 'bank': (809, 232, 1032, 446),
    'invoice_unpaid': (30, 246, 203, 455), 'invoice_paid': (232, 246, 406, 457), 'calendar': (424, 253, 618, 446),
    'clock': (622, 251, 816, 456), 'cash_cycle': (24, 454, 223, 641), 'truck': (235, 476, 486, 635),
    'fuel_pump': (498, 462, 656, 635), 'headset': (659, 465, 830, 629), 'folder_docs': (847, 459, 1015, 631),
    'vip_badge': (643, 627, 818, 838), 'question': (856, 636, 992, 828), 'open_box': (21, 657, 274, 826),
    'arrow_cash_in': (293, 646, 609, 742), 'arrow_cash_out': (287, 734, 602, 831), 'dashboard': (20, 835, 494, 1036),
    'table_blank': (504, 837, 1024, 1036), 'waterfall_chart': (19, 1034, 489, 1236), 'scale': (504, 1029, 740, 1232),
    'price_tag': (749, 1041, 1024, 1231), 'checklist_doc': (220, 1234, 378, 1418), 'chart_up': (398, 1236, 570, 1402),
    'chart_down': (587, 1238, 770, 1403), 'calendar_clock': (20, 1241, 204, 1423), 'tick': (783, 1262, 907, 1393),
    'cross': (903, 1262, 1031, 1396), 'divider_brand': (29, 1403, 1012, 1512),
}
SCENE = {
    'custA_clipboard_thumbsup': (6, 6, 232, 293), 'warehouse': (215, 6, 655, 293), 'delivery_truck_open': (640, 6, 941, 293),
    'invoice_pending': (8, 277, 168, 480), 'calendar_due': (162, 277, 292, 480), 'clock_coins': (285, 277, 432, 480),
    'bank_building': (428, 277, 628, 480), 'money_bag_cash': (608, 277, 795, 480), 'fuel_nozzle': (764, 298, 941, 474),
    'support_agent': (0, 473, 302, 718), 'custB_handshake_custA': (539, 475, 941, 726), 'custB_warehouse': (298, 486, 534, 719),
    'custB_clipboard_warehouse': (3, 716, 284, 940), 'invoice_paid_phone': (285, 730, 501, 939), 'cash_return': (508, 733, 706, 923),
    'delivery_truck': (700, 756, 941, 922), 'meeting_three': (1, 940, 571, 1167), 'terms_icons': (558, 976, 941, 1121),
    'owner_dashboard_review': (8, 1161, 452, 1421), 'owner_scale': (481, 1157, 933, 1417),
    'volume_leak': (0, 1415, 441, 1672), 'custB_growth': (446, 1424, 921, 1667),
}

# real-estate set (sheet A: characters, sheet B: property / finance art)
RE_CHAR = {
    'owner_full_welcome': (0, 5, 250, 298), 'owner_full_point_up': (250, 5, 440, 298), 'owner_full_presenting': (437, 10, 640, 298),
    'owner_full_clipboard': (639, 14, 832, 299), 'owner_full_thinking': (827, 0, 1006, 299), 'owner_full_surprised': (1004, 0, 1180, 299),
    'owner_full_cheer': (1180, 8, 1360, 299), 'owner_full_laptop': (1355, 8, 1536, 299),
    'landowner_thumbsup': (0, 300, 225, 595), 'landowner_deed': (222, 300, 440, 595), 'engineer': (440, 300, 622, 595),
    'banker': (622, 323, 808, 593), 'shopkeeper': (820, 308, 1013, 599), 'investor': (1006, 304, 1190, 595), 'family': (1190, 304, 1536, 595),
    'owner_handshake_landowner': (29, 584, 303, 808), 'owner_pay_landowner': (323, 583, 585, 801), 'owner_calculator_desk': (590, 591, 917, 805),
    'owner_magnify_land': (926, 591, 1194, 810), 'owner_map': (1194, 600, 1536, 800), 'owner_chart_board': (10, 803, 309, 1024),
    'owner_laptop_alarm': (292, 807, 552, 1024), 'owner_growth_arrow': (555, 805, 840, 1022), 'owner_apartment': (848, 805, 1187, 1020),
    'owner_house_vs_apartment': (1175, 801, 1536, 1021),
}
RE_ICON = {
    'land_plot': (0, 4, 320, 216), 'land_deed': (324, 7, 519, 204), 'cash_coins': (502, 1, 715, 200), 'calculator_dark': (708, 7, 892, 200),
    'bank_classic': (893, 1, 1100, 200), 'loan_document': (1100, 1, 1311, 207), 'interest_growth': (1300, 16, 1530, 203),
    'price_tags_property': (9, 203, 262, 395), 'ledger_book': (264, 202, 462, 397), 'ledger_open': (462, 211, 701, 390),
    'timeline_5': (707, 219, 1115, 356), 'chart_up_gold': (1114, 216, 1295, 388), 'map_pin': (1290, 208, 1534, 388),
}
RE_SCENE = {
    'excavator': (4, 385, 300, 577), 'road_roller': (304, 385, 620, 575), 'hospital': (625, 385, 925, 560), 'school': (930, 385, 1195, 560),
    'shops': (1200, 385, 1536, 560), 'neighborhood': (0, 579, 502, 829), 'house_single_storey': (495, 622, 934, 817),
    'apartment_tower': (943, 548, 1229, 825), 'blueprint_regulation': (1229, 562, 1535, 819), 'dashboard_people': (5, 832, 231, 1010),
    'sector_icons': (244, 847, 556, 1005), 'arrows_gold': (543, 869, 748, 992), 'waterfall_blocks': (734, 844, 1046, 1017),
    'land_compare': (1052, 829, 1529, 1019),
}
# "From Financial Survival to Wealth Creation" sheets: Ramesh = box-head in everyday clothes (green shirt).
WL_CHAR = {
    'ramesh_bills_stress': (5, 5, 324, 282), 'ramesh_calculator_worried': (318, 18, 548, 268), 'ramesh_training': (553, 5, 868, 272),
    'ramesh_job_offer': (882, 5, 1196, 272), 'ramesh_savings_12months': (8, 283, 398, 518), 'ramesh_customer_payment': (18, 518, 342, 718),
    'ramesh_family': (888, 518, 1196, 718), 'ramesh_staircase': (8, 982, 362, 1302),
}
WL_ICON = {
    'emergency_fund': (418, 283, 712, 522), 'equipment_set': (736, 288, 1178, 512), 'reinvest_cycle': (643, 538, 887, 702),
    'tile_house_rent': (16, 726, 162, 840), 'tile_food': (163, 726, 294, 840), 'tile_education': (295, 726, 424, 840),
    'tile_transport': (425, 726, 552, 840), 'tile_health': (553, 726, 670, 840),
    'tile_edu_training': (698, 726, 817, 842), 'tile_employment': (822, 726, 947, 842), 'tile_market_demand': (950, 726, 1062, 842),
    'tile_fin_discipline': (1067, 726, 1192, 842), 'income_expense_scale': (18, 848, 322, 988), 'calculator_green': (352, 852, 468, 982),
    'pie_chart': (468, 866, 588, 982), 'coins_stack': (588, 878, 708, 982), 'bars_growth': (708, 848, 838, 982),
    'banner_surplus_creation': (398, 1182, 772, 1302), 'banner_opportunity': (808, 1182, 1172, 1302),
}
WL_SCENE = {'workshop_shop': (368, 532, 642, 718)}
WS_CHAR = {
    'ramesh_family_worried': (153, 8, 528, 206), 'ramesh_class_training': (148, 213, 462, 407), 'ramesh_worker_cap': (868, 213, 1002, 402),
    'ramesh_counter_customer': (886, 612, 1192, 728), 'ramesh_customers_queue': (393, 820, 668, 968),
    'ramesh_climb_steps': (506, 983, 872, 1178), 'ramesh_family_shop': (872, 983, 1196, 1182),
}
WS_ICON = {
    'bills_list': (528, 8, 702, 198), 'wallet_empty': (700, 18, 818, 192), 'calculator_orange': (818, 48, 918, 192),
    'training_certificate': (463, 248, 577, 397), 'tools_laptop': (578, 226, 778, 318), 'apprenticeship_badge': (616, 313, 748, 402),
    'job_contract': (768, 258, 872, 402), 'annual_savings_calendar': (583, 422, 752, 582), 'savings_jar': (758, 428, 872, 582),
    'coins_growth': (883, 422, 1032, 578), 'monitor_dashboard': (1033, 443, 1188, 582), 'emergency_shield': (158, 612, 322, 788),
    'safe_cash_medkit': (322, 622, 503, 788), 'equipment_receipt': (513, 618, 662, 772), 'equipment_tools': (660, 618, 888, 772),
    'reinvest_cycle_arrows': (668, 828, 832, 962),
}
WS_SCENE = {'repair_shop': (163, 798, 397, 972)}
# areas (output px) to clear: stray bits of a neighbouring object that the box cannot exclude
ERASE = {'ramesh_bills_stress': [(590, 0, 638, 300)]}

# foneLoan / digital-lending sheets: owner_* = the narrator mascot; ramesh_loan_* and suresh_* = cartoon employees.
LN_ICON = {
    'phone_loan_hand': (0, 15, 272, 292), 'bank_green': (288, 28, 512, 232), 'house_green': (518, 38, 768, 222),
    'land_deed_plot': (778, 28, 1018, 262), 'phone_transfer': (1028, 38, 1298, 242), 'bank_passbook': (18, 328, 252, 502),
    'laptop_analytics': (248, 313, 518, 507), 'banker_moneybag': (518, 318, 718, 492), 'transfer_arrows': (723, 328, 892, 482),
    'scale_green': (898, 313, 1112, 502), 'loan_contract_chain': (1118, 303, 1292, 502), 'calendar_checks': (8, 553, 218, 747),
    'check_badge': (228, 558, 402, 732), 'nepal_map': (400, 558, 662, 692), 'phone_approved_cash': (673, 528, 828, 757),
    'calendar_due': (868, 553, 1072, 742), 'calendar_checklist_coins': (1083, 548, 1302, 752), 'cart_boxes': (8, 778, 208, 952),
    'hospital_icon': (208, 778, 417, 942), 'medical_bill': (413, 773, 582, 947), 'calculator_slim': (588, 778, 767, 932),
    'receipt_percent': (773, 778, 952, 947), 'coins_percent': (968, 788, 1117, 947), 'coins_gear': (1143, 793, 1297, 947),
    'warning_notice': (8, 993, 202, 1162), 'credit_gauge': (193, 1008, 382, 1152), 'debt_cycle': (393, 973, 612, 1197),
    'liquidity_bridge': (613, 988, 967, 1152), 'follow_button': (978, 1018, 1152, 1172), 'comment_bubble': (1158, 1023, 1302, 1152),
}
LN_PANEL = {
    'owner_no_collateral_phone': (5, 5, 305, 507), 'bank_network_phone': (310, 5, 612, 507), 'ramesh_loan_hospital_bill': (617, 5, 917, 507),
    'bridge_to_payday': (922, 5, 1222, 507), 'suresh_deficit_cycle': (1227, 5, 1531, 507), 'calculator_bill_desk': (5, 513, 305, 1018),
    'fast_vs_decision': (310, 513, 612, 1018), 'phone_to_schedule': (617, 513, 917, 1018), 'future_to_present': (922, 513, 1222, 1018),
    'owner_balancing': (1227, 513, 1531, 1018),
}
LN_CHAR = {
    'owner_open_hand': (5, 8, 252, 302), 'owner_phone_tap': (253, 13, 472, 302), 'owner_question': (473, 0, 717, 302),
    'owner_phone_approved': (713, 23, 957, 302), 'owner_follow': (958, 13, 1196, 302), 'ramesh_loan_stress': (5, 318, 207, 577),
    'ramesh_loan_reading_bill': (208, 323, 457, 577), 'ramesh_loan_phone_happy': (458, 318, 712, 577), 'banker_desk': (708, 318, 987, 577),
    'doctor': (983, 318, 1196, 577), 'suresh_tired': (18, 583, 217, 842), 'suresh_wallet': (218, 583, 427, 842),
    'suresh_cash_cycle': (423, 583, 712, 837), 'suresh_head_hands': (713, 583, 947, 842), 'suresh_phone': (948, 588, 1196, 842),
    'family_hospital': (3, 848, 412, 1082),
}
LN_ICON2 = {
    'phone_bank_coins': (428, 848, 592, 1077), 'cash_bundle': (583, 908, 717, 1002), 'calendar_plain': (718, 878, 872, 1047),
    'calculator_plain': (878, 883, 1027, 1047), 'bars_up': (1018, 888, 1182, 1042), 'bank_temple': (3, 1098, 217, 1297),
    'house_two': (223, 1108, 452, 1287), 'land_fence': (453, 1138, 657, 1292), 'cart_empty': (653, 1108, 832, 1282),
    'laptop': (828, 1133, 1002, 1287), 'checklist_magnifier': (1003, 1093, 1196, 1307),
}
# Finance-function sheets: cream icon sheet + full scene panels (kept whole, rounded).
FF_ICON = {
    'box_closed': (28, 28, 252, 237), 'box_open': (253, 28, 527, 247), 'box_checked': (548, 28, 777, 237), 'boxes_stack': (798, 23, 1067, 227),
    'box_invoices': (13, 248, 277, 467), 'box_coins': (273, 253, 532, 472), 'box_invoice_coins': (528, 248, 792, 472),
    'boxes_pallet2': (798, 243, 1072, 462), 'invoice_doc': (28, 503, 217, 707), 'invoice_stack': (233, 498, 432, 712),
    'ledger_green': (438, 503, 652, 707), 'calculator_cream': (658, 513, 847, 707), 'checklist_clip': (863, 498, 1057, 712),
    'bank_label': (18, 718, 232, 897), 'coins_rupee': (243, 728, 462, 897), 'cash_stacks': (468, 733, 672, 882),
    'money_bag_rupee': (683, 723, 852, 897), 'rupee_cycle': (868, 723, 1042, 892), 'chart_arrow_bars': (28, 903, 237, 1067),
    'chart_line_bars': (248, 903, 447, 1067), 'pie_green': (463, 913, 632, 1067), 'donut_green': (658, 913, 827, 1067),
    'erp_laptop': (828, 918, 1072, 1072), 'cloud_network': (23, 1083, 237, 1252), 'gears': (253, 1083, 432, 1247),
    'sync_arrows': (478, 1088, 642, 1242), 'padlock': (688, 1083, 842, 1252), 'shield_check': (878, 1083, 1042, 1252),
    'question_gold': (38, 1258, 202, 1442), 'target_arrow': (248, 1253, 442, 1442), 'report_chart': (468, 1268, 627, 1442),
    'calendar_check2': (658, 1263, 842, 1442), 'magnifier_gold': (868, 1263, 1042, 1442),
}
FF_PANEL = {
    'owner_dilemma': (0, 0, 1024, 450), 'team_paperwork': (0, 452, 511, 799), 'automation_robot': (514, 452, 1024, 799),
    'capital_locked': (0, 801, 511, 1126), 'capital_to_bank': (514, 801, 1024, 1126), 'analyst_magnifier': (0, 1128, 511, 1536),
    'business_growth': (514, 1128, 1024, 1536),
}
# Bank / credit-creation sheets (fake checkerboard background -> 'checker' mode)
BK_B = {
    'bk_bank_money': (0, 5, 300, 248), 'bk_nrb': (310, 10, 605, 268), 'bk_deposit_vs_currency': (610, 10, 900, 255),
    'bk_question_bank': (910, 15, 1210, 250), 'bk_credit_network': (1220, 10, 1520, 262),
    'bk_loan_application': (0, 305, 312, 522), 'bk_loan_approved_phone': (318, 305, 598, 528),
    'bk_printer_zero': (598, 315, 905, 520), 'bk_balance_sheet': (935, 295, 1205, 535), 'bk_nepal_sectors': (1225, 280, 1525, 520),
    'bk_repay_balances': (0, 578, 302, 762), 'bk_regulation': (305, 548, 605, 762), 'bk_money_vs_wealth': (610, 578, 905, 752),
    'bk_productive': (918, 565, 1235, 752), 'bk_bubble': (1250, 545, 1500, 765), 'bk_withdraw_queue': (0, 778, 360, 1020),
    'bk_bank_run': (375, 785, 735, 1020), 'bk_pillars': (770, 775, 1100, 1015),
}
BK_A = {
    'bk_money_to_gold': (1030, 15, 1300, 245), 'bk_banks_growth': (680, 10, 1000, 248), 'bk_printer_phone': (958, 280, 1300, 505),
    'bk_bubble_cracked': (700, 765, 960, 975), 'bk_liquidity_alarm': (25, 980, 345, 1175), 'bk_money_neq_farm': (0, 790, 345, 960),
    'bk_cash_queue': (965, 770, 1312, 965), 'bk_teller_cash': (665, 535, 985, 760), 'bk_nepal_map_green': (320, 535, 655, 755),
    'bk_network_people': (5, 280, 325, 505), 'bk_loan_desk': (335, 285, 650, 505), 'bk_balance_sheet_big': (30, 535, 305, 760),
    'bk_pillars_white': (390, 968, 740, 1195),
}
# Dell / working-capital sheets: entre_* = young entrepreneur in navy blazer (dark studio sheet -> 'ai' cut-out),
# dl_* = illustrated scene panels, ph_* = realistic photos (kept whole), icons on a soft gradient ('ai').
def grid(names, xs, ys):
    return {n: (xs[i % len(xs)][0], ys[i // len(xs)][0], xs[i % len(xs)][1], ys[i // len(xs)][1]) for i, n in enumerate(names)}


DL_CHAR = grid(['entre_wallet_empty', 'entre_thinking', 'entre_pointing', 'entre_phone_cheer', 'entre_handshake_supplier',
                'entre_with_advisor'], [(0, 512), (512, 1024), (1024, 1536)], [(0, 512), (512, 1024)])
DL_SCENE = grid(['dl_warehouse_cash_locked', 'dl_online_order', 'dl_assembly_line', 'dl_supplier_delivery', 'dl_shop_qr_payment',
                 'dl_owner_cashflow_think'], [(3, 495), (520, 1015), (1041, 1529)], [(38, 495), (547, 1001)])
DL_PHOTO = grid(['ph_pc_assembly_floor', 'ph_technician_pc', 'ph_warehouse_pcs', 'ph_shop_owner', 'ph_qr_payment_box',
                 'ph_shop_handshake'], [(7, 509), (518, 1021), (1027, 1529)], [(7, 508), (516, 1016)])
DL_ICON = grid(['desktop_pc_green', 'motherboard_ram', 'boxes_three', 'truck_green_box', 'invoice_green', 'calendar_check_gold',
                'phone_bank_card', 'cash_npr_coins', 'invoice_customer_in', 'invoice_supplier_out', 'wallet_green_cash', 'cash_cycle_gold'],
               [(0, 384), (384, 768), (768, 1152), (1152, 1536)], [(0, 341), (341, 683), (683, 1024)])
# Product-profitability (toy bricks) sheets: toyowner_* = Nepali toy-shop owner (dhaka topi, navy blazer, 'ai' cut-out),
# lg_* = cinematic illustrative scenes (toy company turnaround), ph_* realistic photos; icons on a colourful gradient ('ai').
LG_ICON = grid(['bricks_pile', 'brick_toy_box', 'pallet_boxes', 'toy_factory', 'toy_basket', 'cash_green_coins', 'calculator_navy',
                'report_pie_bars', 'chart_down_red', 'chart_up_green', 'scissors_ribbon', 'scale_brick_coins'],
               [(0, 384), (384, 768), (768, 1152), (1152, 1536)], [(0, 341), (341, 683), (683, 1024)])
LG_CHAR = grid(['kid_brick_house', 'toyowner_box_puzzled', 'toyowner_report', 'toyowner_calculator', 'toyowner_shelf',
                'toyowner_pointing'], [(0, 512), (512, 1024), (1024, 1536)], [(0, 512), (512, 1024)])
LG_PHOTO_A = grid(['ph_child_parent_bricks', 'ph_hands_bricks', 'ph_brick_factory', 'ph_toy_store_shelves', 'ph_owner_reviewing_docs',
                   'ph_owner_with_accountant'], [(5, 509), (516, 1021), (1028, 1532)], [(5, 506), (514, 1019)])
LG_PHOTO_B = grid(['lg_child_brick_house', 'lg_exec_worried_warehouse', 'lg_brick_machine_line', 'lg_exec_meeting',
                   'lg_exec_sorting_boxes', 'lg_exec_relaxed_growth'], [(8, 502), (521, 1016), (1035, 1529)], [(7, 503), (520, 1016)])
# Home-loan sheets: hl_* couple / banker cut-outs ('ai'), icons on gradient ('ai'), photos kept whole.
HL_CHAR = grid(['hl_couple_dreaming', 'hl_couple_keys', 'hl_couple_worried_bills', 'hl_banker_woman', 'hl_couple_reviewing_loan',
                'hl_man_explaining'], [(0, 512), (512, 1024), (1024, 1536)], [(0, 512), (512, 1024)])
HL_ICON = grid(['house_modern_green', 'bank_classic_green', 'house_key_gold', 'cash_npr_stack', 'home_loan_contract', 'calendar_green_navy',
                'calculator_navy_green', 'wallet_family_home', 'house_construction', 'growth_board', 'interest_coins_arrow',
                'house_coins_down'], [(0, 384), (384, 768), (768, 1152), (1152, 1536)], [(0, 341), (341, 683), (683, 1024)])
HL_PHOTO_A = grid(['ph_family_new_home', 'ph_couple_keys_handover', 'ph_couple_bank_meeting', 'ph_house_construction',
                   'ph_desk_calculator_keys', 'ph_parents_planning'], [(0, 507), (517, 1022), (1031, 1536)], [(0, 506), (516, 1024)])
HL_PHOTO_B = grid(['hl_family_dream_house', 'hl_couple_signing_loan', 'hl_house_two_stacks', 'hl_calendar_coins_compare',
                   'hl_loan_path_house', 'hl_family_planning_laptop'], [(10, 509), (519, 1020), (1030, 1536)], [(8, 506), (516, 1016)])
# Ford case study (user's sheets, Dec 2026): photos from the 8-panel storyboard, art from the clip-art bundle and the 24-panel storyboard
FD_PHOTO = {'ph_ford_cars': (12, 330, 505, 470), 'ph_ford_financing_doc': (270, 545, 505, 820),
            'ph_ford_assembly_robots': (250, 905, 505, 1125), 'ph_cfo_laptop_desk': (348, 1235, 505, 1520), 'fd_one_ford_icons': (540, 675, 1000, 835)}
FD_CLIP = {'fd_ford_hq_car': (222, 160, 408, 300), 'fd_capital_debt': (1008, 445, 1195, 690), 'fd_accounting_to_leadership': (218, 1015, 410, 1185),
           'fd_accounting_leadership_puzzle': (612, 1030, 805, 1185), 'fd_robots_car': (420, 455, 605, 690)}
FD_SB24 = {'fd_rev_profit': (12, 195, 190, 300), 'fd_dashboard_monitor': (775, 465, 955, 570), 'fd_chess_target': (395, 475, 575, 570),
           'fd_gear_calc_coins': (12, 465, 190, 570), 'fd_scale_cart_chart': (205, 715, 385, 815), 'fd_records_or_dashboard': (770, 755, 955, 806)}
# Cost of Psychology (user's sheets, Dec 2026): wedding invoice poster + checker-background icon sheet
PSY_POSTER = {'psy_social_invoice': (0, 0, 1024, 1536), 'psy_wedding_mandap_family': (0, 0, 1024, 400)}
PSY_ICON = {'psy_couple': (0, 0, 408, 325), 'psy_family_three_gen': (380, 25, 842, 310), 'psy_mandap': (850, 0, 1240, 310),
            'psy_invoice_blank': (1240, 25, 1530, 315), 'psy_loan_approved': (5, 335, 298, 610), 'psy_cash_coins': (300, 350, 602, 600),
            'psy_calculator': (602, 370, 808, 590), 'psy_brain_wallet': (818, 330, 1150, 610), 'psy_status_thoughts': (1155, 330, 1505, 612),
            'psy_savings_jar': (25, 612, 212, 845), 'psy_growth_coins': (225, 615, 462, 835), 'psy_house': (475, 625, 778, 825),
            'psy_education_books': (785, 640, 1002, 835), 'psy_parents_shield': (1008, 615, 1203, 840), 'psy_freedom_mountain': (1205, 620, 1530, 860),
            'psy_calendar_check': (5, 860, 228, 1024), 'psy_budget_checklist': (265, 845, 472, 1024), 'psy_piggy_bank': (495, 860, 695, 1024),
            'psy_target': (715, 845, 935, 1024), 'psy_scale_money_family': (945, 840, 1235, 1024), 'psy_growth_plant': (1250, 855, 1530, 1024)}
# Digital Service Tax (user's sheets, Dec 2026): 20-panel storyboard (kept whole) + asset sheet on white (platform logos supplied by the user)
DST_SB = grid(['dst_sb%02d' % i for i in range(1, 21)], [(3, 416), (421, 835), (840, 1252), (1258, 1670)],
              [(3, 210), (218, 455), (462, 648), (655, 812), (818, 940)])
DST_AS = {'dst_phone': (30, 10, 118, 172), 'dst_logo_facebook': (135, 52, 222, 138), 'dst_logo_instagram': (232, 52, 320, 138),
          'dst_logo_youtube': (328, 52, 422, 138), 'dst_logo_google': (428, 52, 518, 138), 'dst_logo_netflix': (522, 52, 608, 138),
          'dst_nepal_map': (618, 22, 868, 140), 'dst_intl_company': (895, 8, 1198, 168), 'dst_digital_transaction': (1222, 38, 1512, 160),
          'dst_economic_act': (18, 182, 232, 362), 'dst_timeline': (232, 212, 638, 322), 'dst_calculator': (648, 195, 782, 352),
          'dst_fin_statement': (802, 178, 1115, 372), 'dst_rev30_card': (1142, 192, 1330, 352), 'dst_rev31_card': (1335, 192, 1525, 352),
          'dst_threshold_bar': (8, 382, 382, 532), 'dst_netflix_invoice': (396, 372, 710, 542), 'dst_vat_dst_coins': (718, 398, 1122, 532),
          'dst_consumer_phone': (1128, 375, 1302, 532), 'dst_corporate_office': (1318, 378, 1532, 532),
          'dst_cloud_hosting': (18, 542, 182, 692), 'dst_business_software': (182, 548, 338, 692), 'dst_data_flow': (365, 555, 898, 692),
          'dst_id_signals': (912, 562, 1292, 668), 'dst_ird_nepal': (1298, 535, 1532, 692), 'dst_world_usa_nepal': (8, 702, 372, 882),
          'dst_tax_gap': (396, 698, 694, 878), 'dst_nepal_dst_card': (708, 702, 892, 862), 'dst_foreign_tax_card': (896, 702, 1080, 862),
          'dst_gauge_2767': (1082, 702, 1298, 862), 'dst_etr_table': (1294, 722, 1532, 842), 'dst_persp_legal': (22, 892, 158, 1012),
          'dst_persp_financial': (182, 888, 318, 1012), 'dst_persp_economic': (342, 888, 482, 1012), 'dst_gov_revenue': (528, 888, 712, 1014),
          'dst_business_case': (736, 888, 874, 1022), 'dst_consumer_group': (906, 888, 1054, 1022), 'dst_gg_wordmark': (1096, 895, 1528, 1004)}
# Ram & Shyam home-loan story (user's sheets, Dec 2026): Ram = navy shirt, Shyam = mustard shirt; icons sheet + story panels (kept whole)
RS_ICON = {'rs_ram_shyam': (0, 0, 448, 292), 'rs_ram': (0, 0, 238, 292), 'rs_shyam': (228, 0, 448, 292), 'rs_family': (455, 0, 832, 292),
           'rs_house_modern': (838, 8, 1208, 288), 'rs_bank': (1212, 8, 1536, 272), 'rs_banker_desk': (0, 298, 342, 528),
           'rs_loan_doc_check': (338, 308, 558, 512), 'rs_calculator': (782, 322, 928, 498), 'rs_calendar': (952, 328, 1142, 494),
           'rs_clock': (1158, 328, 1328, 494), 'rs_wallet': (1342, 328, 1536, 494), 'rs_cash_stacks': (28, 518, 388, 712),
           'rs_jar_future': (398, 522, 548, 698), 'rs_jar_emergency': (558, 528, 704, 698), 'rs_jar_education': (716, 528, 862, 698),
           'rs_growth_coins': (912, 512, 1184, 702), 'rs_rate_updown': (1232, 518, 1484, 698), 'rs_grocery': (28, 712, 224, 838),
           'rs_electricity': (232, 716, 368, 834), 'rs_water': (398, 716, 518, 834), 'rs_bus': (532, 722, 716, 834), 'rs_books': (728, 722, 884, 838),
           'rs_hospital': (898, 716, 1058, 834), 'rs_medicine': (1082, 722, 1198, 834), 'rs_invest_board': (1232, 708, 1494, 844),
           'rs_card_house_coins': (28, 862, 284, 1018), 'rs_card_bank_rate': (298, 862, 554, 1018), 'rs_card_calendar_clock': (568, 862, 824, 1018),
           'rs_scale_rate_time': (852, 852, 1174, 1018)}
RS_PANEL = {'rs_loan_docs_pair': (0, 0, 488, 272), 'rs_two_houses': (478, 28, 1062, 252), 'rs_bank_approval': (1068, 0, 1536, 262),
            'rs_ram_emi_slip': (0, 282, 278, 518), 'rs_shyam_emi_slip': (282, 282, 548, 518), 'rs_calc_4154': (545, 288, 722, 518),
            'rs_years_20_30': (748, 302, 1112, 502), 'rs_stack_186': (1112, 262, 1322, 522), 'rs_stack_264': (1318, 262, 1536, 522),
            'rs_budget_man': (0, 528, 562, 792), 'rs_think_1cr_90': (572, 528, 1018, 792), 'rs_loan_approved_90': (1038, 538, 1536, 792),
            'rs_invest_path': (0, 798, 332, 1012), 'rs_spend_path': (298, 798, 542, 1012), 'rs_life_timeline': (542, 798, 1536, 1024)}
# Simple Money Formula (user's sheets, Dec 2026): office worker in white shirt + tie, sleeping/working money bundle, step banners 01-05.
# Coins with the Indian rupee sign are left out; mf_d's man (blue shirt) differs from the office worker.
MF_A = {'mf_bubble_you_work': (392, 18, 748, 138), 'mf_money_sleeping': (592, 118, 884, 322),
        'mf_bubble_money_sleeps': (862, 0, 1192, 198), 'mf_pose_point': (18, 342, 238, 548),
        'mf_pose_think': (282, 342, 462, 548), 'mf_pose_cheer': (472, 342, 728, 548), 'mf_pose_present': (738, 342, 998, 548),
        'mf_bulb': (948, 328, 1092, 498), 'mf_title_formula': (1082, 356, 1524, 528), 'mf_journey': (28, 562, 1148, 728),
        'mf_c_work': (28, 566, 202, 728), 'mf_c_chart': (492, 566, 668, 728), 'mf_c_property': (728, 566, 898, 728), 'mf_c_relax': (966, 566, 1142, 728),
        'mf_share_chart': (1178, 586, 1342, 748), 'mf_step1_banner': (8, 748, 668, 838), 'mf_skill_knowledge_effort': (28, 848, 548, 1004),
        'mf_cash_stack': (828, 748, 1052, 884), 'mf_shop': (1108, 756, 1282, 884), 'mf_house': (1288, 752, 1518, 884)}
MF_A2 = {'mf_worker_laptop': (0, 0, 600, 332), 'mf_worker_shocked': (1150, 28, 1480, 322)}  # from mf_a_clean.png (speech bubbles whited out)
MF_B = {'mf_step2_banner': (178, 18, 1148, 112), 'mf_worker_income': (8, 98, 722, 432), 'mf_income_split': (418, 112, 1212, 622),
        'mf_jars': (892, 118, 1212, 622), 'mf_wallet_calc_bank': (58, 438, 732, 622), 'mf_step3_banner': (122, 658, 1138, 762),
        'mf_assets_row': (38, 788, 1292, 1192), 'mf_asset_shares': (268, 798, 502, 1078), 'mf_asset_fd': (512, 798, 752, 1078),
        'mf_asset_business': (758, 798, 1002, 1078), 'mf_asset_rental': (1022, 798, 1282, 1078)}
MF_C = {'mf_step4_banner': (202, 28, 1332, 192), 'mf_reinvest_tagline': (282, 198, 1242, 322), 'mf_reinvest_cycle': (1002, 312, 1242, 482),
        'mf_growth_bars': (1192, 352, 1512, 662), 'mf_wealth_jar': (92, 678, 402, 1002), 'mf_shield': (422, 742, 618, 968),
        'mf_earn_skill': (668, 688, 922, 1012), 'mf_save_discipline': (928, 688, 1228, 1012), 'mf_grow_art': (1232, 688, 1512, 1012)}
MF_D = {'mf_step5_banner': (262, 22, 1272, 128), 'mf_formula_freedom': (352, 138, 1188, 232), 'mf_man_cheer': (28, 135, 402, 528),
        'mf_bars_income_expense': (398, 278, 838, 542), 'mf_clock_freedom': (878, 248, 1402, 412), 'mf_money_sleep_green': (0, 552, 372, 768),
        'mf_money_working': (498, 552, 898, 788), 'mf_sleep_to_work': (0, 552, 898, 792), 'mf_man_dreaming': (928, 425, 1502, 802),
        'mf_tagline_money_work': (0, 812, 562, 1002)}
# 6 Financial Mindsets (user's storyboard + asset sheet, Dec 2026): navy-suit host, Person A (green sweater) / Person B (glasses)
GM_STORY = {'gm_hook_title': (48, 78, 318, 172), 'gm_rich_suit_thinking': (40, 165, 168, 302), 'gm_saver_green': (198, 165, 322, 302),
            'gm_personA_card': (22, 165, 168, 442), 'gm_personB_card': (182, 165, 328, 442), 'gm_tree_chart': (362, 198, 652, 462),
            'gm_learner_skill': (688, 208, 882, 388), 'gm_payback_card': (878, 212, 1012, 332), 'gm_phone_status': (18, 702, 168, 892),
            'gm_invest_growth': (182, 706, 328, 922), 'gm_lifestyle_man': (452, 618, 592, 882), 'gm_entrepreneur_bulb': (684, 688, 838, 892),
            'gm_customers_table': (822, 702, 1016, 862), 'gm_networth_card': (372, 1192, 692, 1432)}
GM_ASSETS = {'gm_host': (5, 38, 137, 258), 'gm_host_thinking': (138, 38, 216, 132), 'gm_host_surprised': (214, 38, 288, 132),
             'gm_host_happy': (284, 38, 362, 132), 'gm_host_explaining': (358, 38, 448, 132), 'gm_personA': (138, 138, 216, 266),
             'gm_personB': (214, 138, 300, 266), 'gm_learner': (294, 138, 372, 266), 'gm_entrepreneur': (368, 138, 452, 266),
             'gm_i_expense': (552, 38, 612, 102), 'gm_i_savings': (626, 38, 688, 102), 'gm_i_investment': (698, 38, 762, 102),
             'gm_i_assets': (772, 38, 838, 102), 'gm_i_status_phone': (476, 106, 534, 182), 'gm_i_skill': (550, 106, 614, 182),
             'gm_i_education': (626, 106, 692, 182), 'gm_i_time': (700, 106, 764, 182), 'gm_i_compounding': (770, 106, 840, 182),
             'gm_i_customers': (472, 184, 538, 258), 'gm_i_business': (550, 184, 614, 258), 'gm_i_value': (622, 184, 684, 258),
             'gm_i_growth': (690, 184, 748, 258), 'gm_i_scale': (748, 184, 802, 258), 'gm_i_networth': (800, 184, 846, 258),
             'gm_ch_growth': (858, 38, 978, 138), 'gm_ch_before_after': (982, 38, 1092, 138), 'gm_ch_saving_rate': (1094, 38, 1194, 138),
             'gm_ch_customer_scale': (858, 158, 978, 258), 'gm_ch_timeline': (982, 158, 1092, 258), 'gm_ch_networth': (1094, 158, 1194, 258),
             'gm_tree_growth': (268, 372, 482, 472), 'gm_learner_laptop': (498, 382, 712, 498), 'gm_phone_vs_coins': (726, 384, 952, 602),
             'gm_entrepreneur_customers': (5, 758, 292, 908), 'gm_personAB_heads': (328, 758, 562, 848), 'gm_brand_icons': (928, 922, 1196, 1062)}
JB_STORY = {'jb_age25_friends': (2, 44, 303, 319), 'jb_job_first_step': (312, 44, 610, 319), 'jb_salary_credited': (618, 44, 882, 319), 'jb_money_flow': (891, 44, 1199, 319), 'jb_business_start': (1208, 44, 1534, 319), 'jb_business_expenses': (2, 370, 309, 619), 'jb_six_months_no_profit': (319, 370, 606, 619), 'jb_year3_salary': (616, 370, 911, 619), 'jb_business_profit_chart': (920, 370, 1235, 619), 'jb_job_building_wealth': (1245, 370, 1534, 619), 'jb_business_success': (2, 670, 309, 1022), 'jb_business_risk': (319, 670, 606, 1022), 'jb_7years_side_by_side': (616, 670, 916, 1022), 'jb_real_comparison': (926, 670, 1235, 1022), 'jb_which_path': (1246, 670, 1534, 1022)}

SSF_SHEET = {'ssf_emp_standing': (14, 40, 145, 188), 'ssf_emp_question': (148, 40, 275, 188), 'ssf_emp_sick': (278, 40, 420, 188), 'ssf_emp_fist': (424, 40, 565, 188), 'ssf_emp_laptop': (570, 40, 755, 188), 'ssf_doctor': (758, 40, 900, 188), 'ssf_hospital': (902, 38, 1290, 192), 'ssf_patient_bed': (1292, 8, 1532, 192), 'ssf_salary_contribution': (8, 198, 432, 378), 'ssf_hook_title': (438, 196, 797, 382), 'ssf_eligibility': (808, 196, 1188, 388), 'ssf_opd_ipd': (1198, 196, 1532, 392), 'ssf_opd_benefit': (8, 394, 512, 542), 'ssf_ipd_benefit': (518, 394, 1048, 542), 'ssf_example': (1066, 394, 1532, 546), 'ssf_60months': (8, 552, 566, 704), 'ssf_critical': (572, 552, 908, 704), 'ssf_documents': (912, 552, 1532, 706), 'ssf_network_hospital': (8, 710, 258, 858), 'ssf_direct_settlement': (266, 710, 560, 858), 'ssf_portal': (562, 710, 762, 862), 'ssf_claim_steps': (764, 716, 1532, 862), 'ssf_attention': (8, 862, 345, 1022), 'ssf_key_message': (566, 862, 1122, 1022)}

CFO_PEOPLE = grid(['cfo_exec_report', 'cfo_woman_arms', 'cfo_exec_folder', 'cfo_ops_gear', 'cfo_sales_briefcase', 'cfo_woman_calc',
                   'cfo_invoices_clock', 'cfo_handshake_contract', 'cfo_laptop_dash', 'cfo_wallet_cash', 'cfo_receipts', 'cfo_target'],
                  [(4, 358), (366, 720), (728, 1082), (1090, 1444)], [(4, 356), (366, 718), (728, 1082)])
CFO_CHARTS = grid(['cfo_ch_revenue', 'cfo_ch_margin', 'cfo_ch_receivables', 'cfo_ch_opcost', 'cfo_ch_cashflow', 'cfo_ch_ageing'],
                  [(100, 700), (830, 1460)], [(20, 330), (360, 640), (680, 980)])
CFO_BADGES = grid(['cfo_b_finance_problem', 'cfo_b_leadership_problem', 'cfo_b_business_performance', 'cfo_b_revenue_collection',
                   'cfo_b_cost_productivity', 'cfo_b_growth_profit', 'cfo_b_integrity', 'cfo_b_risk_control', 'cfo_b_explain_variance',
                   'cfo_b_owning_cause', 'cfo_b_shared_acc', 'cfo_b_action_plan'],
                  [(8, 478), (488, 960), (970, 1442)], [(46, 278), (296, 528), (550, 780), (800, 1036)])
CFO_BOARD = grid(['cfo_bd_meeting', 'cfo_bd_cfo_reading', 'cfo_bd_sales_talk', 'cfo_bd_ops_talk', 'cfo_bd_team_discuss', 'cfo_bd_team_aligned'],
                 [(8, 508), (522, 1010), (1028, 1528)], [(138, 488), (530, 882)])
CFO_CARDS = grid(['cfo_c_revenue', 'cfo_c_margin', 'cfo_c_receivables', 'cfo_c_opcost', 'cfo_c_cashflow', 'cfo_c_ageing', 'cfo_c_cost_prod',
                  'cfo_c_action_plan', 'cfo_c_hierarchy'], [(12, 484), (494, 956), (966, 1438)], [(32, 362), (374, 690), (708, 1054)])


INV_ICONS = grid(['inv_salary_cash', 'inv_rd_jar_calendar', 'inv_bank_passbook', 'inv_fd_lock_certificate', 'inv_retire_piggy',
                  'inv_epf_contrib', 'inv_family_umbrella', 'inv_mf_portfolio', 'inv_stock_laptop', 'inv_ipo_phone', 'inv_govt_bond',
                  'inv_gold_insurance'], [(8, 358), (370, 716), (728, 1076), (1086, 1440)], [(8, 356), (366, 712), (722, 1080)])
INV_YEARS = grid(['inv_10y', 'inv_20y', 'inv_30y'], [(14, 584), (602, 1172), (1190, 1760)], [(14, 872)])
INV_BADGES = grid(['inv_b_500', 'inv_b_1000', 'inv_b_10000', 'inv_b_11', 'inv_b_20', 'inv_b_31', 'inv_b_10y', 'inv_b_20y', 'inv_b_30y'],
                  [(16, 548), (574, 1102), (1128, 1658)], [(26, 304), (330, 600), (626, 908)])


INV_STORY = grid(['inv_st_salary_credited', 'inv_st_bank_rd_fd', 'inv_st_advisor', 'inv_st_ipo_home', 'inv_st_family_docs',
                  'inv_st_family_happy'], [(12, 602), (631, 1221), (1249, 1839)], [(18, 409), (437, 830)])
INV_CHARS = grid(['inv_ch_employee_phone', 'inv_ch_woman_payslip', 'inv_ch_banker', 'inv_ch_fund_manager', 'inv_ch_investor_desk',
                  'inv_ch_insurance_agent', 'inv_ch_elderly_couple', 'inv_ch_family_umbrella', 'inv_ch_saver_jar'],
                 [(120, 460), (560, 980), (1120, 1420)], [(0, 340), (340, 680), (680, 1024)])
INV_CHARTS = grid(['inv_cc_rd', 'inv_cc_nav', 'inv_cc_stock', 'inv_cc_gold', 'inv_cc_ssf', 'inv_cc_monthly'],
                  [(8, 762), (776, 1530)], [(16, 336), (352, 668), (686, 1004)])


FF_INFO = {'ff_mountain_climb': (440, 0, 1060, 330), 'ff_growth_bars': (1080, 0, 1536, 300), 'ff_customers_math': (10, 330, 460, 670),
           'ff_creation_scaling': (470, 355, 840, 575), 'ff_rev_cost_profit': (880, 340, 1250, 580), 'ff_cashflow_cycle': (1270, 340, 1536, 580),
           'ff_skill_icons': (10, 685, 495, 795), 'ff_risk_opportunity': (505, 590, 890, 790), 'ff_shield_checklist': (950, 600, 1220, 778),
           'ff_target': (1300, 600, 1520, 790), 'ff_steps_flow': (20, 820, 780, 1010), 'ff_rev_profit_cash_venn': (795, 775, 1105, 1020),
           'ff_start_small_list': (1150, 780, 1536, 1020)}
FF_STORY = {'ff_dreamer': (6, 8, 334, 275), 'ff_planner_checklist': (343, 8, 698, 275), 'ff_handshake': (709, 8, 1030, 275),
            'ff_delivery_done': (1038, 8, 1354, 275), 'ff_accounts_calc': (1364, 8, 1668, 275), 'ff_rev_profit_chart': (18, 292, 356, 545),
            'ff_cashflow_chart': (384, 292, 692, 545), 'ff_funnel': (716, 292, 910, 545), 'ff_staircase': (928, 292, 1664, 545),
            'ff_no_loan': (8, 560, 350, 800), 'ff_burnout': (364, 560, 666, 800), 'ff_balance': (678, 560, 980, 800),
            'ff_system': (998, 560, 1330, 800), 'ff_confident': (1342, 560, 1668, 800), 'ff_motto': (18, 812, 1652, 930)}


JM_FUTURE = {'jm_value_products': (10, 10, 775, 255), 'jm_eco_packaging': (790, 10, 1150, 255), 'jm_india_market': (1160, 10, 1665, 255),
             'jm_contract_farming': (8, 270, 545, 475), 'jm_invest_models': (555, 270, 1110, 475), 'jm_incentives': (1120, 270, 1665, 475),
             'jm_employee_cost': (8, 488, 585, 630), 'jm_production_calc': (592, 488, 1120, 630), 'jm_unit_econ': (1128, 488, 1665, 630),
             'jm_risks': (8, 645, 485, 930), 'jm_stakeholders': (500, 645, 970, 930), 'jm_conclusion': (985, 645, 1665, 930)}
JM_HISTORY = {'jm_title_card': (0, 0, 385, 265), 'jm_timeline': (390, 10, 900, 260), 'jm_ownership_donut': (915, 10, 1280, 260),
              'jm_govt_share': (1290, 10, 1665, 260), 'jm_labour_1947': (10, 275, 405, 530), 'jm_weak_reasons': (415, 275, 780, 525),
              'jm_performance': (790, 275, 1225, 525), 'jm_loan_growth': (1240, 275, 1665, 525), 'jm_prod_rev_liab': (10, 540, 540, 730),
              'jm_legacy_4arba': (550, 540, 990, 730), 'jm_land': (1000, 540, 1665, 730), 'jm_old_building': (10, 745, 405, 930),
              'jm_old_machinery': (415, 745, 710, 930), 'jm_spare_missing': (720, 745, 990, 930), 'jm_staff': (1005, 745, 1290, 930),
              'jm_revival_invest': (1300, 745, 1665, 930)}
JM_PHOTOS = {'jm_ph_mill': (0, 0, 530, 240), 'jm_ph_machinery': (540, 0, 930, 240), 'jm_ph_jute_field': (935, 0, 1270, 240),
             'jm_ph_old_production': (1280, 0, 1665, 240), 'jm_land_67': (335, 268, 720, 500), 'jm_history_90': (730, 268, 1160, 500),
             'jm_legacy_coins': (1175, 268, 1665, 500), 'jm_rights_35': (15, 525, 330, 690), 'jm_employment': (340, 525, 668, 690),
             'jm_production_125': (680, 525, 1010, 690), 'jm_supply_chain': (1020, 515, 1665, 690), 'jm_brown_green': (8, 715, 610, 935),
             'jm_illustr_analysis': (615, 715, 990, 935), 'jm_opportunities': (1005, 715, 1325, 935), 'jm_challenges': (1330, 715, 1665, 935)}
JM_TITLE = {'jm_hero': (0, 0, 1672, 941), 'jm_hero_mill': (0, 0, 1250, 470)}


SHEETS = {
    'jm_future.png': [('scenes', JM_FUTURE)],
    'jm_history.png': [('scenes', JM_HISTORY)],
    'jm_photos.png': [('scenes', JM_PHOTOS)],
    'jm_title.png': [('scenes', JM_TITLE)],
    'ff_info.png': [('scenes', FF_INFO)],
    'ff_story.png': [('scenes', FF_STORY)],
    'inv_story.png': [('scenes', INV_STORY)],
    'inv_chars.png': [('scenes', INV_CHARS)],
    'inv_charts.png': [('scenes', INV_CHARTS)],
    'inv_icons.png': [('scenes', INV_ICONS)],
    'inv_years.png': [('scenes', INV_YEARS)],
    'inv_badges.png': [('scenes', INV_BADGES)],
    'cfo_people.png': [('scenes', CFO_PEOPLE)],
    'cfo_charts.png': [('scenes', CFO_CHARTS)],
    'cfo_badges.png': [('scenes', CFO_BADGES)],
    'cfo_board.png': [('scenes', CFO_BOARD)],
    'cfo_cards.png': [('scenes', CFO_CARDS)],
    'ssf_sheet.png': [('scenes', SSF_SHEET)],
    'jb_story.png': [('scenes', JB_STORY)],
    'characters.png': [('characters', CHAR)],
    'icons.png': [('icons', ICON)],
    'scenes.png': [('scenes', SCENE)],
    're_characters.png': [('characters', RE_CHAR)],
    're_icons.png': [('icons', RE_ICON), ('scenes', RE_SCENE)],
    'wealth_icons.png': [('characters', WL_CHAR), ('icons', WL_ICON), ('scenes', WL_SCENE)],
    'wealth_story.png': [('characters', WS_CHAR), ('icons', WS_ICON), ('scenes', WS_SCENE)],
    'loan_icons.png': [('icons', LN_ICON)],
    'loan_panels.png': [('scenes', LN_PANEL)],
    'loan_characters.png': [('characters', LN_CHAR), ('icons', LN_ICON2)],
    'ff_icons.png': [('icons', FF_ICON)],
    'ff_panels.png': [('scenes', FF_PANEL)],
    'bank_b.png': [('scenes', BK_B)],
    'bank_a.png': [('scenes', BK_A)],
    'dell_chars.png': [('characters', DL_CHAR)],
    'dell_scenes.png': [('scenes', DL_SCENE)],
    'dell_photos.png': [('scenes', DL_PHOTO)],
    'dell_icons.png': [('icons', DL_ICON)],
    'lego_icons.png': [('icons', LG_ICON)],
    'lego_chars.png': [('characters', LG_CHAR)],
    'lego_photos_a.png': [('scenes', LG_PHOTO_A)],
    'lego_photos_b.png': [('scenes', LG_PHOTO_B)],
    'hl_chars.png': [('characters', HL_CHAR)],
    'hl_icons.png': [('icons', HL_ICON)],
    'hl_photos_a.png': [('scenes', HL_PHOTO_A)],
    'hl_photos_b.png': [('scenes', HL_PHOTO_B)],
    'psy_invoice.png': [('scenes', PSY_POSTER)],
    'psy_icons.png': [('icons', PSY_ICON)],
    'ford_storyboard.png': [('scenes', FD_PHOTO)],
    'ford_clipart.png': [('scenes', FD_CLIP)],
    'ford_storyboard24.png': [('scenes', FD_SB24)],
    'dst_storyboard.png': [('scenes', DST_SB)],
    'dst_assets.png': [('scenes', DST_AS)],
    'rs_icons.png': [('scenes', RS_ICON)],
    'rs_panels.png': [('scenes', RS_PANEL)],
    'mf_a.png': [('scenes', MF_A)],
    'mf_a_clean.png': [('scenes', MF_A2)],
    'mf_b.png': [('scenes', MF_B)],
    'mf_c.png': [('scenes', MF_C)],
    'mf_d.png': [('scenes', MF_D)],
    'gm_story.png': [('scenes', GM_STORY)],
    'gm_assets.png': [('scenes', GM_ASSETS)],
}
# cut-out mode per sheet (default 'white'): 'near' = match the sheet's cream background, 'rect' = keep whole panel
# per-asset override (cream objects that 'near' would eat)
AMODE = {n: 'white' for n in ['receipt_percent', 'warning_notice', 'calendar_plain', 'phone_transfer', 'scale_green', 'invoice_doc', 'invoice_stack', 'report_chart', 'calendar_check2']}
AMODE.update({n: 'ai-u2' for n in ['house_construction', 'house_coins_down', 'bank_classic_green']})
MODE = {'jm_future.png': 'rect', 'jm_history.png': 'rect', 'jm_photos.png': 'rect', 'jm_title.png': 'rect', 'ff_info.png': 'rect', 'ff_story.png': 'rect', 'inv_story.png': 'rect', 'inv_chars.png': 'rect', 'inv_charts.png': 'rect', 'inv_icons.png': 'rect', 'inv_years.png': 'rect', 'inv_badges.png': 'rect', 'cfo_people.png': 'rect', 'cfo_charts.png': 'rect', 'cfo_badges.png': 'rect', 'cfo_board.png': 'rect', 'cfo_cards.png': 'rect', 'ssf_sheet.png': 'rect', 'jb_story.png': 'rect', 'gm_story.png': 'rect', 'gm_assets.png': 'rect', 'mf_a.png': 'rect', 'mf_a_clean.png': 'rect', 'mf_b.png': 'rect', 'mf_c.png': 'rect', 'mf_d.png': 'rect', 'rs_icons.png': 'rect', 'rs_panels.png': 'rect', 'dst_storyboard.png': 'rect', 'dst_assets.png': 'rect', 'psy_invoice.png': 'rect', 'psy_icons.png': 'checker', 'ford_storyboard.png': 'rect', 'ford_clipart.png': 'rect', 'ford_storyboard24.png': 'rect', 'hl_chars.png': 'ai', 'hl_icons.png': 'ai', 'hl_photos_a.png': 'rect', 'hl_photos_b.png': 'rect', 'lego_icons.png': 'ai', 'lego_chars.png': 'ai', 'lego_photos_a.png': 'rect', 'lego_photos_b.png': 'rect', 'dell_chars.png': 'ai', 'dell_icons.png': 'ai', 'dell_scenes.png': 'rect', 'dell_photos.png': 'rect', 'bank_a.png': 'checker', 'bank_b.png': 'checker', 'ff_icons.png': 'near', 'ff_panels.png': 'rect', 'loan_icons.png': 'near', 'loan_characters.png': 'near', 'loan_panels.png': 'rect'
}


def main():
    manifest = {}
    only = sys.argv[1:]
    old = json.loads((OUT / 'manifest.json').read_text()) if only and (OUT / 'manifest.json').exists() else {}
    manifest.update(old)
    for sheet, groups in SHEETS.items():
        if only and sheet not in only:
            continue
        src = Image.open(OUT / '_sheets' / sheet).convert('RGB')
        for kind, boxes in groups:
            (OUT / kind).mkdir(parents=True, exist_ok=True)
            for name, b in boxes.items():
                im = cutout(src.crop(b), 2, AMODE.get(name, MODE.get(sheet, 'white')))
                for e in ERASE.get(name, []):
                    im.paste((0, 0, 0, 0), e)
                im.save(OUT / kind / f'{name}.png', optimize=True)
                manifest[f'{kind}/{name}'] = [im.width, im.height]
    (OUT / 'manifest.json').write_text(json.dumps(manifest, indent=1))
    print(f'{len(manifest)} assets -> {OUT}')


if __name__ == '__main__':
    main()
