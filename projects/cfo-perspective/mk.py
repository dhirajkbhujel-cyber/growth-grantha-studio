import json
from PIL import Image
def ar(n):
    im=Image.open(f'public/art/lib/scenes/{n}.png');return round(im.width/im.height,3)
def img(n,**k): return dict(img=f'scenes/{n}',ar=ar(n),**k)
def nx(n,on,nn=1): return dict(next=dict(img=f'scenes/{n}',ar=ar(n),on=on,n=nn))
def pic(n,on,y,w,x=540,**k): return dict(k='pic',img=f'scenes/{n}',ar=ar(n),on=on,y=y,w=w,x=x,**k)
def tx(text,on,y,n=1,**k):
    k.setdefault('cps',48); return dict(k='text',text=text,on=on,n=n,y=y,**k)
def chk(y,items): return dict(k='checks',y=y,items=items)
G='#F3CF7A';R='#EF4444';GR='#22C55E';W='#F5F5F5';D='#9AA6BD'
S=[
("c01","CFO ले हिसाबको जिम्मेवारी लिन्छ, तर Business Performance को जिम्मेवारी कसले लिन्छ?",
 dict(**img('cfo_bd_meeting'),items=[tx('CFO',"CFO",820,c=W,size=120,sfx='pop'),tx('Business Performance',"Business",960,c=W,size=74),tx('WHO IS RESPONSIBLE?',"कसले",1090,c=G,size=84,sfx='impact')])),
("c02","यदि Boardroom मा वित्तीय नतिजाको जिम्मेवारी लिने व्यक्ति CFO मात्र हो भने, त्यो Finance Problem होइन, Leadership Problem हो।",
 dict(**img('cfo_b_finance_problem'),**nx('cfo_b_leadership_problem','Leadership'),imgW=820,items=[tx('CFO मात्र जिम्मेवार?',"CFO",820,c=W,size=66),tx('FINANCE PROBLEM',"Finance",960,c=W,size=92),dict(k='strike',on='होइन',y=955,w=820),tx('LEADERSHIP PROBLEM',"Leadership",1100,c=G,size=92,sfx='impact')])),
("c03","कल्पना गर्नुहोस्, एउटा कम्पनीको Management Review Meeting चलिरहेको छ।",
 dict(**img('cfo_bd_team_discuss'),items=[tx('कल्पना गर्नुहोस्...',"कल्पना",820,c=D,size=58),tx('MANAGEMENT REVIEW MEETING',"Management",940,c=G,size=72,sfx='pop')])),
("c04","Revenue बजेटभन्दा कम भयो। Profit Margin घट्दै गयो। Receivables बढ्दै गए। Operating Costs नियन्त्रणभन्दा बाहिर गए। Cash Flow मा दबाब बढ्दै गयो।",
 dict(items=[tx('WARNING SIGNS',"Revenue",250,c=R,size=72,delay=-4),dict(k='kpis',y=380,cards=[['Revenue','bva','Revenue'],['Profit Margin','down','Profit'],['Receivables','bars','Receivables'],['Operating Costs','up','Operating'],['Cash Flow','down','Cash']])])),
("c05","अनि सबैले जवाफ CFO सँग खोज्छन्।",
 dict(**img('cfo_bd_cfo_reading'),items=[tx('सबैको प्रश्न...',"सबैले",820,c=D,size=60),tx('CFO सँग?',"CFO",940,c=G,size=110,sfx='pop')])),
("c06","तर प्रश्न यो हो—यी नतिजा Finance Department का निर्णयबाट आएका हुन् वा Business Leadership का निर्णयबाट?",
 dict(items=[tx('यी नतिजा कसको निर्णयबाट?',"प्रश्न",360,c=D,size=60),tx('FINANCE DEPARTMENT',"Finance",560,c='#7FA8F5',size=84,sfx='pop'),tx('VS',"वा",760,c=W,size=90),tx('BUSINESS LEADERSHIP',"Business",960,c='#E3A33A',size=84,sfx='pop'),dict(k='chip',text='  ?  ',on='निर्णयबाट',n=2,y=1220,c=G)])),
("c07","Finance Team को जिम्मेवारी वित्तीय तथ्याङ्कको शुद्धता, विश्लेषण, नियन्त्रण र समयमै Reporting गर्नु हो। तर ती तथ्याङ्क पछाडिको व्यावसायिक नतिजाको जिम्मेवारी सम्बन्धित Business Leaders को हो।",
 dict(items=[dict(k='split',y=300,h=760,cols=[['FINANCE TEAM','Finance',[['Financial Integrity',True,'शुद्धता'],['Analysis',True,'विश्लेषण'],['Control',True,'नियन्त्रण'],['Reporting',True,'Reporting']]],
   ['BUSINESS LEADERS','तर',[['Business Decisions',True,'पछाडिको'],['Execution',True,'व्यावसायिक'],['Performance',True,'नतिजाको'],['Accountability',True,'Leaders']]]])])),
("c08","Revenue बजेटभन्दा कम हुँदा CFO ले कति कम भयो भनेर देखाउन सक्छन्।",
 dict(items=[tx('REVENUE',"Revenue",280,c=G,size=80),dict(k='cbars',y=420,h=420,bars=[['Budget',1.0,'#D4AF37','बजेटभन्दा'],['Actual',0.55,R,'कम']]),tx('CFO → Explains Revenue Variance',"CFO",1070,c=W,size=58,sfx='ding')])),
("c09","तर Sales Target किन पूरा भएन? ग्राहक किन गुमे? बजारमा हाम्रो Performance किन कमजोर भयो?",
 dict(**img('cfo_sales_briefcase'),imgW=480,imgH=480,items=[tx('किन?',"Sales",830,c=G,size=90),chk(940,[['Missed Targets',False,'पूरा'],['Customer Loss',False,'गुमे'],['Weak Market Performance',False,'कमजोर']])])),
("c10","यी प्रश्नको जवाफ Sales Leadership सँग हुनुपर्छ।",
 dict(**img('cfo_bd_sales_talk'),items=[tx('SALES HEAD',"Sales",820,c=G,size=96,sfx='pop'),tx('→ Owns Sales Performance',"Leadership",940,c=W,size=62)])),
("c11","Receivables बढ्दा Finance ले Outstanding Amount, Ageing र Cash Flow Risk देखाउन सक्छ।",
 dict(**img('cfo_invoices_clock'),imgW=400,imgH=400,items=[tx('RECEIVABLES AGEING',"Receivables",740,c=G,size=70),dict(k='hbars',y=830,rows=[['Current',1.0,'#D4AF37','Outstanding'],['Overdue',0.68,'#F59E0B','Ageing'],['Long Outstanding',0.45,R,'Cash']]),tx('Finance → Measures & Monitors Risk',"Risk",1220,c=W,size=54)])),
("c12","तर ग्राहकलाई दिइएको Credit Terms, Collection Commitment र ग्राहकसँगको व्यावसायिक सम्बन्धको जिम्मेवारी Sales तथा Business Team ले पनि लिनुपर्छ।",
 dict(**img('cfo_handshake_contract'),imgW=440,imgH=440,items=[chk(790,[['Credit Terms',True,'Credit'],['Collection Commitment',True,'Collection'],['Customer Relationship',True,'सम्बन्धको']]),tx('Business → Owns Customer Commitments',"Sales",1100,c=G,size=54,sfx='ding')])),
("c13","Operating Costs बढ्दा CFO ले Budget Variance र त्यसको Profitability मा परेको प्रभाव देखाउन सक्छन्।",
 dict(items=[tx('OPERATING COST vs PRODUCTIVITY',"Operating",280,c=G,size=58),dict(k='line',on='Operating',y=380,h=460,series=[{'pts':[0.2,0.38,0.55,0.72,0.92],'c':R,'label':'Cost ▲','on':'Operating'},{'pts':[0.6,0.5,0.4,0.28,0.15],'c':GR,'label':'Productivity ▼','on':'Budget'}]),tx('Budget Variance → Profitability Impact',"Profitability",960,c=W,size=52)])),
("c14","तर लागत किन बढ्यो? Resources को सही प्रयोग भयो कि भएन? Productivity किन कमजोर भयो?",
 dict(**img('cfo_ops_gear'),imgW=440,imgH=440,items=[tx('COST MANAGEMENT',"लागत",780,c=G,size=68),tx('RESOURCE UTILIZATION',"Resources",890,c=W,size=68),tx('PRODUCTIVITY',"Productivity",1000,c=G,size=68),tx('EFFICIENCY',"कमजोर",1110,c=W,size=68)])),
("c15","यी प्रश्नको जवाफ Operations Leadership सँग हुनुपर्छ।",
 dict(**img('cfo_bd_ops_talk'),items=[tx('OPERATIONS HEAD',"Operations",820,c=G,size=90,sfx='pop'),tx('→ Owns Cost & Productivity',"Leadership",940,c=W,size=62)])),
("c16","त्यसैले, Sales Head ले Revenue र Collection को जिम्मेवारी लिनुपर्छ।",
 dict(**img('cfo_sales_briefcase'),imgW=440,imgH=440,items=[tx('त्यसैले...',"त्यसैले",770,c=D,size=52),tx('SALES HEAD',"Sales",860,c=G,size=96,sfx='pop'),chk(970,[['Revenue',True,'Revenue'],['Collection',True,'Collection']])])),
("c17","Operations Head ले Productivity, Cost Management र Efficiency को जिम्मेवारी लिनुपर्छ।",
 dict(**img('cfo_ops_gear'),imgW=440,imgH=440,items=[tx('OPERATIONS HEAD',"Operations",800,c=G,size=90,sfx='pop'),chk(910,[['Productivity',True,'Productivity'],['Cost Management',True,'Cost'],['Efficiency',True,'Efficiency']])])),
("c18","Business Head ले Growth, Business Model र Profitability को जिम्मेवारी लिनुपर्छ।",
 dict(**img('cfo_exec_folder'),imgW=440,imgH=440,items=[tx('BUSINESS HEAD',"Business",800,c=G,size=90,sfx='pop'),chk(910,[['Growth',True,'Growth'],['Business Model',True,'Model'],['Profitability',True,'Profitability']])])),
("c19","CFO ले Financial Planning, Analysis, Risk Management, Internal Control र Strategic Financial Guidance को जिम्मेवारी लिनुपर्छ।",
 dict(**img('cfo_exec_report'),imgW=420,imgH=420,items=[tx('CFO',"CFO",770,c=G,size=100,sfx='pop'),chk(870,[['Financial Planning',True,'Planning'],['Analysis',True,'Analysis'],['Risk Management',True,'Risk'],['Internal Control',True,'Internal'],['Strategic Guidance',True,'Strategic']])])),
("c20","र CEO ले यी सबै Leadership Functions बीच समन्वय गर्दै समग्र Business Performance को नेतृत्व गर्नुपर्छ।",
 dict(**img('cfo_c_hierarchy'),imgW=780,items=[tx('CEO',"CEO",900,c=G,size=110,sfx='impact'),tx('सबै Functions बीच समन्वय',"समन्वय",1030,c=W,size=60),tx('→ Overall Business Performance',"नेतृत्व",1130,c=G,size=58)])),
("c21","Variance बुझाउनु र Variance सिर्जना गर्ने निर्णयको जिम्मेवारी लिनु फरक कुरा हुन्।",
 dict(items=[pic('cfo_b_explain_variance','Variance',250,640),tx('Finance',"बुझाउनु",650,c='#7FA8F5',size=60),dict(k='chip',text='≠  फरक',on='फरक',y=730,c=R),pic('cfo_b_owning_cause','सिर्जना',800,640),tx('Business Leadership',"जिम्मेवारी",1200,c='#E3A33A',size=60)])),
("c22","एउटा प्रभावकारी Management Meeting मा CFO ले मात्र सबै Financial Results प्रस्तुत गरेर अरू Leadership Team सदस्यहरू चुपचाप बस्ने होइन।",
 dict(**img('cfo_bd_meeting'),items=[tx('EFFECTIVE MEETING',"प्रभावकारी",820,c=G,size=76),chk(920,[['CFO मात्र Results प्रस्तुत',False,'प्रस्तुत'],['बाँकी Team चुपचाप',False,'चुपचाप']])])),
("c23","सम्बन्धित Business Leaders ले आफ्नो Performance को विश्लेषण गर्नुपर्छ। आफ्ना निर्णयहरूको वित्तीय प्रभाव बुझाउनुपर्छ। र Performance सुधार गर्न स्पष्ट Action Plan प्रस्तुत गर्नुपर्छ।",
 dict(items=[pic('cfo_b_action_plan','सम्बन्धित',260,560),dict(k='chain',y=560,steps=[['PERFORMANCE REVIEW','Performance'],['ROOT CAUSE ANALYSIS','विश्लेषण'],['FINANCIAL IMPACT','वित्तीय'],['CORRECTIVE ACTION PLAN','Action']])])),
("c24","Finance ले उनीहरूको विश्लेषणलाई चुनौती दिनुपर्छ, Assumptions परीक्षण गर्नुपर्छ र निर्णयका वित्तीय जोखिमहरू देखाउनुपर्छ।",
 dict(**img('cfo_laptop_dash'),imgW=440,imgH=440,items=[tx('STRATEGIC CFO',"Finance",780,c=G,size=76),chk(880,[['Challenge the Analysis',True,'चुनौती'],['Test Assumptions',True,'Assumptions'],['Identify Financial Risks',True,'जोखिमहरू'],['Enable Better Decisions',True,'देखाउनुपर्छ']])])),
("c25","जब यस्तो संस्कृति विकास हुन्छ, Management Meeting केवल Numbers को समीक्षा गर्ने बैठक रहँदैन। त्यो Business Decisions, Accountability र Performance Improvement को बैठक बन्छ।",
 dict(items=[dict(k='split',y=300,h=700,cols=[['TRADITIONAL','जब',[['Numbers',False,'Numbers'],['Variance Explanation',False,'समीक्षा'],['Blame',False,'रहँदैन']]],
   ['MATURE','त्यो',[['Decisions',True,'Decisions'],['Accountability',True,'Accountability'],['Action Plans',True,'Performance'],['Performance Improvement',True,'Improvement']]]])])),
("c26","वित्तीय रूपमा परिपक्व संस्था त्यो होइन, जहाँ उत्कृष्ट CFO मात्र हुन्छन्।",
 dict(**img('cfo_woman_arms'),imgW=440,imgH=440,items=[tx('FINANCIAL MATURITY',"परिपक्व",790,c=G,size=80),tx('≠ उत्कृष्ट CFO मात्र',"उत्कृष्ट",920,c=R,size=70)])),
("c27","त्यो संस्था हो, जहाँ हरेक Leadership Team Member ले आफ्ना निर्णयहरूको वित्तीय प्रभाव बुझ्छन् र त्यसको जिम्मेवारी लिन्छन्।",
 dict(**img('cfo_bd_team_aligned'),items=[tx('हरेक Leader',"हरेक",820,c=W,size=74),chk(920,[['Financial Impact बुझ्छ',True,'प्रभाव'],['Ownership लिन्छ',True,'लिन्छन्']])])),
("c28","किनकि Financial Performance कुनै एउटा Department को KPI होइन। यो सम्पूर्ण Leadership Team को साझा जिम्मेवारी हो।",
 dict(items=[tx('एउटा Department को KPI होइन',"Department",250,c=D,size=54),dict(k='hub',on='Financial',y=760,r=340,text='FINANCIAL PERFORMANCE',nodes=[['CEO','सम्पूर्ण'],['SALES','सम्पूर्ण'],['OPERATIONS','Leadership'],['BUSINESS','Leadership'],['CFO','Team']]),pic('cfo_b_shared_acc','साझा',1170,640)])),
("c29","Finance is a department. Financial performance is everyone's responsibility.",
 dict(black=True,items=[tx('FINANCE IS A',"Finance",620,c=W,size=84),tx('DEPARTMENT.',"Finance",720,c=W,size=100,delay=10),tx('FINANCIAL PERFORMANCE IS',"performance",940,c=G,size=72,sfx='impact'),tx("EVERYONE'S",'everyone',1050,c=G,size=120),tx('RESPONSIBILITY.','responsibility',1180,c=G,size=100)])),
("c30","तपाईंको संस्थामा Financial Performance को जिम्मेवारी कसले लिन्छ? केवल CFO ले? वा सम्पूर्ण Leadership Team ले?",
 dict(items=[tx('कसले लिन्छ?',"कसले",420,c=W,size=80),tx('ONLY CFO?',"केवल",640,c='#7FA8F5',size=100,sfx='pop'),tx('OR',"वा",800,c=D,size=70),tx('ENTIRE LEADERSHIP TEAM?',"सम्पूर्ण",940,c=G,size=80,sfx='pop'),dict(k='chip',text='  ?  ',on='Team',y=1180,c=G,delay=8)])),
("c31","Growth Grantha. Finance Beyond the Numbers. The CFO Perspective.",
 dict(hideWatermark=True,items=[dict(k='logo',on='Growth',y=600),tx('GROWTH GRANTHA',"Growth",900,c=G,size=86),tx('FINANCE BEYOND THE NUMBERS',"Finance",1010,c=W,size=52),tx('THE CFO PERSPECTIVE',"CFO",1110,c=G,size=58),dict(k='endcard',last=110)])),
]
fade={'c29','c30','c31','c03','c21'};whip={'c02','c04','c07','c13','c16','c22','c28'}
p={"fps":30,"theme":"cinema","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.5,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/cfo-perspective/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1.0,"transition":0.7,"allTransitions":True},"brand":{"logo":None,"handle":"@growthgrantha"},
 "slug":"cfo-perspective","topic":"CFOPerspective","title":"Business Performance को जिम्मेवारी कसले लिन्छ?","scenes":[]}
for sid,n,d in S:
    d=dict(d);d['subtitles']=False
    if d.get('img'):
        d.setdefault('imgY',260)
        bot=d['imgY']+min(d.get('imgW',860)/d['ar'],d.get('imgH',760))
        ys=[it['y'] for it in d['items'] if 'y' in it and it['k'] not in ('endcard',)]
        dl=max(0,bot+115-min(ys)) if ys else 0
        for it in d['items']:
            if 'y' in it: it['y']+=dl
        if dl: print(sid,'shift',round(dl), 'max y',max(ys)+dl)
    t='none' if sid=='c01' else 'fade' if sid in fade else 'whip' if sid in whip else 'slide'
    p["scenes"].append({"id":sid,"type":"dk-panel","narration":n,"transition":t,"data":d})
json.dump(p,open("projects/cfo-perspective/project.json","w"),ensure_ascii=False,indent=1)
print(len(S))
