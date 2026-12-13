#!/usr/bin/env python3
"""Build the reusable cartoon asset library (public/art/lib) from the user's own asset sheets
(white background). Each object is cut out to a transparent PNG at 2x.

  python3 scripts/build_asset_library.py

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

SHEETS = {
    'characters.png': [('characters', CHAR)],
    'icons.png': [('icons', ICON)],
    'scenes.png': [('scenes', SCENE)],
    're_characters.png': [('characters', RE_CHAR)],
    're_icons.png': [('icons', RE_ICON), ('scenes', RE_SCENE)],
    'wealth_icons.png': [('characters', WL_CHAR), ('icons', WL_ICON), ('scenes', WL_SCENE)],
    'wealth_story.png': [('characters', WS_CHAR), ('icons', WS_ICON), ('scenes', WS_SCENE)],
}


def main():
    manifest = {}
    for sheet, groups in SHEETS.items():
        src = Image.open(OUT / '_sheets' / sheet).convert('RGB')
        for kind, boxes in groups:
            (OUT / kind).mkdir(parents=True, exist_ok=True)
            for name, b in boxes.items():
                im = cutout(src.crop(b), 2)
                for e in ERASE.get(name, []):
                    im.paste((0, 0, 0, 0), e)
                im.save(OUT / kind / f'{name}.png', optimize=True)
                manifest[f'{kind}/{name}'] = [im.width, im.height]
    (OUT / 'manifest.json').write_text(json.dumps(manifest, indent=1))
    print(f'{len(manifest)} assets -> {OUT}')


if __name__ == '__main__':
    main()
