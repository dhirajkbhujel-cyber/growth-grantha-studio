"""Build projects/jute-mill/project.json (16:9 YouTube documentary, scene type `doc`). Run from repo root."""
import json
from PIL import Image


def ar(n):
    im = Image.open(f'public/art/lib/scenes/{n}.png')
    return round(im.width / im.height, 3)


def img(n, **k):
    return dict(img=f'scenes/{n}', ar=ar(n), **k)


def nxt(n, on, **k):
    return dict(next=dict(img=f'scenes/{n}', ar=ar(n), on=on, **k))


def full(n, **k):
    return dict(full=f'scenes/{n}', **k)


def tx(t, on=None, **k):
    return dict(k='text', t=t, on=on, **k)


def badge(t, on=None, **k):
    return dict(k='badge', t=t, on=on, **k)


def quote(t, on=None, **k):
    return dict(k='quote', t=t, on=on, **k)


W = '#FFFFFF'
GL = '#E9D9A8'

S = [
# ---------------- HOOK ----------------
("j01", "नेपाल सरकारले एउटा यस्तो उद्योगमा लगानी गर्न स्वदेशी तथा विदेशी Investors लाई आह्वान गरेको छ, जुन उद्योगसँग ६७ बिघा जग्गा छ, ९० वर्षको इतिहास छ, तर अर्बौं रुपैयाँको पुरानो दायित्व पनि छ।",
 dict(**full('jm_ph_mill', shade=0.45), itemsY=300, items=[
     tx('लगानीका लागि आह्वान: स्वदेशी तथा विदेशी Investors', 'लगानी', tone=GL, size=44, align='center', sfx='swoosh'),
     dict(k='stats', mt=30, items=[
         dict(to=67, label='बिघा जग्गा', on='बिघा', tone='pos'),
         dict(to=90, label='वर्षको इतिहास', on='वर्षको', tone='gold'),
         dict(v='4', pre='रु. ', post=' अर्ब', label='पुरानो दायित्व', sub='रिपोर्ट अनुसार, करिब', on='अर्बौं', tone='neg', dark=True)])],
      note='जग्गा, इतिहास र दायित्व: सार्वजनिक रिपोर्ट तथा सरकारी EOI मा उल्लेख अनुसार')),
("j02", "सरकार भन्दै छ — आउनुहोस्, Investment गर्नुहोस्, पुराना दायित्व हामी व्यवस्थापन गर्छौँ, तपाईंलाई ३५ वर्षसम्म उद्योग सञ्चालन गर्न दिन्छौँ। दैनिक १२५ मेट्रिक टन उत्पादन गर्ने र पाँच हजारभन्दा बढी रोजगारी सिर्जना गर्ने लक्ष्य राखिएको छ।",
 dict(kicker='GOVERNMENT EOI', title='सरकारको प्रस्ताव: "आउनुहोस्, Investment गर्नुहोस्"', items=[
     badge('PROPOSED TERMS & TARGETS: हासिल भइसकेको होइन', 'आउनुहोस्', align='center'),
     dict(k='stats', mt=20, sw=370, items=[
         dict(v='पुरानो दायित्व', size=50, label='सरकारले व्यवस्थापन गर्ने', sub='प्रस्ताव', on='दायित्व', tone='neg'),
         dict(to=35, post=' वर्ष', label='सञ्चालन अधिकार', sub='प्रस्ताव', on='वर्षसम्म', tone='gold', dark=True),
         dict(to=125, post=' MT', label='दैनिक उत्पादन', sub='लक्ष्य', on='मेट्रिक', tone='navy'),
         dict(to=5000, post='+', label='रोजगारी', sub='लक्ष्य', on='रोजगारी', tone='pos')])])),
("j03", "यो उद्योग हो — नेपालको पहिलो आधुनिक उद्योग, विराटनगर जुट मिल। तर प्रश्न उठ्छ, कुनै समय हजारौँलाई रोजगारी दिएको यो उद्योग आखिर किन बन्द भयो? र जुन उद्योगलाई विगतका Investors ले चलाउन सकेनन्, नयाँ Investor ले चाहिँ कसरी नाफामा चलाउन सक्छ? आज हामी यही विषयको Business र Financial Analysis गर्नेछौँ।",
 dict(**img('jm_ph_mill'), items=[
     badge('BIRATNAGAR JUTE MILLS · ESTD. 1936', 'विराटनगर'),
     tx('नेपालको पहिलो आधुनिक उद्योग', 'पहिलो', size=46, tone='muted'),
     quote('नेपालको पहिलो उद्योग किन डुब्यो?', 'बन्द', tone='neg', size=62, mt=20, sfx='impact'),
     quote('अब कसले उठाउँछ?', 'नाफामा', size=62, sfx='impact'),
     badge('BUSINESS + FINANCIAL ANALYSIS', 'Analysis', tone='navy', mt=20)])),
# ---------------- HISTORY ----------------
("j04", "कथा सुरु हुन्छ सन् १९३६ बाट। नेपालमा आधुनिक उद्योगको अवधारणा भर्खरै सुरु हुँदै गर्दा विराटनगर जुट मिल स्थापना भयो। रोचक कुरा के छ भने, यो उद्योग सुरुमा पूर्ण सरकारी उद्योग थिएन। यसमा Private Sector को ८४ प्रतिशत र सरकारको १६ प्रतिशत Investment थियो।",
 dict(**img('jm_ph_old_production', sepia=True, imgTag='ऐतिहासिक दृश्य (प्रतीकात्मक)'), kicker='HISTORY', title='सन् 1936: सुरुवात', items=[
     tx('सुरुमा पूर्ण सरकारी उद्योग थिएन', 'थिएन', size=42, tone='gold'),
     dict(k='donut', mt=10, r=120, sw=46, center='1936', parts=[
         dict(value=84, label='Private Sector', tone='navy', on='८४'),
         dict(value=16, label='सरकार (Government)', tone='neg', on='१६')])])),
("j05", "त्यतिबेला विराटनगरमा उद्योग स्थापना गर्नुका पछाडि स्पष्ट Business Logic थियो। पूर्वी नेपालमा पर्याप्त जुट उत्पादन हुन्थ्यो। Labour उपलब्ध थियो। भारतको ठूलो Market नजिकै थियो। अर्थात्, Raw Material, Manpower र Market — कुनै पनि Manufacturing Business सफल हुन आवश्यक तीनवटै आधार उपलब्ध थिए।",
 dict(**img('jm_india_market'), kicker='BUSINESS LOGIC', title='किन विराटनगर?', items=[
     dict(k='pillars', ph=250, size=32, items=[
         dict(num='01', t='RAW MATERIAL', sub='पूर्वी नेपालको जुट', on='जुट', tone='pos'),
         dict(num='02', t='MANPOWER', sub='उपलब्ध Labour', on='Labour', tone='gold'),
         dict(num='03', t='MARKET', sub='भारतको ठूलो Market', on='Market', tone='navy')]),
     tx('= Manufacturing सफल हुने तीनवटै आधार', 'तीनवटै', size=38, tone='pos', align='center', mt=10, sfx='ding')])),
("j06", "सन् १९४७ मा यही उद्योगबाट ऐतिहासिक मजदुर आन्दोलन सुरु भयो, जसले नेपालको राजनीतिक परिवर्तनमा समेत महत्त्वपूर्ण भूमिका खेल्यो। तर समयसँगै उद्योगको Ownership र Management Structure परिवर्तन हुँदै गयो।",
 dict(**img('jm_labour_1947', imgTag='प्रतीकात्मक चित्र (Illustration)'), kicker='1947', items=[
     dict(k='count', to=1947, grp=False, size=130, on='१९४७', tone='navy', sfx='impact'),
     tx('ऐतिहासिक मजदुर आन्दोलन', 'मजदुर', size=52),
     tx('नेपालको राजनीतिक परिवर्तनमा महत्त्वपूर्ण भूमिका', 'राजनीतिक', size=36, tone='muted'),
     tx('समयसँगै बदलियो: Ownership + Management Structure', 'Ownership', size=38, tone='gold', mt=24)])),
("j07", "सन् १९६९–७० तिर सरकारले आफ्नो Shareholding बढाएर ४६.५ प्रतिशत पुर्‍यायो। समयसँगै उद्योगको Management मा सरकारी तथा राजनीतिक हस्तक्षेप बढ्दै गएको विवरण सरकारी आर्थिक सर्वेक्षणमै पाइन्छ।",
 dict(**img('jm_ph_old_production', sepia=True, imgTag='ऐतिहासिक दृश्य (प्रतीकात्मक)'), kicker='OWNERSHIP', title='सरकारी Shareholding', items=[
     dict(k='bars', h=280, bw=150, gap=60, max=50, items=[
         dict(label='आरम्भ (1936)', value=16, text='16%', tone='muted'),
         dict(label='1969–70', value=46.5, text='46.5%', tone='navy', on='Shareholding')]),
     tx('Management मा सरकारी तथा राजनीतिक हस्तक्षेप बढ्दै गयो', 'हस्तक्षेप', size=36, tone='neg')],
      note='स्रोत: सरकारी आर्थिक सर्वेक्षणमा उल्लेख (narration अनुसार)')),
("j08", "राजनीतिक नियुक्ति, Labour Dispute, पुरानो Technology, कमजोर Productivity र Financial Discipline को अभावले उद्योग कमजोर हुँदै गयो। सन् १९९३ पछि उद्योग निरन्तर घाटामा जान थाल्यो।",
 dict(**img('jm_old_machinery'), kicker='WHY IT FAILED', title='उद्योग किन कमजोर भयो?', items=[
     dict(k='list', icon='x', size=34, isz=38, gap=12, items=[
         dict(t='राजनीतिक नियुक्ति', sub='Governance Issues', on='राजनीतिक'),
         dict(t='Labour Dispute', on='Labour'),
         dict(t='पुरानो Technology', on='पुरानो'),
         dict(t='कमजोर Productivity', on='कमजोर'),
         dict(t='Financial Discipline को अभाव', on='Financial')]),
     tx('1993 पछि: निरन्तर घाटा', 'घाटामा', size=44, tone='neg', mt=8, sfx='impact')])),
("j09", "उद्योग पुनः सञ्चालन गर्न गोल्छा समूहलाई जिम्मा दिइयो। पछि भारतको Winsome International लाई पनि सञ्चालनको जिम्मेवारी दिइयो। तर ती प्रयासहरू पनि दिगो हुन सकेनन्।",
 dict(kicker='REVIVAL ATTEMPTS', title='पुनः सञ्चालनका प्रयास', items=[
     dict(k='timeline', mt=40, items=[
         dict(year='1936', label='स्थापना'),
         dict(year='1947', label='मजदुर आन्दोलन'),
         dict(year='1969–70', label='सरकारी हिस्सा वृद्धि'),
         dict(year='2002', label='गोल्छा समूह', on='गोल्छा', tone='gold'),
         dict(year='2012', label='Winsome International (भारत)', on='Winsome', tone='gold'),
         dict(year='बन्द', label='प्रयास दिगो भएनन्', on='दिगो', tone='neg')]),
     quote('पटक-पटक खुल्यो, पटक-पटक बन्द भयो', 'सकेनन्', size=50, tone='neg', mt=30)])),
# ---------------- FINANCIALS ----------------
("j10", "अब एउटा रोचक Financial Data हेरौँ। सन् १९८२ मा नेपाल बैंकबाट लिएको एक करोड ७५ लाख रुपैयाँको Loan, सन् २०१५ को मूल्याङ्कनसम्म आइपुग्दा १५४ करोड रुपैयाँभन्दा बढी पुगेको विवरण पाइन्छ। अर्थात्, करिब ८८ गुणा।",
 dict(kicker='HISTORICAL REPORTED DEBT DATA', title='ऋणको भयावह वृद्धि (Loan Growth)', items=[
     dict(k='bars', h=330, bw=190, gap=140, max=154.29, vs=46, items=[
         dict(label='1982: नेपाल बैंकबाट ऋण', value=1.75, text='रु. 1.75 करोड', tone='navy', on='१९८२'),
         dict(label='2015: मूल्याङ्कन अनुसार', value=154.29, text='रु. 154.29 करोड+', tone='neg', on='२०१५')]),
     dict(k='count', to=88, pre='≈ ', post='× वृद्धि', size=84, tone='neg', on='गुणा', sfx='impact')])),
("j11", "Production रोकिँदै गयो, Revenue घट्दै गयो, तर Financial Liability बढ्दै गयो। पछिल्ला सार्वजनिक रिपोर्टहरूमा उद्योगको कुल पुरानो Liability करिब चार अर्ब रुपैयाँ रहेको उल्लेख छ।",
 dict(**img('jm_old_building'), kicker='FINANCIAL COLLAPSE', items=[
     dict(k='list', plain=True, size=44, isz=50, gap=16, items=[
         dict(t='Production रोकियो', icon='down', on='Production', tone='ink'),
         dict(t='Revenue घट्यो', icon='down', on='Revenue', tone='ink'),
         dict(t='Liability बढ्यो', icon='up', on='Liability', tone='neg')]),
     dict(k='count', to=4, pre='रु. ', post=' अर्ब', size=120, tone='neg', on='चार', label='Legacy Liabilities: Reported Estimate', ls=32, mt=20, sfx='impact'),
     tx('(audit भएको हालको balance होइन)', 'चार', size=28, tone='muted', delay=20)])),
("j12", "अब प्रश्न उठ्छ, आज यो उद्योगसँग के बाँकी छ त? आज यो उद्योगसँग भएको सबैभन्दा मूल्यवान् Asset भनेको यसको जग्गा हो। कुल ६७ बिघा जग्गामध्ये करिब १४ बिघा अतिक्रमणमा परेको रिपोर्ट छ।",
 dict(**img('jm_land_67'), kicker='LAND ASSETS', title='सबैभन्दा मूल्यवान् Asset: जग्गा', items=[
     dict(k='donut', r=120, sw=46, center='67 बिघा', parts=[
         dict(value=79, label='53 बिघा: बाँकी', tone='pos', on='६७'),
         dict(value=21, label='14 बिघा: अतिक्रमण', tone='neg', on='१४')])],
      note='रिपोर्ट अनुसार; प्रतिशत लगभग (14/67 ≈ 21%)। बाँकी जग्गा कानुनी विवादमुक्त भन्ने अर्थ होइन।')),
("j13", "Machinery मा खिया लागेको छ। कतिपय उपकरणका Spare Parts हराएका छन्। भवनहरू जीर्ण अवस्थामा छन्। कुनै समय हजारौँ कर्मचारी कार्यरत रहेको उद्योगमा अहिले सीमित Security र Administrative Staff मात्र बाँकी रहेको बताइएको छ।",
 dict(**img('jm_ph_machinery'), **nxt('jm_staff', 'हजारौँ'), kicker='CURRENT CONDITION', title='हालको अवस्था', items=[
     dict(k='list', icon='x', size=36, isz=40, gap=14, items=[
         dict(t='Machinery मा खिया', on='Machinery'),
         dict(t='Spare Parts हराएका', on='Spare'),
         dict(t='भवनहरू जीर्ण', on='भवनहरू'),
         dict(t='हजारौँ कर्मचारी → सीमित Security र Admin Staff', sub='बताइए अनुसार', on='Security')])])),
("j14", "उद्योग पुनः सञ्चालन गर्न एकदेखि दुई अर्ब रुपैयाँ वा त्यसभन्दा बढी Investment आवश्यक पर्न सक्ने विभिन्न अनुमान छन्। तर Modern Technology सहित दैनिक १२५ मेट्रिक टन Production Capacity हासिल गर्न वास्तविक Capital Investment कति चाहिन्छ भन्ने विस्तृत Technical Assessment अझै आवश्यक छ। त्यसैले नयाँ Investor ले पुरानो उद्योग चलाउनेभन्दा पनि पुरानो औद्योगिक परिसरमा नयाँ Production System निर्माण गर्नुपर्ने हुन सक्छ।",
 dict(**img('jm_revival_invest'), kicker='CAPITAL REQUIREMENT', title='पुनः सञ्चालन: Investment कति?', items=[
     quote('रु. 100 – 200+ करोड', 'एकदेखि', size=86, tone='navy', sfx='impact'),
     badge('विभिन्न अनुमान: पुष्टि भएको Project CAPEX होइन', 'अनुमान', tone='amber'),
     dict(k='list', plain=True, size=36, isz=42, gap=16, mt=24, items=[
         dict(t='विस्तृत Technical Assessment अझै आवश्यक', icon='q', on='Technical'),
         dict(t='पुरानो परिसरमा नयाँ Production System', icon='check', on='Production', n=2)])])),
# ---------------- INCENTIVES ----------------
("j15", "अब कुरा गरौँ, सरकारले नयाँ Investor आकर्षित गर्न के–के Incentives दिएको छ? सरकारले Expression of Interest, अर्थात् EOI मार्फत विभिन्न सुविधा प्रस्ताव गरेको छ। पहिलो, ३५ वर्षसम्म उद्योग सञ्चालन गर्ने अधिकार। दोस्रो, पुराना Financial Liability तथा कर्मचारीसम्बन्धी दायित्व नयाँ Investor लाई नलगाउने प्रस्ताव। तेस्रो, जग्गा तथा विद्यमान Industrial Assets उपयोग गर्न पाउने सुविधा। चौथो, प्रचलित कानुनअनुसार Tax तथा Machinery Import मा सहुलियत। पाँचौँ, प्रारम्भिक अवधिमा Lease Rent र Royalty मा सहुलियत दिने प्रस्ताव।",
 dict(kicker='PROPOSED EOI TERMS', title="Government's Proposed Incentive Package", items=[
     badge('Expression of Interest (EOI) मार्फत प्रस्तावित', 'Expression', align='center'),
     dict(k='pillars', ph=330, size=31, mt=20, items=[
         dict(num='01', t='35 वर्ष सञ्चालन अधिकार', sub='Long-term Operating Rights', on='पहिलो'),
         dict(num='02', t='पुरानो दायित्व नलगाउने', sub='Legacy Liability Protection', on='दोस्रो'),
         dict(num='03', t='जग्गा र Industrial Assets', sub='Industrial Asset Access', on='तेस्रो'),
         dict(num='04', t='Tax र Machinery Import सहुलियत', sub='Tax & Import Facilitation', on='चौथो'),
         dict(num='05', t='Lease Rent र Royalty सहुलियत', sub='Lease & Royalty Grace Period', on='पाँचौँ')])])),
("j16", "त्यस्तै, Royalty Based Lease, Joint Venture वा Build, Operate and Transfer अर्थात् BOT जस्ता विभिन्न Investment Model प्रस्ताव गर्न सकिने व्यवस्था छ।",
 dict(kicker='INVESTMENT MODELS', title='प्रस्ताव गर्न सकिने Investment Model', items=[
     dict(k='pillars', ph=300, pw=440, size=38, mt=30, items=[
         dict(t='ROYALTY BASED LEASE', sub='सरकारी सम्पत्ति प्रयोग, निश्चित Royalty / भाडा', on='Royalty', dark=True),
         dict(t='JOINT VENTURE', sub='सरकार + निजी लगानीकर्ताको संयुक्त लगानी', on='Joint', dark=True),
         dict(t='BUILD–OPERATE–TRANSFER', sub='निर्माण → सञ्चालन → तोकिएको अवधिपछि हस्तान्तरण', on='Build', dark=True)])])),
("j17", "तर विशेष Tax छुटको दर कति हुने? Lease Rent कति हुने? Royalty कति तिर्नुपर्ने? Grace Period कति वर्षको हुने? यी विषय अझै स्पष्ट हुन बाँकी छन्। Investor का लागि यी सबै विषय Final Agreement मा सुनिश्चित हुनु अत्यन्त महत्त्वपूर्ण हुन्छ।",
 dict(**img('jm_ph_mill'), kicker='OPEN QUESTIONS', title='अझै स्पष्ट हुन बाँकी', items=[
     dict(k='list', icon='q', size=36, isz=40, gap=12, items=[
         dict(t='Tax Exemption Rate?', sub='विशेष Tax छुटको दर कति?', on='Tax'),
         dict(t='Lease Rent?', on='Lease'),
         dict(t='Royalty Rate?', on='Royalty'),
         dict(t='Grace Period?', sub='कति वर्ष?', on='Grace')]),
     quote('FINAL AGREEMENT MATTERS', 'Final', size=50, tone='gold', mt=14, sfx='impact')])),
# ---------------- OPPORTUNITY ----------------
("j18", "अब यो उद्योगमा Investment गर्दा के–के Business Opportunities छन् त? पहिलो, ठूलो Industrial Land खरिद गर्नुपर्ने प्रारम्भिक Investment बच्न सक्छ। दोस्रो, भारतको ठूलो Market नजिकै छ। तेस्रो, विश्वभर Eco-friendly Packaging Materials को माग बढ्ने सम्भावना छ।",
 dict(**img('jm_eco_packaging'), kicker='OPPORTUNITIES', title='Business Opportunities', items=[
     dict(k='list', size=38, gap=18, items=[
         dict(num='01', t='Industrial Land खरिद गर्नु नपर्ने', sub='Lower Initial Land Investment', on='पहिलो'),
         dict(num='02', t='भारतको ठूलो Market नजिक', sub='Access to Indian Market', on='दोस्रो'),
         dict(num='03', t='Eco-friendly Packaging को बढ्दो माग', sub='सम्भावना', on='तेस्रो')])])),
("j19", "जुटबाट परम्परागत बोरा मात्र होइन, Shopping Bags, Decorative Products, Industrial Packaging र Geotextiles जस्ता Value-added Products पनि उत्पादन गर्न सकिन्छ। स्थानीय किसानसँग Contract Farming गरेर जुट खेती विस्तार गर्न सकिन्छ। Modern Technology, Professional Management र International Market भएको कुनै Industrial Group का लागि यो एउटा ठूलो Business Opportunity बन्न सक्छ।",
 dict(**img('jm_value_products'), **nxt('jm_supply_chain', 'स्थानीय'), kicker='VALUE ADDITION', title='बोरा मात्र होइन', items=[
     dict(k='list', plain=True, size=34, isz=36, gap=8, items=[
         dict(t='Shopping Bags', on='Shopping'),
         dict(t='Decorative Products', on='Decorative'),
         dict(t='Industrial Packaging', on='Industrial'),
         dict(t='Geotextiles', on='Geotextiles')]),
     tx('किसानसँग Contract Farming → जुट खेती विस्तार', 'Contract', size=34, tone='pos', mt=12),
     tx('Modern Technology + Professional Management + International Market = ठूलो अवसर', 'Modern', size=32, tone='gold')])),
("j20", "तर Opportunity हुनु र Business Profitable हुनु एउटै कुरा होइन। अब केही सामान्य Financial Calculation गरौँ।",
 dict(items=[
     dict(k='neq', a='OPPORTUNITY', b='PROFITABILITY', on='Opportunity', onB='Profitable', size=96),
     tx('अब केही सामान्य Financial Calculation', 'Calculation', size=44, tone='muted', mt=40),
     badge('ILLUSTRATIVE CALCULATIONS', 'Calculation', delay=10)])),
# ---------------- CALCULATIONS ----------------
("j21", "दैनिक १२५ मेट्रिक टन उत्पादन गर्ने उद्योग वर्षमा ३०० दिन सञ्चालन भयो भने वार्षिक ३७ हजार ५०० मेट्रिक टन Finished Goods उत्पादन हुन्छ।",
 dict(kicker='PRODUCTION CAPACITY', title='उत्पादन क्षमता (पूर्ण क्षमता आधारमा)', items=[
     dict(k='formula', size=72, mt=60, rows=[[
         ['125 MT', '१२५', None, None, 'प्रति दिन'], ['×', '३००'], ['300 दिन', '३००', None, None, 'वार्षिक सञ्चालन'],
         ['=', '३७'], ['37,500 MT', '३७', 'res', None, 'वार्षिक Finished Goods']]]),
     badge('Illustrative full-capacity calculation', '३७', delay=20, mt=40)])),
("j22", "तर पूर्वी क्षेत्रमा हाल वार्षिक करिब २० हजार मेट्रिक टन जुट उत्पादन हुने अनुमान छ। त्यो जुट पनि यही उद्योगका लागि मात्र उपलब्ध हुने होइन। अन्य जुट उद्योगलाई पनि Raw Material चाहिन्छ। त्यसैले पर्याप्त Raw Material कहाँबाट आउँछ भन्ने पहिलो चुनौती हो।",
 dict(**img('jm_ph_jute_field'), kicker='RAW MATERIAL', items=[
     dict(k='bars', h=300, bw=170, gap=70, max=37500, vs=38, lsz=26, items=[
         dict(label='Finished Goods लक्ष्य (Illustrative)', value=37500, text='37,500 MT', tone='navy'),
         dict(label='पूर्वी क्षेत्रको कच्चा जुट (अनुमान)', value=20000, text='~20,000 MT', tone='amber', on='२०')]),
     tx('अन्य जुट उद्योगलाई पनि Raw Material चाहिन्छ', 'अन्य', size=34, tone='muted', mt=10),
     badge('RAW MATERIAL SUPPLY RISK', 'चुनौती', tone='neg', size=32, sfx='impact')],
      note='कच्चा जुट र तयार उत्पादन फरक हुन्; फरकलाई सिधै "कमी" मान्न मिल्दैन (प्रशोधन क्षति र अन्य माग पनि हुन्छ)।')),
("j23", "अब Employee Cost को हिसाब गरौँ। पाँच हजार कर्मचारीलाई प्रतिव्यक्ति मासिक औसत ३० हजार रुपैयाँ खर्च लाग्ने मान्ने हो भने Monthly Employee Cost मात्रै १५ करोड रुपैयाँ हुन्छ। अर्थात्, वार्षिक १८० करोड रुपैयाँ।",
 dict(kicker='EMPLOYEE COST', title='Employee Cost (उदाहरणात्मक हिसाब)', items=[
     dict(k='formula', size=54, mt=30, rows=[
         [['5,000 कर्मचारी', 'पाँच'], ['×', '३०'], ['रु. 30,000', '३०', None, None, 'मासिक, प्रति व्यक्ति'], ['=', '१५'], ['रु. 15 करोड', '१५', 'res', None, 'मासिक']],
         [['रु. 15 करोड', 'वार्षिक'], ['×', 'वार्षिक'], ['12 महिना', 'वार्षिक'], ['=', '१८०'], ['रु. 180 करोड', '१८०', 'resneg', None, 'वार्षिक']]]),
     badge('Illustrative assumption: सरकारी तथ्यांक होइन', 'मान्ने', tone='amber', align='center', mt=30)])),
("j24", "पूर्ण Production Capacity मा उद्योग सञ्चालन गर्दा पनि प्रतिकिलो ४८ रुपैयाँ Labour Cost पर्न जान्छ। यसमा Raw Material Cost, Electricity Cost, Transportation, Interest, Maintenance र अन्य Operating Expenses जोड्न बाँकी नै छ।",
 dict(kicker='UNIT ECONOMICS', title='प्रति KG Labour Cost', items=[
     dict(k='formula', size=58, mt=10, rows=[[
         ['रु. 180 करोड', 'पूर्ण', None, None, 'वार्षिक Labour Cost'], ['÷', 'Capacity'], ['37.5 मिलियन KG', 'Capacity', None, None, 'वार्षिक उत्पादन'],
         ['=', 'प्रतिकिलो'], ['रु. 48 / KG', '४८', 'resneg', None, 'Labour Cost मात्र']]]),
     tx('+ अझै जोड्न बाँकी:', 'यसमा', size=36, tone='muted', align='center', mt=30),
     dict(k='pillars', ph=110, size=28, items=[
         dict(t='Raw Material', on='Raw', tone='neg'), dict(t='Electricity', on='Electricity', tone='neg'),
         dict(t='Transportation', on='Transportation', tone='neg'), dict(t='Interest', on='Interest', tone='neg'),
         dict(t='Maintenance', on='Maintenance', tone='neg'), dict(t='अन्य Operating Expenses', on='अन्य', tone='neg')])])),
("j25", "त्यसमाथि भारतको Anti-dumping Duty, Market Competition, जग्गा विवाद र राजनीतिक हस्तक्षेपको सम्भावना पनि छ।",
 dict(**img('jm_spare_missing'), kicker='COMMERCIAL RISKS', title='थप जोखिमहरू', items=[
     dict(k='list', icon='x', size=36, isz=40, gap=14, items=[
         dict(t='भारतको Anti-dumping Duty', sub='Export & Tariff Risk', on='Anti'),
         dict(t='Market Competition', on='Market'),
         dict(t='जग्गा विवाद', sub='Land & Legal Risk', on='जग्गा'),
         dict(t='राजनीतिक हस्तक्षेप', sub='Governance Risk', on='राजनीतिक')])])),
# ---------------- DECISION ----------------
("j26", "त्यसैले Investor ले दुईवटा Investment Options को तुलना गर्नुपर्ने हुन्छ। पहिलो, पुरानो उद्योगलाई पुनः सञ्चालन गर्ने, जसलाई Brownfield Investment भनिन्छ। दोस्रो, नयाँ ठाउँमा आधुनिक उद्योग स्थापना गर्ने, जसलाई Greenfield Investment भनिन्छ।",
 dict(kicker='TWO OPTIONS', title='Brownfield vs Greenfield', items=[
     dict(k='split', mt=20,
          left=dict(title='BROWNFIELD', sub='पुरानो उद्योग पुनः सञ्चालन', tone='amber', on='पहिलो', img='scenes/jm_old_building', ih=230,
                    items=['विद्यमान Industrial Land', 'पुरानो Infrastructure', 'Rehabilitation आवश्यक']),
          right=dict(title='GREENFIELD', sub='नयाँ ठाउँमा आधुनिक उद्योग', tone='pos', on='दोस्रो', img='scenes/jm_ph_jute_field', ih=230,
                     items=['नयाँ Industrial Land', 'Modern Infrastructure', 'नयाँ Project Development']))])),
("j27", "यी दुईमध्ये कुन विकल्पमा Investment Cost कम हुन्छ? कुनमा Operating Cost कम हुन्छ? कुनमा Risk कम हुन्छ? र कुनबाट राम्रो Return प्राप्त हुन्छ? यही Analysis ले Investor को वास्तविक Investment Decision निर्धारण गर्छ।",
 dict(kicker='INVESTMENT DECISION', items=[
     dict(k='hub', on='Analysis', center='INVESTMENT DECISION', cw=320, cs=34, r=330, rot=0.785, h=620, nw=280, fs=44, nodes=[
         dict(t='CAPEX', sub='Investment Cost', on='Investment'),
         dict(t='OPEX', sub='Operating Cost', on='Operating'),
         dict(t='RISK', sub='कुनमा कम?', on='Risk'),
         dict(t='RETURN', sub='कुनबाट राम्रो?', on='Return')])])),
("j28", "विराटनगर जुट मिलको इतिहासले हामीलाई एउटा महत्त्वपूर्ण Business Lesson सिकाउँछ। ठूलो Asset हुँदैमा Business सफल हुँदैन। सरकारी सहयोग हुँदैमा Business Profitable हुँदैन। र ऐतिहासिक प्रतिष्ठा हुँदैमा भविष्य सुरक्षित हुँदैन।",
 dict(kicker='BUSINESS LESSON', title='विराटनगर जुट मिलको पाठ', items=[
     dict(k='neq', a='Large Assets', b='Business Success', on='ठूलो', onB='सफल', size=64, mt=30),
     dict(k='neq', a='Government Support', b='Guaranteed Profit', on='सरकारी', onB='Profitable', size=64),
     dict(k='neq', a='Historical Legacy', b='Future Security', on='ऐतिहासिक', onB='भविष्य', size=64)])),
("j29", "Business सफल हुन Professional Management, Financial Discipline, Operational Efficiency, पर्याप्त Working Capital र Competitive Market आवश्यक पर्छ।",
 dict(kicker='WHAT MAKES A BUSINESS SUCCESSFUL', title='Business सफल हुन के चाहिन्छ?', items=[
     dict(k='pillars', ph=320, size=34, mt=40, items=[
         dict(num='01', t='Professional Management', on='Professional', dark=True),
         dict(num='02', t='Financial Discipline', on='Financial', dark=True),
         dict(num='03', t='Operational Efficiency', on='Operational', dark=True),
         dict(num='04', t='Working Capital', on='Working', dark=True),
         dict(num='05', t='Competitive Market', on='Competitive', dark=True)])])),
("j30", "सरकारका लागि यो Employment Creation गर्ने Project हो। किसानका लागि आफ्नो उत्पादनको Market सिर्जना गर्ने Opportunity हो। तर Investor का लागि यो Return कमाउनुपर्ने Business हो। यी तीनवटै उद्देश्यलाई Balance गर्न सकियो भने मात्रै विराटनगर जुट मिलको पुनर्जीवन दिगो हुन सक्छ।",
 dict(kicker='STAKEHOLDERS', itemsY=110, items=[
     dict(k='hub', on='Balance', center='SUSTAINABLE INDUSTRIAL REVIVAL', cw=300, cs=28, r=300, h=730, nw=300, fs=40, nodes=[
         dict(t='सरकार', sub='Employment', on='सरकारका'),
         dict(t='INVESTOR', sub='Financial Return', on='Investor'),
         dict(t='किसान', sub='Market Access', on='किसानका', tone='pos')])])),
("j31", "किनकि सरकारले उद्योग सञ्चालन गर्न दिन सक्छ, तर Profit को Guarantee दिन सक्दैन। उद्योग खोल्नु एउटा उपलब्धि हो, तर उद्योगलाई निरन्तर नाफामा सञ्चालन गर्नु वास्तविक सफलता हो।",
 dict(**full('jm_ph_mill', shade=0.62), itemsY=240, items=[
     tx('सरकारले उद्योग सञ्चालन गर्न दिन सक्छ,', 'सरकारले', tone=W, size=46, align='center'),
     tx('तर Profit को Guarantee दिन सक्दैन।', 'Guarantee', tone=GL, size=46, align='center'),
     quote('उद्योग खोल्नु उपलब्धि हो।', 'उपलब्धि', tone=W, size=84, align='center', mt=50, sfx='impact'),
     quote('नाफामा चलाउनु वास्तविक सफलता हो।', 'नाफामा', tone=GL, size=84, align='center', sfx='impact')])),
("j32", "तपाईंको विचारमा सरकारले दिएको Incentive Package पर्याप्त छ? कि नयाँ Investor आकर्षित गर्न सरकारले अझै थप आर्थिक सुविधा दिनुपर्छ? आफ्नो विचार Comment मा लेख्नुहोस्। यस्तै Business Case Study, Financial Analysis र आर्थिक विषयलाई सरल तरिकाले बुझ्न Growth Grantha लाई Subscribe गर्नुहोस्। धन्यवाद।",
 dict(kicker='YOUR VIEW', hideWatermark=True, outro=dict(last=120), items=[
     quote('Is the Incentive Package Enough?', 'Incentive', size=76, align='center'),
     tx('कि नयाँ Investor का लागि थप आर्थिक सुविधा चाहिन्छ?', 'थप', size=44, tone='muted', align='center'),
     badge('आफ्नो विचार Comment मा लेख्नुहोस्', 'Comment', tone='navy', size=36, align='center', mt=20, sfx='pop'),
     tx('GROWTH GRANTHA · FINANCE BEYOND THE NUMBERS · THE CFO PERSPECTIVE', 'Growth', size=30, tone='gold', align='center', mt=30)])),
]

SECTION = {'j04', 'j10', 'j15', 'j18', 'j21', 'j26', 'j31'}
proj = {
    "fps": 30, "theme": "cinema", "palette": "navy", "slug": "jute-mill", "topic": "BiratnagarJuteMill",
    "title": "नेपालको पहिलो उद्योग किन डुब्यो? अब कसले उठाउँछ?",
    "timing": {"leadSec": 0.3, "endHoldSec": 4.5, "transitionFrames": 12, "cutBeforeWordSec": 0.25},
    "music": {"file": "projects/jute-mill/score.mp3", "volume": 1.0, "duckedVolume": 1.0},
    "sfx": {"level": 1.0, "transition": 0.6, "allTransitions": True},
    "brand": {"logo": None, "handle": "@growthgrantha"},
    "scenes": [],
}
Z = 1.18


def scale(o):
    if isinstance(o, dict):
        if o.get('k') in ('hub', 'stats', 'formula', 'timeline', 'split'):
            return o
        for key in ('size', 'ph', 'isz'):
            if isinstance(o.get(key), (int, float)):
                o[key] = round(o[key] * Z)
        for v in o.values():
            scale(v)
    elif isinstance(o, list):
        for v in o:
            scale(v)
    return o


for i, (sid, narr, data) in enumerate(S):
    scale(data.get('items', []))
    tr = 'none' if i == 0 else ('slide' if sid in SECTION else 'fade')
    proj["scenes"].append({"id": sid, "type": "doc", "narration": narr, "transition": tr, "data": data})
json.dump(proj, open('projects/jute-mill/project.json', 'w'), ensure_ascii=False, indent=1)
print(len(S))
