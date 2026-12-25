import json
from PIL import Image
def ar(n):
    im=Image.open(f'public/art/lib/scenes/{n}.png');return round(im.width/im.height,3)
def img(n,**k): return dict(img=f'scenes/{n}',ar=ar(n),**k)
def pic(n,on,y,w,x=540,**k): return dict(k='pic',img=f'scenes/{n}',ar=ar(n),on=on,y=y,w=w,x=x,**k)
def tx(text,on,y,n=1,**k):
    k.setdefault('cps',48); return dict(k='text',text=text,on=on,n=n,y=y,**k)
def ct(to,on,y,n=1,**k): return dict(k='count',to=to,on=on,n=n,y=y,**k)
def chk(y,items): return dict(k='checks',y=y,items=items)
def chip(t,on,y,**k): return dict(k='chip',text=t,on=on,y=y,**k)
def chain(y,steps): return dict(k='chain',y=y,steps=steps)
G='#F3CF7A';R='#EF4444';GR='#22C55E';W='#F5F5F5';D='#9AA6BD';B='#7FA8F5'
WIG=[0.35,0.55,0.42,0.7,0.5,0.62,0.4,0.75,0.6,0.82]
def head(num,title,on,y):
    return [chip(f'{num:02d} / 11',on,y,c=G),tx(title,on,y+110,c=G,size=72,delay=4)]
S=[
("i01","तपाईं हरेक महिना तलब पाउनुहुन्छ।",
 dict(**img('inv_st_salary_credited'),items=[tx('MONTHLY SALARY',"तलब",900,c=W,size=86,sfx='cash')])),
("i02","तर के तपाईंलाई थाहा छ, नेपालमा आफ्नो तलबबाट नियमित रूपमा लगानी गर्ने कति वटा विकल्प छन्?",
 dict(items=[tx('MONTHLY SALARY',"तर",420,c=D,size=60),tx('↓',"नियमित",540,c=G,size=80),tx('MONTHLY INVESTMENT',"लगानी",660,c=W,size=80,sfx='pop'),tx('नेपालमा',"नेपालमा",860,c=D,size=60),ct(11,'नेपालमा',1040,post=' विकल्प',size=170,dur=30,sfx='impact')])),
("i03","धेरैलाई लाग्छ, लगानी गर्न कि त शेयर बजारमा जानुपर्छ, कि त घरजग्गा किन्नुपर्छ।",
 dict(items=[tx('धेरैलाई लाग्छ...',"धेरैलाई",300,c=D,size=60),pic('inv_stock_laptop','शेयर',400,420),tx('SHARE MARKET',"शेयर",880,c=W,size=80,sfx='pop'),tx('वा',"कि",1000,n=2,c=D,size=56),tx('REAL ESTATE',"घरजग्गा",1110,c=W,size=80,sfx='pop')])),
("i04","तर वास्तविकता त्यस्तो होइन। नेपालमा थोरै रकमबाट पनि नियमित बचत र लगानी सुरु गर्ने विभिन्न विकल्प छन्।",
 dict(items=[tx('लगानी यति मात्र होइन!',"वास्तविकता",250,c=G,size=70,sfx='impact'),dict(k='hub',on='थोरै',y=840,r=375,fs=32,text='MONTHLY INVESTMENT',nodes=[[x,'थोरै'] if i<4 else [x,'नियमित'] if i<8 else [x,'विभिन्न'] for i,x in enumerate(['RD','FD','CIT','EPF','SSF','SIP','SHARE','IPO','BOND','GOLD','INSURANCE'])]),tx('थोरै रकमबाट पनि सुरु',"सुरु",1340,c=W,size=56)])),
("i05","पहिलो — Recurring Deposit अर्थात् RD। यसमा प्रत्येक महिना निश्चित रकम बैंकमा जम्मा गरिन्छ।",
 dict(**img('inv_st_bank_rd_fd'),items=[*head(1,'RECURRING DEPOSIT (RD)','पहिलो',820),tx('हरेक महिना निश्चित रकम → बैंक',"प्रत्येक",1060,c=W,size=58)])),
("i06","केही बैंकमा मासिक पाँच सय रुपैयाँबाट पनि सुरु गर्न सकिन्छ। तोकिएको अवधि पूरा भएपछि जम्मा गरेको रकम र ब्याज प्राप्त हुन्छ।",
 dict(items=[tx('रु. ५०० बाट सुरु',"पाँच",300,c=G,size=96,sfx='pop'),tx('(केही बैंकमा)',"पाँच",410,c=D,size=46),dict(k='cbars',y=520,h=420,bw=170,gap=50,bars=[['Month 1',0.22,'#4A78C2','तोकिएको'],['Month 2',0.42,'#4A78C2','अवधि'],['Month 3',0.62,'#4A78C2','पूरा'],['Maturity',1.0,'#D4AF37','भएपछि']]),tx('Principal + Interest',"ब्याज",1080,c=GR,size=70,sfx='ding')])),
("i07","दोस्रो — Fixed Deposit अर्थात् FD। हरेक महिना बचत गरेको रकम जम्मा गर्दै निश्चित रकम पुगेपछि मुद्दती निक्षेपमा राख्न सकिन्छ। यसबाट तोकिएको अवधिसम्म निश्चित ब्याजदरमा आम्दानी प्राप्त हुन्छ।",
 dict(items=[*head(2,'FIXED DEPOSIT (FD)','दोस्रो',250),chain(520,[['MONTHLY SAVINGS','बचत'],['ACCUMULATED FUND','पुगेपछि'],['FIXED DEPOSIT','मुद्दती'],['INTEREST INCOME','आम्दानी']]),tx('RD = मासिक जम्मा  |  FD = एकमुष्ट',"ब्याजदरमा",1240,c=W,size=50)])),
("i08","तेस्रो — नागरिक लगानी कोष अर्थात् CIT। कर्मचारीले आफ्नो तलबबाट प्रत्येक महिना निश्चित रकम नागरिक लगानी कोषमा जम्मा गर्न सक्छन्। यसले दीर्घकालीन अवकाश बचत निर्माण गर्नुका साथै प्रचलित कानुनअनुसार कर सुविधा पनि प्रदान गर्न सक्छ।",
 dict(**img('inv_retire_piggy'),imgW=440,imgH=440,items=[*head(3,'नागरिक लगानी कोष (CIT)','तेस्रो',800),chk(1030,[['Monthly Contribution',True,'तलबबाट'],['Retirement Savings',True,'अवकाश'],['Eligible Tax Benefits',True,'कर']])])),
("i09","चौथो — कर्मचारी सञ्चय कोष अर्थात् EPF। यसमा आबद्ध कर्मचारीको तलबबाट नियमित रकम कट्टा गरिन्छ र रोजगारदाताले पनि तोकिएअनुसार रकम थप गर्छन्। यसको मुख्य उद्देश्य अवकाशपछिको आर्थिक सुरक्षा हो।",
 dict(items=[*head(4,'कर्मचारी सञ्चय कोष (EPF)','चौथो',250),pic('inv_epf_contrib','कट्टा',500,330,border=False),chain(860,[['EMPLOYEE  +  EMPLOYER','रोजगारदाताले'],['PROVIDENT FUND','उद्देश्य'],['RETIREMENT SECURITY','सुरक्षा']])])),
("i10","पाँचौँ — सामाजिक सुरक्षा कोष अर्थात् SSF। औपचारिक क्षेत्रका आबद्ध कर्मचारीको आधारभूत तलबबाट ११ प्रतिशत र रोजगारदाताबाट २० प्रतिशत गरी कुल ३१ प्रतिशत योगदान हुन्छ।",
 dict(items=[*head(5,'सामाजिक सुरक्षा कोष (SSF)','पाँचौँ',250),ct(11,'आधारभूत',600,pre='EMPLOYEE  ',post='%',size=96,c=W,sfx='pop'),tx('+',"रोजगारदाताबाट",710,c=G,size=70),ct(20,'रोजगारदाताबाट',820,pre='EMPLOYER  ',post='%',size=96,c=W,sfx='pop'),tx('=',"गरी",930,c=G,size=70),ct(31,'गरी',1050,pre='TOTAL  ',post='%',size=120,c=G,sfx='impact'),tx('*आधारभूत तलब (Basic Remuneration) मा',"योगदान",1180,c=D,size=42)])),
("i11","यसले अवकाश सुरक्षासँगै स्वास्थ्य उपचार, दुर्घटना तथा आश्रित परिवार सुरक्षासम्बन्धी सुविधा पनि प्रदान गर्छ। तर यो सम्पूर्ण रकम व्यक्तिगत अवकाश बचतमा जाने भने होइन।",
 dict(**img('inv_st_family_docs'),imgW=700,items=[chk(770,[['Retirement Security',True,'अवकाश'],['Medical Benefits',True,'स्वास्थ्य'],['Accident Protection',True,'दुर्घटना'],['Dependent Family Protection',True,'आश्रित']]),tx('Social Protection + Retirement',"प्रदान",1160,c=G,size=56),tx('31% ≠ व्यक्तिगत बचत मात्र',"होइन",1260,c=R,size=58,sfx='notify')])),
("i12","छैटौँ — Systematic Investment Plan अर्थात् SIP। नेपालमा विभिन्न Open-ended Mutual Fund हरूले SIP सुविधा उपलब्ध गराएका छन्। केही योजनामा मासिक एक हजार रुपैयाँबाट पनि लगानी सुरु गर्न सकिन्छ।",
 dict(**img('inv_st_advisor'),imgW=640,items=[*head(6,'SIP (Mutual Fund)','छैटौँ',760),tx('Open-ended Mutual Fund',"Open",990,c=W,size=58),tx('रु. १,००० बाट सुरु',"हजार",1100,c=G,size=80,sfx='pop'),tx('(केही योजनामा)',"हजार",1190,c=D,size=44)],
  footnote='उदाहरण: NIBL Sahabhagita Fund • NMB Saral Bachat Fund–E • Siddhartha Systematic Investment Scheme (सिफारिस होइन)',footY=1290)),
("i13","तपाईंको रकम पेशागत Fund Manager ले विभिन्न धितोपत्रमा लगानी गर्छन्। तर SIP को प्रतिफल निश्चित हुँदैन र बजारको अवस्थाअनुसार लगानीको मूल्य घटबढ हुन सक्छ।",
 dict(items=[chain(240,[['YOU: MONTHLY SIP','तपाईंको'],['FUND MANAGER','Fund'],['DIVERSIFIED PORTFOLIO','धितोपत्रमा']]),dict(k='line',on='प्रतिफल',y=800,h=360,series=[{'pts':WIG,'c':G,'label':'NAV','on':'प्रतिफल'}]),tx('Market-Linked | Not Guaranteed',"घटबढ",1260,c=R,size=56,sfx='notify')])),
("i14","सातौँ — Direct Share Investment। हरेक महिना निश्चित रकम छुट्याएर नेपाल स्टक एक्सचेन्ज अर्थात् NEPSE मा सूचीकृत कम्पनीका शेयर खरिद गर्न सकिन्छ। यसबाट Dividend र Capital Gain प्राप्त हुन सक्छ।",
 dict(**img('inv_ch_investor_desk'),imgW=460,imgH=420,items=[*head(7,'DIRECT SHARE (NEPSE)','सातौँ',770),tx('DIVIDEND',"Dividend",1020,c=GR,size=80,sfx='coin'),tx('+ CAPITAL GAIN',"Capital",1130,c=GR,size=80,sfx='coin')])),
("i15","तर कम्पनीको वित्तीय अवस्था, व्यावसायिक सम्भावना र बजार मूल्यको विश्लेषण आवश्यक हुन्छ। यसमा लगानी गुम्ने जोखिम पनि हुन्छ।",
 dict(items=[tx('विश्लेषण आवश्यक',"तर",250,c=G,size=72),chk(340,[['Financial Performance',True,'वित्तीय'],['Business Prospects',True,'व्यावसायिक'],['Market Valuation',True,'बजार']]),dict(k='line',on='विश्लेषण',y=660,h=380,series=[{'pts':[0.4,0.62,0.5,0.78,0.55,0.35,0.5,0.3,0.48,0.42],'c':R,'label':'Price','on':'विश्लेषण'}]),tx('Higher Risk | Growth Potential',"जोखिम",1140,c=R,size=58,sfx='notify')])),
("i16","आठौँ — IPO Investment। कम्पनीको सार्वजनिक शेयर निष्कासन खुलेको समयमा Mero Share मार्फत आवेदन दिन सकिन्छ। तर IPO हरेक महिना उपलब्ध हुने वा आवेदन दिएको शेयर निश्चित रूपमा पर्ने भन्ने हुँदैन।",
 dict(**img('inv_st_ipo_home'),imgW=560,items=[*head(8,'IPO INVESTMENT','आठौँ',700),chain(920,[['APPLY (Mero Share)','आवेदन'],['ALLOTMENT ?','IPO',2],['SHARES  /  FUND RELEASE','पर्ने']]),tx('Allotment Not Guaranteed',"हुँदैन",1440,c=R,size=54,sfx='notify')])),
("i17","नवौँ — Debenture तथा सरकारी बचतपत्र। यी ऋणमा आधारित लगानीका साधन हुन्। यसबाट तोकिएको सर्तअनुसार ब्याज आम्दानी प्राप्त गर्न सकिन्छ। हरेक महिना रकम छुट्याएर यस्ता ऋणपत्र उपलब्ध भएको समयमा लगानी गर्न सकिन्छ।",
 dict(items=[*head(9,'DEBENTURE / बचतपत्र','नवौँ',250),pic('inv_govt_bond','ऋणमा',490,400),chain(960,[['BOND / DEBENTURE','ऋणमा'],['INTEREST PAYMENTS','ब्याज'],['MATURITY','सर्तअनुसार']]),tx('Issuer Risk | उपलब्ध हुँदा मात्र',"उपलब्ध",1450,c=R,size=52)])),
("i18","दसौँ — सुन अर्थात् Gold। नियमित बचतबाट निश्चित रकम जम्मा भएपछि सुन खरिद गरेर पनि सम्पत्तिलाई विविधीकरण गर्न सकिन्छ। तर सुनको मूल्य घटबढ हुन्छ र यसबाट नियमित ब्याज वा लाभांश प्राप्त हुँदैन।",
 dict(items=[*head(10,'सुन (GOLD)','दसौँ',250),dict(k='line',on='विविधीकरण',y=500,h=340,series=[{'pts':[0.3,0.45,0.4,0.6,0.52,0.7,0.58,0.66,0.5,0.72],'c':'#D4AF37','label':'Gold Price','on':'विविधीकरण'}]),chk(940,[['Asset Diversification',True,'विविधीकरण'],['Price Fluctuation',False,'घटबढ'],['No Regular Interest',False,'ब्याज'],['No Dividend',False,'लाभांश']])])),
("i19","एघारौँ — जीवन बीमा। केही जीवन बीमा योजनामा नियमित प्रिमियम भुक्तानी गरेर आर्थिक सुरक्षासँगै दीर्घकालीन बचत पनि निर्माण गर्न सकिन्छ। तर याद राख्नुहोस्, जीवन बीमाको प्राथमिक उद्देश्य आर्थिक जोखिमबाट सुरक्षा प्रदान गर्नु हो, लगानीको प्रतिफल मात्र होइन।",
 dict(**img('inv_ch_insurance_agent'),imgW=420,imgH=420,items=[*head(11,'जीवन बीमा','एघारौँ',760),tx('PROTECTION',"सुरक्षासँगै",990,c=GR,size=76),tx('+ SAVINGS COMPONENT',"दीर्घकालीन",1090,c=W,size=62),tx('Insurance = Protection First',"प्राथमिक",1210,c=G,size=60,sfx='ding')])),
("i20","अब सबैभन्दा महत्त्वपूर्ण कुरा। मानौँ, तपाईंले प्रत्येक महिना १० हजार रुपैयाँ नियमित लगानी गर्नुभयो। वार्षिक औसत ८ प्रतिशत प्रतिफल प्राप्त भएको काल्पनिक अवस्थामा,",
 dict(items=[tx('सबैभन्दा महत्त्वपूर्ण कुरा...',"अब",300,c=D,size=60),tx('MONTHLY INVESTMENT',"मानौँ",480,c=W,size=60),ct(10000,'१०',600,pre='Rs. ',size=120,sfx='cash'),tx('ASSUMED ANNUAL RETURN',"वार्षिक",800,c=W,size=60),ct(8,'८',920,post='%',size=120,sfx='pop'),tx('FV = P × [((1 + r)^n − 1) / r]',"काल्पनिक",1100,c=G,size=52),tx('Monthly compounding • Hypothetical',"काल्पनिक",1190,c=D,size=40,delay=12)])),
("i21","१० वर्षमा करिब १८ लाख २९ हजार रुपैयाँ, २० वर्षमा करिब ५८ लाख ९० हजार रुपैयाँ, र ३० वर्षमा करिब १ करोड ४९ लाख रुपैयाँको सम्पत्ति निर्माण हुन सक्छ।",
 dict(items=[tx('Rs. 10,000 / month @ 8%',"१०",240,c=W,size=54),dict(k='stack',y=420,h=640,bars=[['10 YRS',18.29,12,'१०'],['20 YRS',58.90,24,'२०'],['30 YRS',149.04,36,'३०']]),tx('Invested: 12L  •  24L  •  36L',"निर्माण",1240,c='#7FA8F5',size=46)],
  footnote='*8% वार्षिक प्रतिफल मानिएको, ग्यारेन्टी होइन। कर/शुल्क/मुद्रास्फीति नजोडिएको।',footY=1340)),
("i22","यो निश्चित प्रतिफल होइन, Compounding को शक्ति बुझाउने एउटा उदाहरण मात्र हो।",
 dict(items=[tx('POWER OF COMPOUNDING',"Compounding",280,c=G,size=70,sfx='impact'),dict(k='line',on='यो',y=400,h=520,series=[{'pts':[0,0.04,0.09,0.15,0.23,0.33,0.45,0.6,0.78,1.0],'c':'#D4AF37','label':'0 → 30 yrs','on':'यो'}]),tx('Illustrative only. Actual returns may vary.',"उदाहरण",1040,c=R,size=46)])),
("i23","हरेक लगानीको जोखिम, प्रतिफल, रकम फिर्ता लिन सकिने समय र उद्देश्य फरक हुन्छ।",
 dict(items=[tx('हरेक लगानी फरक',"हरेक",300,c=D,size=60),tx('RISK',"जोखिम",470,c=R,size=96,sfx='pop'),tx('RETURN',"प्रतिफल",620,c=GR,size=96,sfx='pop'),tx('LIQUIDITY',"फिर्ता",770,c=B,size=96,sfx='pop'),tx('INVESTMENT HORIZON',"समय",920,c=G,size=84,sfx='pop')])),
("i24","त्यसैले वित्तीय लक्ष्य, लगानी अवधि र जोखिम वहन गर्ने क्षमताका आधारमा लगानीका विकल्पहरू बुझ्नु आवश्यक छ।",
 dict(items=[chk(260,[['Financial Goal',True,'लक्ष्य'],['Investment Horizon',True,'अवधि'],['Risk Capacity',True,'क्षमताका']]),dict(k='cbars',on='विकल्पहरू',y=620,h=360,bw=170,gap=50,bars=[['Deposits',0.25,'#22C55E','विकल्पहरू'],['Bonds',0.45,'#84CC16','विकल्पहरू'],['SIP',0.68,'#F59E0B','बुझ्नु'],['Shares',0.95,'#EF4444','आवश्यक']]),tx('Lower Risk  →  Higher Risk',"आवश्यक",1120,c=W,size=52)],
  footnote='Conceptual only. EPF/CIT/SSF = retirement savings; Insurance = protection.',footY=1210)),
("i25","सम्पत्ति निर्माण गर्न ठूलो आम्दानी मात्र होइन, नियमितता र वित्तीय अनुशासन पनि आवश्यक हुन्छ।",
 dict(**img('inv_30y'),imgW=440,imgH=560,items=[tx('CONSISTENCY',"नियमितता",900,c=G,size=84,sfx='pop'),tx('DISCIPLINE',"अनुशासन",1020,c=W,size=84,sfx='pop'),tx('COMPOUNDING',"आवश्यक",1140,c=G,size=84,sfx='pop')])),
("i26","तपाईं आफ्नो मासिक तलबबाट कुन माध्यममा लगानी गर्दै हुनुहुन्छ?",
 dict(**img('inv_st_family_happy'),imgW=700,items=[tx('तपाईंको मासिक लगानी',"तपाईं",620,c=W,size=84),tx('कहाँ छ?',"कुन",760,c=G,size=110,sfx='pop'),tx('Comment मा लेख्नुहोस्',"हुनुहुन्छ",960,c=D,size=56)])),
("i27","Growth Grantha. Finance Beyond the Numbers. The CFO Perspective.",
 dict(hideWatermark=True,items=[dict(k='logo',on='Growth',y=600),tx('GROWTH GRANTHA',"Growth",900,c=G,size=86),tx('FINANCE BEYOND THE NUMBERS',"Finance",1010,c=W,size=52),tx('THE CFO PERSPECTIVE',"CFO",1110,c=G,size=58),dict(k='endcard',last=110)])),
]
fade={'i20','i25','i26','i27','i22'};whip={'i05','i07','i08','i09','i10','i12','i14','i16','i17','i18','i19'}
p={"fps":30,"theme":"cinema","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.5,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/salary-invest-11/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1.0,"transition":0.7,"allTransitions":True},"brand":{"logo":None,"handle":"@growthgrantha"},
 "slug":"salary-invest-11","topic":"SalaryInvest11","title":"नेपालमा तलबबाट मासिक लगानी गर्ने ११ विकल्प","scenes":[]}
for sid,n,d in S:
    d=dict(d);d['subtitles']=False
    if d.get('img'):
        d.setdefault('imgY',260)
        bot=d['imgY']+min(d.get('imgW',860)/d['ar'],d.get('imgH',760))
        ys=[it['y'] for it in d['items'] if 'y' in it and it['k']!='endcard']
        dl=max(0,bot+115-min(ys)) if ys else 0
        for it in d['items']:
            if 'y' in it: it['y']+=dl
        if dl: print(sid,'shift',round(dl),'max y',round(max(ys)+dl))
    t='none' if sid=='i01' else 'fade' if sid in fade else 'whip' if sid in whip else 'slide'
    p["scenes"].append({"id":sid,"type":"dk-panel","narration":n,"transition":t,"data":d})
json.dump(p,open("projects/salary-invest-11/project.json","w"),ensure_ascii=False,indent=1)
print(len(S))
