#!/usr/bin/env python3
"""Build the reusable cartoon asset library (public/art/lib) from the user's own asset sheets
(white background). Each object is cut out to a transparent PNG at 2x.

  python3 scripts/build_asset_library.py <characters.png> <icons.png> <scenes.png>

Originals are kept in public/art/lib/_sheets. Boxes are (x0, y0, x1, y1) in sheet pixels.
"""
import json
import shutil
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


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    sheets = dict(zip(['characters', 'icons', 'scenes'], sys.argv[1:]))
    (OUT / '_sheets').mkdir(parents=True, exist_ok=True)
    manifest = {}
    for kind, boxes in [('characters', CHAR), ('icons', ICON), ('scenes', SCENE)]:
        src = Image.open(sheets[kind]).convert('RGB')
        shutil.copy(sheets[kind], OUT / '_sheets' / f'{kind}.png')
        (OUT / kind).mkdir(exist_ok=True)
        for name, b in boxes.items():
            im = cutout(src.crop(b), 2)
            im.save(OUT / kind / f'{name}.png', optimize=True)
            manifest[f'{kind}/{name}'] = [im.width, im.height]
    (OUT / 'manifest.json').write_text(json.dumps(manifest, indent=1))
    print(f'{len(manifest)} assets -> {OUT}')


if __name__ == '__main__':
    main()
