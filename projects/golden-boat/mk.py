"""projects/golden-boat/project.json: 'The Golden Boat' micro-film (theme brand + film boat, picture in src/scenes/boat/GoldenBoat.tsx)."""
import json
L = [
 ("g01", "कल्पना गर्नुस्, एउटा डुङ्गा छ।"),
 ("g02", "डुङ्गाभरि सुन छ। करोडौँको सम्पत्ति छ।"),
 ("g03", "तर डुङ्गाको तल एउटा सानो प्वाल छ।"),
 ("g04", "बिस्तारै पानी पसिरहेको छ।"),
 ("g05", "अब भन्नुस्, त्यो डुङ्गालाई बचाउन थप सुन चाहिन्छ कि प्वाल बन्द गर्नुपर्छ?"),
 ("g06", "व्यवसायमा पनि यस्तै हुन्छ।"),
 ("g07", "मानौँ, एउटा व्यवसायले महिनाको बीस लाखको बिक्री गर्छ। सबै खर्च कटाउँदा पाँच लाख नाफा हुन्छ।"),
 ("g08", "तर ग्राहकबाट जम्मा आठ लाख रुपैयाँ उठेको छ। तिर्नुपर्ने खर्च पन्ध्र लाख छ।"),
 ("g09", "कागजमा पाँच लाख नाफा।"),
 ("g10", "तर नगदमा सात लाखको कमी।"),
 ("g11", "त्यो डुङ्गाभित्रको सुन नाफा हो।"),
 ("g12", "अनि डुङ्गालाई तैराइराख्ने क्षमता Liquidity हो।"),
 ("g13", "याद राख्नुस्।"),
 ("g14", "नाफाले व्यवसायलाई मूल्यवान् बनाउँछ।"),
 ("g15", "तर Cash Flow ले व्यवसायलाई जीवित राख्छ।"),
 ("g16", "Growth Grantha. Finance Beyond the Numbers."),
]
proj = {"slug": "golden-boat", "topic": "GoldenBoat", "title": "The Golden Boat — नाफामा रहेको व्यवसाय पनि किन बन्द हुन्छ?",
        "fps": 30, "theme": "brand", "film": "boat",
        "timing": {"leadSec": 1.1, "endHoldSec": 2.6, "transitionFrames": 8, "cutBeforeWordSec": 0.25},
        "music": {"file": "projects/golden-boat/score.mp3", "volume": 1, "duckedVolume": 1},
        "sfx": {"level": 1, "transition": 0}, "brand": {"logo": "brand/logo.png", "handle": "@growthgrantha"}, "captions": "bottom",
        "scenes": [{"id": i, "type": "brand-line", "narration": n, "transition": "none", "data": {"subtitles": False, "hideWatermark": True}} for i, n in L]}
json.dump(proj, open("projects/golden-boat/project.json", "w"), ensure_ascii=False, indent=1)
print(len(L))
