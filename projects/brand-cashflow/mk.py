"""projects/brand-cashflow/project.json: Business Clinic EP02 (card style, navy, wide media card). Run from repo root."""
import json
def T(t,on,s=60,tone='deep',**k): return dict(t=t,on=on,s=s,tone=tone,**k)
def C(t,on,cross=False,**k):
    d=dict(t=t,on=on,**k)
    if cross: d['cross']=True
    return d
def sc(i,typ,n,data,tr='none'): return {"id":f"c{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
M=lambda m: f"scenes/bc2_{m}"
ILL='Illustrative figures — not actual client data.'
S=[
sc(1,'card-hook',"केही समयअघि हाम्रो एउटा Client को व्यवसायमा Cash Flow सम्बन्धी समस्या देखिएको थियो।",
 dict(pill='BUSINESS CLINIC · EP 02',media=M('owner_worried'),big='Cash Flow Problem',bigCue={'on':'Cash'},bigSize=88,small='पसल भरि सामान, तर...',smallCue={'on':'समस्या'},note='Illustrative reenactment of a business case.')),
sc(2,'card',"उहाँले दसवटा विभिन्न Brand का Product हरू बिक्री गर्दै आउनुभएको रहेछ।",
 dict(media=M('ten_products'),pill='THE BUSINESS',panel=dict(kind='stat',value='10 Brands',on='दसवटा',size=120,sub='विभिन्न Brand का Product',tone='deep')),'slide'),
sc(3,'card',"व्यवसाय चलिरहेको थियो। बिक्री पनि भइरहेको थियो। पसलमा सामान पनि प्रशस्तै थियो।",
 dict(media=M('customer_buying'),mediaNext={'media':M('warehouse_full'),'on':'पसलमा'},pill='EVERYTHING LOOKED NORMAL',
      panel=dict(kind='checklist',title='बाहिरबाट हेर्दा',tone='pos',items=[C('व्यवसाय चलिरहेको','व्यवसाय'),C('बिक्री भइरहेको','बिक्री'),C('सामान प्रशस्तै','सामान')]))),
sc(4,'card',"तर नियमित रूपमा Cash Flow मा समस्या आइरहेको थियो।",
 dict(media=M('owner_cash_drawer'),pill='THE CONTRADICTION',
      panel=dict(kind='text',lines=[T('Full Inventory.','तर',84,'pos'),T('Limited Cash.','Cash',84,'neg')])),'slide'),
sc(5,'card',"हाम्रो Team ले प्रत्येक Brand को Sales Performance, Profit Margin, Inventory Turnover र Inventory Holding Period को विस्तृत Analysis गर्‍यो।",
 dict(media=M('team_with_owner'),mediaNext={'media':M('brand_sales_bars'),'on':'Sales'},pill='THE FINANCIAL INVESTIGATION',
      panel=dict(kind='steps',title='Brand-wise Analysis',items=[{'t':'Sales Performance','on':'Sales','s':52},{'t':'Profit Margin','on':'Profit','s':52},{'t':'Inventory Turnover','on':'Turnover','s':52},{'t':'Inventory Holding Period','on':'Holding','s':52}])),'slide'),
sc(6,'card',"त्यसक्रममा एउटा रोचक कुरा पत्ता लाग्यो।",
 dict(media=M('slow_box_magnify'),pill='THE DISCOVERY',
      panel=dict(kind='text',lines=[T('10 Brands मध्ये...','त्यसक्रममा',62,'muted'),T('एउटा रोचक कुरा','रोचक',84,'gold')]))),
sc(7,'card',"जुन Brand का Product मा Profit Margin कम थियो, त्यही Brand का Product हरू बिक्री हुन पनि धेरै समय लागिरहेको थियो।",
 dict(media=M('margin_a8_b15'),mediaNext={'media':M('holding_a120_b30'),'on':'समय'},pill='LOW MARGIN, SLOW MOVEMENT',
      panel=dict(kind='compare',cols=[
        {'tag':'BRAND A','tone':'neg','on':'जुन','rows':[{'l':'Profit Margin','v':'8%','tone':'neg','s':84},{'l':'Holding Period','v':'120 Days','tone':'neg','s':62}]},
        {'tag':'BRAND B','tone':'pos','on':'Margin','rows':[{'l':'Profit Margin','v':'15%','tone':'pos','s':84},{'l':'Holding Period','v':'30 Days','tone':'pos','s':62}]}],note=ILL)),'slide'),
sc(8,'card',"अर्थात्, एकातिर नाफा कम थियो भने अर्कोतिर व्यवसायको पैसा लामो समयसम्म Inventory मै अड्किरहेको थियो।",
 dict(media=M('cash_locked_box'),mediaNext={'media':M('calendar_dusty_boxes'),'on':'लामो'},pill='THE WOW MOMENT',
      panel=dict(kind='formula',tokens=[{'t':'कम नाफा','on':'नाफा','tone':'neg'},{'t':'+','on':'अर्कोतिर'},{'t':'अड्किएको पैसा','on':'अड्किरहेको','tone':'neg'}],result={'t':'Cash Locked in Inventory','on':'Inventory','tone':'gold','s':62,'impact':True}))),
sc(9,'card',"यसले व्यवसायको Working Capital र Cash Flow मा दबाब सिर्जना गरिरहेको थियो।",
 dict(media=M('cash_cycle'),mediaNext={'media':M('inventory_bottleneck'),'on':'दबाब'},pill='WORKING CAPITAL PRESSURE',
      panel=dict(kind='text',lines=[T('Cash → Inventory → Sales → Cash','यसले',50,'deep'),T('Working Capital','Working',70,'gold'),T('Inventory मा ढिलो = दबाब','दबाब',62,'neg')]))),
sc(10,'card',"हेर्नुस्, कुनै Product ले कति नाफा दिन्छ भन्ने कुरा मात्र महत्त्वपूर्ण हुँदैन।",
 dict(media=M('invoice_rent_staff'),pill='THE FINANCIAL PRINCIPLE',
      panel=dict(kind='text',lines=[T('Supplier • Rent • Salary','हेर्नुस्',52,'muted'),T('Profit Margin मात्र?','नाफा',78,'deep'),T('पुग्दैन','हुँदैन',84,'neg')])),'slide'),
sc(11,'card',"त्यो Product मा लगाएको पैसा कति समयमा फिर्ता आउँछ भन्ने कुरा पनि उत्तिकै महत्त्वपूर्ण हुन्छ।",
 dict(media=M('boxes_to_cart'),pill='PROFIT MARGIN + CAPITAL EFFICIENCY',
      panel=dict(kind='bars',title='120 दिनमा कति Inventory Cycle?',h=230,w=200,max=4,items=[{'label':'A · 120 Days','value':1,'text':'1','tone':'neg','on':'लगाएको'},{'label':'B · 30 Days','value':4,'text':'4','tone':'pos','on':'फिर्ता'}],note=ILL))),
sc(12,'card',"हाम्रो Team ले Brand-wise Profitability र Inventory Performance का आधारमा व्यवसायको Financial Management सुधार गर्ने काम सुरु गर्‍यो।",
 dict(media=M('dashboard_laptop'),mediaNext={'media':M('ageing_bars'),'on':'Inventory'},pill='OUR TEAM\'S INTERVENTION',
      panel=dict(kind='checklist',title='Focus Areas',tone='deep',items=[C('Brand-wise Profitability','Profitability'),C('Inventory Ageing','Inventory'),C('Slow-moving Products','Performance'),C('Capital Utilization','आधारमा'),C('Cash Flow Monitoring','Financial')])),'slide'),
sc(13,'card',"अहिले हामी उक्त व्यवसायलाई नियमित Financial Management Service प्रदान गरिरहेका छौँ।",
 dict(media=M('team_monthly_review'),pill='ONGOING',
      panel=dict(kind='text',lines=[T('Ongoing','अहिले',84,'gold'),T('Financial Management','Financial',64,'deep')]))),
sc(14,'card',"उहाँ आफ्नो व्यवसाय, ग्राहक, बिक्री र Business Growth मा केन्द्रित हुनुहुन्छ।",
 dict(media=M('owner_and_team_split'),pill="THE OWNER'S ROLE",
      panel=dict(kind='checklist',title='Business Owner',tone='gold',items=[C('Customers','ग्राहक'),C('Sales','बिक्री'),C('Business Growth','Growth')]))),
sc(15,'card',"Financial Analysis, Reporting, Inventory Management सम्बन्धी विश्लेषण र Cash Flow Management मा हाम्रो Team ले सहयोग गरिरहेको छ।",
 dict(media=M('shop_and_team'),pill='WORKING TOGETHER',
      panel=dict(kind='compare',cols=[
        {'tag':'OWNER','tone':'gold','on':'Financial','rows':[{'l':'','v':x,'s':44,'tone':'ink'} for x in ('Customers','Sales','Operations','Growth')]},
        {'tag':'FINANCE TEAM','tone':'deep','on':'Reporting','rows':[{'l':'','v':x,'s':44,'tone':'ink'} for x in ('Analysis','Reporting','Inventory','Cash Flow')]}])),'slide'),
sc(16,'card',"हरेक व्यवसायले Full-time CFO नियुक्त गर्नैपर्छ भन्ने छैन।",
 dict(media=M('calc_report_cash'),pill='THE OUTSOURCED CFO INSIGHT',
      panel=dict(kind='text',lines=[T('Full-time CFO','Full',78,'muted',strike=True),T('Financial Expertise','नियुक्त',66,'deep'),T('Without a Full-time Hire','छैन',48,'gold')]))),
sc(17,'card',"तर हरेक व्यवसायलाई प्रभावकारी Financial Management भने आवश्यक छ।",
 dict(media=M('checklist_growth_shield'),pill='THE CORE MESSAGE',
      panel=dict(kind='text',lines=[T('Retail • Restaurant • Wholesale','हरेक',46,'muted'),T('Manufacturing • Service','व्यवसायलाई',46,'muted'),T('Every Business Needs','प्रभावकारी',62,'deep'),T('Financial Management','आवश्यक',70,'gold')])),'slide'),
sc(18,'card',"तपाईं आफ्नो व्यवसाय विस्तार गर्नुस्। त्यसको वित्तीय व्यवस्थापनमा हामी सहयोग गर्छौँ।",
 dict(media=M('team_presentation'),mediaNext={'media':M('handshake_team'),'on':'त्यसको'},pill='TOGETHER',
      panel=dict(kind='text',lines=[T('You Focus on Business.','तपाईं',66,'deep'),T('We Support Your Finance.','सहयोग',66,'gold')]))),
sc(19,'card',"Growth Grantha — Real Business. Real Problems. Practical Solutions.",
 dict(media=M('handshake_team'),pill='GROWTH GRANTHA · BUSINESS CLINIC',
      panel=dict(kind='text',lines=[T('Real Business.','Real',70,'deep'),T('Real Problems.','Problems',70,'neg'),T('Practical Solutions.','Practical',70,'pos'),T('DM for SME Financial Management Support.','Practical',36,'muted',d=14)]))),
sc(20,'card-outro',"Finance Beyond the Numbers.",dict(line='FINANCE BEYOND THE NUMBERS',endAt=75),'fade'),
]
CONTAIN={'ten_products','brand_sales_bars','margin_a8_b15','holding_a120_b30','cash_locked_box','boxes_to_cart','cash_cycle','inventory_bottleneck','invoice_rent_staff','ageing_bars','calc_report_cash','shop_and_team','checklist_growth_shield'}
nm=lambda m: m.split('/')[-1].replace('bc2_','')
for x in S:
    d=x['data']
    if x['type']=='card' and nm(d.get('media','')) in CONTAIN: d['fit']='contain'
    if 'mediaNext' in d: d['mediaNext']['fit']='contain' if nm(d['mediaNext']['media']) in CONTAIN else 'cover'
p={"slug":"brand-cashflow","topic":"BrandCashflow","title":"पसलमा सामान प्रशस्तै थियो, तर Cash Flow मा समस्या थियो!","fps":30,"theme":"card","palette":"navy","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.0,"transitionFrames":12,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/brand-cashflow/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.7},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"cardShape":"wide","scenes":S}
json.dump(p,open('projects/brand-cashflow/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
