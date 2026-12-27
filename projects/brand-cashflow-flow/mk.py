"""projects/brand-cashflow-flow/project.json: Business Clinic EP02 in the white "flow" explainer style
(clip art + photos joined by arrows, popped in on spoken words; user's reference). Run from repo root."""
import json
A=lambda m: f"scenes/bc2_{m}"
def I(art=None,on=None,**k):
    d=dict(k)
    if art: d['art']=A(art)
    if on: d['on']=on
    return d
def P(art,on,**k): return I(art,on,photo=True,**k)          # photo with white frame + shadow
def Tx(label,on,y,s=48,tone='deep',x=500,**k): return dict(label=label,on=on,y=y,s=s,tone=tone,x=x,**k)
def sc(i,n,data,typ='flow',tr='none'): return {"id":f"c{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
ILL='Illustrative figures — not actual client data.'
S=[
sc(1,"केही समयअघि हाम्रो एउटा Client को व्यवसायमा Cash Flow सम्बन्धी समस्या देखियो।".replace('देखियो','देखिएको थियो'),
 dict(title='BUSINESS CLINIC · EP 02',items=[P('owner_worried','केही',x=500,y=640,h=560),Tx('Cash Flow Problem','Cash',1110,78,'neg',sub='पसल भरि सामान, तर...',subS=44)],note='Illustrative reenactment of a business case.')),
sc(2,"उहाँले दसवटा विभिन्न Brand का Product हरू बिक्री गर्दै आउनुभएको रहेछ।",
 dict(items=[I('ten_products','उहाँले',x=500,y=620,h=520),Tx('10 Brands','दसवटा',1110,96,'deep',sub='विभिन्न Brand का Product',subS=44)])),
sc(3,"व्यवसाय चलिरहेको थियो। बिक्री पनि भइरहेको थियो। पसलमा सामान पनि प्रशस्तै थियो।",
 dict(items=[P('customer_buying','व्यवसाय',x=500,y=470,h=380,label='बिक्री भइरहेको  ✓',tone='pos',s=46),
             P('warehouse_full','पसलमा',x=500,y=1050,h=380,label='सामान प्रशस्तै  ✓',tone='pos',s=46)])),
sc(4,"तर नियमित रूपमा Cash Flow मा समस्या आइरहेको थियो।",
 dict(arrowTone='neg',items=[P('warehouse_full',None,pre=True,x=500,y=420,h=300,label='Full Inventory.',tone='pos',s=54),
             P('owner_cash_drawer','Cash',x=500,y=1000,h=380,label='Limited Cash.',tone='neg',s=64)])),
sc(5,"हाम्रो Team ले प्रत्येक Brand को Sales Performance, Profit Margin, Inventory Turnover र Inventory Holding Period को विस्तृत Analysis गर्‍यो।",
 dict(title='Brand-wise Analysis',titleOn='हाम्रो',chain=False,items=[
   P('team_with_owner','हाम्रो',x=500,y=470,h=330),
   Tx('Sales Performance','Sales',800,40,chip=True,x=290,w=440),Tx('Profit Margin','Profit',800,40,chip=True,x=710,w=440),
   Tx('Inventory Turnover','Turnover',920,40,chip=True,x=290,w=440),Tx('Holding Period','Holding',920,40,chip=True,x=710,w=440),
   I('brand_sales_bars','Analysis',x=500,y=1220,h=300)])),
sc(6,"त्यसक्रममा एउटा रोचक कुरा पत्ता लाग्यो।",
 dict(items=[P('slow_box_magnify','त्यसक्रममा',x=500,y=620,h=520),Tx('एउटा रोचक कुरा...','रोचक',1110,72,'gold')])),
sc(7,"जुन Brand का Product मा Profit Margin कम थियो, त्यही Brand का Product हरू बिक्री हुन पनि धेरै समय लागिरहेको थियो।",
 dict(title='Low Margin, Slow Movement',titleOn='जुन',chain=False,note=ILL,items=[
   I('margin_a8_b15','जुन',x=280,y=520,h=250,w=440,label='Profit Margin',s=38),
   I('holding_a120_b30','समय',x=720,y=520,h=250,w=440,label='Holding Period',s=38),
   Tx('Brand A:  8% Margin · 120 Days','त्यही',900,50,'neg'),
   Tx('Brand B:  15% Margin · 30 Days','धेरै',1010,50,'pos'),
   Tx('कम नाफा + ढिलो बिक्री','लागिरहेको',1170,60,'deep')])),
sc(8,"अर्थात्, एकातिर नाफा कम थियो भने अर्कोतिर व्यवसायको पैसा लामो समयसम्म Inventory मै अड्किरहेको थियो।",
 dict(items=[P('cash_locked_box','अर्थात्',x=500,y=470,h=380,label='व्यवसायको पैसा',s=42),
             P('calendar_dusty_boxes','लामो',x=500,y=980,h=300),
             Tx('Cash Locked in Inventory','अड्किरहेको',1310,66,'gold',from_=-1)])),
sc(9,"यसले व्यवसायको Working Capital र Cash Flow मा दबाब सिर्जना गरिरहेको थियो।",
 dict(title='Working Capital Pressure',titleOn='यसले',arrowTone='neg',items=[
   I('cash_cycle','यसले',x=500,y=520,h=380,label='Cash → Inventory → Sales → Cash',s=40),
   P('inventory_bottleneck','दबाब',x=500,y=1080,h=280,label='Inventory मा ढिलो = दबाब',tone='neg',s=50)])),
sc(10,"हेर्नुस्, कुनै Product ले कति नाफा दिन्छ भन्ने कुरा मात्र महत्त्वपूर्ण हुँदैन।",
 dict(items=[I('invoice_rent_staff','हेर्नुस्',x=500,y=480,h=330,label='Supplier • Rent • Salary',s=42,tone='muted'),
             Tx('Profit Margin मात्र?','नाफा',960,70,'deep'),Tx('पुग्दैन','हुँदैन',1110,84,'neg',from_=-1)])),
sc(11,"त्यो Product मा लगाएको पैसा कति समयमा फिर्ता आउँछ भन्ने कुरा पनि उत्तिकै महत्त्वपूर्ण हुन्छ।",
 dict(title='Time Matters',titleOn='त्यो',chain=False,note=ILL,items=[
   I('boxes_to_cart','त्यो',x=500,y=470,h=330,label='पैसा कति छिटो फिर्ता आउँछ?',s=44),
   Tx('120 दिनमा, A: 1 Cycle','लगाएको',880,52,'neg'),Tx('120 दिनमा, B: 4 Cycles','फिर्ता',980,52,'pos'),
   Tx('Profit Margin\n+ Capital Efficiency','उत्तिकै',1210,62,'gold')])),
sc(12,"हाम्रो Team ले Brand-wise Profitability र Inventory Performance का आधारमा व्यवसायको Financial Management सुधार गर्ने काम सुरु गर्‍यो।",
 dict(title="Our Team's Intervention",titleOn='हाम्रो',chain=False,items=[
   P('dashboard_laptop','हाम्रो',x=500,y=470,h=340),
   Tx('Profitability','Profitability',820,40,chip=True,x=290,w=440),Tx('Inventory Ageing','Inventory',820,40,chip=True,x=710,w=440),
   Tx('Slow-moving','Performance',940,40,chip=True,x=290,w=440),Tx('Capital Use','आधारमा',940,40,chip=True,x=710,w=440),
   Tx('Cash Flow Monitoring','Financial',1060,40,chip=True,tone='gold'),
   I('ageing_bars','सुधार',x=500,y=1290,h=200)])),
sc(13,"अहिले हामी उक्त व्यवसायलाई नियमित Financial Management Service प्रदान गरिरहेका छौँ।",
 dict(title='Ongoing Support',titleOn='अहिले',items=[P('team_monthly_review','अहिले',x=500,y=640,h=520),Tx('Ongoing\nFinancial Management','नियमित',1170,62,'gold')])),
sc(14,"उहाँ आफ्नो व्यवसाय, ग्राहक, बिक्री र Business Growth मा केन्द्रित हुनुहुन्छ।",
 dict(chain=False,items=[P('owner_and_team_split','उहाँ',x=500,y=520,h=440,label='Business Owner',tone='gold',s=50),
   Tx('Customers','ग्राहक',1000,42,chip=True,x=260,w=300),Tx('Sales','बिक्री',1000,42,chip=True,x=530,w=240),Tx('Growth','Growth',1000,42,chip=True,x=770,w=260)])),
sc(15,"Financial Analysis, Reporting, Inventory Management सम्बन्धी विश्लेषण र Cash Flow Management मा हाम्रो Team ले सहयोग गरिरहेको छ।",
 dict(title='Working Together',chain=False,items=[I('shop_and_team','Financial',x=500,y=440,h=300),
   Tx('Business Owner','Financial',730,44,'gold',x=280,w=420),Tx('Finance Team','Financial',730,44,'deep',x=720,w=420),
   Tx('Customers','Financial',840,38,'gold',x=280,w=420,chip=True),Tx('Sales','Financial',950,38,'gold',x=280,w=420,chip=True,d=4),
   Tx('Operations','Financial',1060,38,'gold',x=280,w=420,chip=True,d=8),Tx('Growth','Financial',1170,38,'gold',x=280,w=420,chip=True,d=12),
   Tx('Analysis','Analysis',840,38,x=720,w=420,chip=True),Tx('Reporting','Reporting',950,38,x=720,w=420,chip=True),
   Tx('Inventory','Inventory',1060,38,x=720,w=420,chip=True),Tx('Cash Flow','Cash',1170,38,x=720,w=420,chip=True)])),
sc(16,"हरेक व्यवसायले Full-time CFO नियुक्त गर्नैपर्छ भन्ने छैन।",
 dict(title='The Outsourced CFO Insight',chain=False,items=[I('calc_report_cash','हरेक',x=500,y=480,h=360),
   Tx('Full-time CFO?','Full',880,66,'muted',strike=True),Tx('Financial Expertise','नियुक्त',1010,60,'deep'),Tx('Without a Full-time Hire','छैन',1110,48,'gold')])),
sc(17,"तर हरेक व्यवसायलाई प्रभावकारी Financial Management भने आवश्यक छ।",
 dict(chain=False,items=[I('checklist_growth_shield','तर',x=500,y=470,h=360),
   Tx('Retail • Restaurant • Wholesale','हरेक',830,40,'muted'),Tx('Manufacturing • Service','व्यवसायलाई',900,40,'muted'),
   Tx('Every Business Needs','प्रभावकारी',1040,56,'deep'),Tx('Financial Management','आवश्यक',1140,70,'gold')])),
sc(18,"तपाईं आफ्नो व्यवसाय विस्तार गर्नुस्। त्यसको वित्तीय व्यवस्थापनमा हामी सहयोग गर्छौँ।",
 dict(chain=False,items=[P('team_presentation','तपाईं',x=500,y=540,h=470),Tx('You Focus on Business.','विस्तार',1000,58,'deep'),Tx('We Support Your Finance.','सहयोग',1110,58,'gold')])),
sc(19,"Growth Grantha — Real Business. Real Problems. Practical Solutions.",
 dict(title='GROWTH GRANTHA · BUSINESS CLINIC',chain=False,items=[P('handshake_team','Growth',x=500,y=540,h=440),
   Tx('Real Business.','Real',900,62,'deep'),Tx('Real Problems.','Problems',990,62,'neg'),Tx('Practical Solutions.','Practical',1080,62,'pos'),
   Tx('DM for SME Financial Management Support.','Practical',1190,36,'muted',d=14)])),
sc(20,"Finance Beyond the Numbers.",dict(line='FINANCE BEYOND THE NUMBERS',endAt=75),'card-outro','fade'),
]
for s in S:  # `from_` -> `from` (python keyword)
    for it in s['data'].get('items',[]):
        if 'from_' in it: it['from']=it.pop('from_')
p={"slug":"brand-cashflow-flow","topic":"BrandCashflowFlow","title":"पसलमा सामान प्रशस्तै थियो, तर Cash Flow मा समस्या थियो! (flow style)","fps":30,"theme":"card","palette":"navy","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.0,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/brand-cashflow-flow/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.7},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"scenes":S}
json.dump(p,open('projects/brand-cashflow-flow/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
