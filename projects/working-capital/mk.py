"""projects/working-capital/project.json: "Why do profitable businesses need a Working Capital Loan?" (white flow style).
Numbers: CCC = 30 + 45 - 15 = 60 days; Day 15 pay supplier, Day 75 collect (gap 60); 30 lakh / 30 days = 1 lakh/day x 60 = 60 lakh."""
import json
A=lambda m: f"scenes/wc_{m}"
def I(art=None,on=None,**k):
    d=dict(k)
    if art: d['art']=A(art)
    if on: d['on']=on
    return d
def Tx(label,on,y,s=48,tone='deep',x=500,**k): return dict(label=label,on=on,y=y,s=s,tone=tone,x=x,**k)
def sc(i,n,data,typ='flow',tr='none'): return {"id":f"w{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
L,R=dict(x=270,w=440),dict(x=730,w=440)
S=[
sc(1,"व्यवसाय नाफामा हुँदा पनि किन बैंकबाट Loan लिनुपर्छ?",
 dict(chain=False,items=[I('think',None,pre=True,y=480,h=430),I('profit_easel','नाफामा',y=1010,h=270,**L),I('bank','बैंकबाट',y=1010,h=230,**R),
   Tx('Profitable Business, But No Cash?','Loan',1270,52,'neg')])),
sc(2,"यसको एउटा प्रमुख कारण हो, Working Capital Requirement.",
 dict(items=[I('cycle','यसको',y=620,h=620),Tx('Working Capital Requirement','Working',1180,62,'gold')])),
sc(3,"मानौं, तपाईंको एउटा Trading Business छ।",
 dict(title='Trading Business',titleOn='मानौं',items=[I('warehouse','मानौं',y=470,h=300),I('team','Trading',y=970,h=300)])),
sc(4,"Supplier बाट खरिद गरेको सामानको पैसा १५ दिनमा तिर्नुपर्छ।",
 dict(items=[I('truck','Supplier',y=440,h=300),I('calendar','१५',y=900,h=280,label='Supplier Credit: 15 Days',tone='neg',s=56)])),
sc(5,"तर सामान बिक्री गर्न ३० दिन र ग्राहकबाट पैसा उठाउन थप ४५ दिन लाग्छ।",
 dict(chain=False,items=[I('shelves','सामान',y=540,h=320,label='Inventory Days: 30',s=44,**L),I('cash','ग्राहकबाट',y=540,h=280,label='Receivable Days: 45',s=44,tone='gold',**R),
   Tx('खरिद → बिक्री → असुली = 75 दिन','लाग्छ',1010,52,'deep')])),
sc(6,"अर्थात्, Supplier लाई १५औं दिनमा पैसा तिर्नुपर्छ, तर ग्राहकबाट ७५औं दिनमा मात्र पैसा प्राप्त हुन्छ।",
 dict(chain=False,items=[I('timeline','अर्थात्',y=460,h=260),Tx('Day 15: Supplier लाई भुक्तानी','१५औं',770,50,'neg'),
   Tx('Day 75: ग्राहकबाट असुली','७५औं',880,50,'pos'),Tx('60 Days Funding Gap','प्राप्त',1060,76,'gold')])),
sc(7,"बीचको ६० दिनको अन्तरलाई Cash Conversion Cycle भनिन्छ।",
 dict(title='Cash Conversion Cycle',titleOn='बीचको',items=[I('ccc_formula','बीचको',y=580,h=420),Tx('30 + 45 − 15 = 60 Days','Cash',1080,72,'gold')])),
sc(8,"यदि तपाईंको मासिक सामानको लागत ३० लाख रुपैयाँ छ भने, अनुमानित ६० लाख रुपैयाँ सञ्चालन पूँजी आवश्यक पर्न सक्छ।",
 dict(title='Working Capital Estimate',titleOn='यदि',chain=False,note='Simplified cost-based estimate (30 days a month).',items=[I('calculator','यदि',y=400,h=260),
   Tx('Monthly Cost: Rs. 30 Lakhs','मासिक',650,50),Tx('Daily Cost: Rs. 1 Lakh','लाख',745,50),Tx('Cash Conversion Cycle: 60 Days','अनुमानित',840,50),
   Tx('Rs. 1 Lakh × 60 = Rs. 60 Lakhs','सञ्चालन',990,64,'gold'),Tx('Estimated Working Capital','आवश्यक',1090,46,'muted')])),
sc(9,"आफ्नो पूँजीले यो आवश्यकता पूरा गर्न नसकेमा व्यवसायले Working Capital Loan लिन्छ।",
 dict(chain=False,items=[I('cash','आफ्नो',y=480,h=270,label='Own Capital',s=46,**L),I('bank','Loan',y=480,h=230,label='Bank Loan',s=46,tone='gold',**R),
   Tx('Requirement − Own Capital = Funding Gap','नसकेमा',880,44,'neg'),Tx('Working Capital Loan','Working',1010,70,'gold')])),
sc(10,"तर Loan लिनुअघि तीनवटा कुरामा ध्यान दिनुहोस्।",
 dict(items=[I('presenter_bulb','तर',y=600,h=520),Tx('Loan अघि ३ कुरा','तीनवटा',1110,76,'gold')])),
sc(11,"पहिलो, अनावश्यक Stock घटाउनुहोस्।",
 dict(chain=False,items=[I('opt_inventory','पहिलो',x=200,y=540,h=300,w=300),Tx('१. अनावश्यक Stock घटाउनुहोस्','अनावश्यक',890,50),I('shelves','Stock',y=1160,h=260)])),
sc(12,"दोस्रो, ग्राहकबाट समयमै पैसा उठाउनुहोस्।",
 dict(chain=False,items=[I('opt_inventory',None,pre=True,x=200,y=540,h=300,w=300),I('fast_receivable','दोस्रो',x=500,y=540,h=300,w=300),
   Tx('२. समयमै पैसा उठाउनुहोस्','समयमै',890,50),I('cash','उठाउनुहोस्',y=1150,h=240)])),
sc(13,"तेस्रो, Supplier सँग उचित Credit Period मिलाउनुहोस्।",
 dict(chain=False,items=[I('opt_inventory',None,pre=True,x=200,y=540,h=300,w=300),I('fast_receivable',None,pre=True,x=500,y=540,h=300,w=300),
   I('opt_payable','तेस्रो',x=800,y=540,h=300,w=300),Tx('३. उचित Credit Period मिलाउनुहोस्','उचित',890,50),I('handshake','मिलाउनुहोस्',y=1160,h=250)])),
sc(14,"यसले Loan को आवश्यकता र ब्याज खर्च दुवै घटाउन सक्छ।",
 dict(arrowTone='pos',items=[Tx('Lower Funding Gap  ↓','यसले',520,52,'pos',chip=True),Tx('Lower Loan Requirement  ↓','आवश्यकता',680,52,'pos',chip=True),
   Tx('Lower Interest Cost  ↓','ब्याज',840,52,'pos',chip=True),I('thumbs','घटाउन',y=1150,h=330,**{'from':-1})])),
sc(15,"याद राख्नुहोस्, Working Capital Loan व्यवसायको कारोबार सञ्चालन गर्न हो, निरन्तर घाटा धान्न होइन।",
 dict(chain=False,items=[I('right_use','याद',y=560,h=380,**L),I('wrong_use','निरन्तर',y=560,h=380,**R),
   Tx('Finance Operations,\nNot Continuous Losses.','होइन',1000,54,'deep')])),
sc(16,"किनकि नाफा र नगद एउटै कुरा होइनन्।",
 dict(items=[I('profit_cash','किनकि',y=600,h=420),Tx('Profit ≠ Cash','होइनन्',1070,100,'gold')])),
sc(17,"व्यवसाय नाफाले सफल हुन्छ, तर Cash Flow ले चलिरहन्छ।",
 dict(chain=False,items=[I('profit_easel','व्यवसाय',y=560,h=360,label='नाफा → सफल',s=50,**L),I('cash','Cash',y=580,h=300,label='Cash Flow → चलिरहन्छ',s=46,tone='pos',**R)])),
sc(18,"त्यसैले व्यवसायमा Loan लिनु गलत होइन। तर Loan लिनुअघि आफ्नो Working Capital Requirement र Cash Flow Cycle बुझ्नु आवश्यक छ।",
 dict(chain=False,items=[I('clipboard','त्यसैले',y=560,h=460),Tx('Loan लिनु गलत होइन','गलत',1000,60,'pos'),
   Tx('पहिले बुझ्नुहोस्:\nWorking Capital + Cash Flow Cycle','Working',1160,46,'gold')])),
sc(19,"सही उद्देश्यका लागि लिएको ऋण व्यवसाय वृद्धिको माध्यम बन्न सक्छ भने गलत उद्देश्यका लागि लिएको ऋण वित्तीय बोझ बन्न सक्छ।",
 dict(chain=False,items=[I('right_use','सही',y=560,h=380,label='वृद्धिको माध्यम',s=48,tone='pos',**L),I('wrong_use','गलत',y=560,h=380,label='वित्तीय बोझ',s=48,tone='neg',**R),
   Tx('Right Purpose. Right Amount.\nRight Financing.','बोझ',1060,52,'gold')])),
sc(20,"Growth Grantha — वित्तीय ज्ञान, व्यावसायिक सफलता।",dict(line='वित्तीय ज्ञान, व्यावसायिक सफलता।',endAt=75),'card-outro','fade'),
]
p={"slug":"working-capital","topic":"WorkingCapital","title":"नाफामा हुँदा पनि किन Loan चाहिन्छ? Working Capital","fps":30,"theme":"card","palette":"navy","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.0,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/working-capital/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.7},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"scenes":S}
json.dump(p,open('projects/working-capital/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
