"""projects/stock-broker/project.json: How do stock brokers make money? (white flow style, navy info / green profit / red loss).
Checked in code: 10 Cr x 0.24% x 20 = 48,00,000; 48 L - 15 L = 33 L; 2 Cr x 0.24% x 20 = 9,60,000; 9.6 L - 15 L = -5.4 L; 10->2 Cr = -80%.
Commission slab 0.24%-0.36% from the user's sheet. No NEPSE/SEBON split percentages shown (brief)."""
import json
from PIL import Image
A=lambda m: f"scenes/sb_{m}"
def I(art,on=None,**k):
    d=dict(art=A(art),**k)
    if on: d['on']=on
    return d
def Tx(label,on,y,s=60,tone='deep',x=500,**k): return dict(label=label,on=on,y=y,s=s,tone=tone,x=x,**k)
def sc(i,n,data,typ='flow',tr='none'): return {"id":f"b{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
L,R=dict(x=270,w=440),dict(x=730,w=440)
EX='Illustrative Example'
S=[
sc(1,"तपाईंले शेयर बजारमा नाफा कमाउनुस् वा घाटा व्यहोर्नुस्, शेयर ब्रोकरले भने हरेक कारोबारबाट कमिसन कमाउँछ।",
 dict(chain=False,items=[I('hook',None,pre=True,y=560,h=520),Tx('Investor: Profit or Loss','घाटा',1000,56,'neg'),Tx('Broker Earns Commission','कमिसन',1110,64,'pos',chip=True)])),
sc(2,"तर के शेयर ब्रोकरको व्यवसाय सधैं नाफामा हुन्छ त?",
 dict(items=[I('office','तर',y=470,h=440),I('worried','सधैं',y=900,h=380,from_=-1),Tx('Is Brokerage Always Profitable?','नाफामा',1200,60,'neg',from_=-1)])),
sc(3,"नेपालमा शेयर ब्रोकरले कारोबार रकमअनुसार ०.२४ प्रतिशतदेखि ०.३६ प्रतिशतसम्म कमिसन उठाउँछ।",
 dict(title='Brokerage Commission',titleOn='नेपालमा',chain=False,items=[I('comm_table','नेपालमा',y=640,h=620),Tx('0.24% – 0.36%','०.२४',1110,96,'gold')])),
sc(4,"उठाएको सम्पूर्ण कमिसन भने ब्रोकरको आम्दानी हुँदैन। त्यसको केही हिस्सा NEPSE र SEBON लाई बुझाउनुपर्छ।",
 dict(chain=False,items=[I('pie','उठाएको',y=600,h=560),Tx('Broker • NEPSE • SEBON','NEPSE',1050,56,'deep'),Tx('Gross Commission ≠ Net Revenue','हुँदैन',1160,48,'neg',chip=True)])),
sc(5,"अन्य व्यवसायजस्तै शेयर ब्रोकरको व्यवसायमा पनि Season र Off-season हुन्छ।",
 dict(chain=False,items=[I('active','अन्य',x=500,y=440,h=440),I('slow','Season',x=500,y=930,h=440),Tx('Active Market vs Slow Market','Off-season',1290,58,'deep')])),
sc(6,"तर यसको Season चाडपर्व वा मौसमले होइन, Market Cycle र Trading Volume ले निर्धारण गर्छ।",
 dict(items=[I('cycle','तर',y=480,h=460),I('volume','Trading',y=980,h=420),Tx('Volume decides Revenue','निर्धारण',1300,58,'gold',from_=-1)])),
sc(7,"अब एउटा उदाहरण हेरौं। मानौं, एउटा ब्रोकरको दैनिक कारोबार १० करोड, प्रभावकारी खुद कमिसन दर ०.२४ प्रतिशत र महिनामा २० कारोबार दिन छन्।",
 dict(title='Example: Active Market',titleOn='अब',chain=False,note=EX,items=[Tx(EX,'अब',300,44,'gold',chip=True),
   Tx('Daily Turnover: Rs. 10 Crore','१०',520,64,'deep'),Tx('Net Commission: 0.24%','०.२४',680,64,'deep'),Tx('Trading Days: 20','२०',840,64,'deep')])),
sc(8,"यसरी मासिक आम्दानी ४८ लाख हुन्छ।",
 dict(title='Monthly Revenue',chain=False,note=EX,items=[Tx('Rs. 10 Crore × 0.24% × 20','यसरी',360,60,'deep'),
   Tx('= Rs. 48,00,000','४८',500,92,'pos'),I('ex_active','मासिक',y=920,h=480)])),
sc(9,"मासिक सञ्चालन खर्च १५ लाख छ भने नाफा ३३ लाख हुन्छ।",
 dict(title='Operating Profit',chain=False,note=EX,items=[Tx('Revenue: Rs. 48 Lakh','मासिक',330,58,'deep'),Tx('Operating Cost: − Rs. 15 Lakh','१५',450,58,'neg'),
   Tx('Operating Profit: Rs. 33 Lakh','३३',580,54,'pos',chip=True),I('happy_broker','३३',y=960,h=440)])),
sc(10,"तर बजार सुस्त भएर दैनिक कारोबार २ करोडमा झर्‍यो भने?",
 dict(chain=False,items=[I('slow','तर',y=520,h=480),Tx('Rs. 10 Crore → Rs. 2 Crore','२',930,66,'deep'),Tx('Trading Volume Down 80%','झर्‍यो',1060,66,'neg',chip=True)])),
sc(11,"मासिक आम्दानी ९ लाख ६० हजारमा सीमित हुन्छ।",
 dict(title='Example: Slow Market',chain=False,note=EX,items=[Tx('Rs. 2 Crore × 0.24% × 20','मासिक',360,60,'deep'),
   Tx('= Rs. 9,60,000','९',500,92,'neg'),Tx('Rs. 48 Lakh → Rs. 9.6 Lakh','सीमित',640,54,'gold'),I('ex_slow','सीमित',y=1000,h=440)])),
sc(12,"तर सञ्चालन खर्च १५ लाख नै रह्यो भने मासिक ५ लाख ४० हजार घाटा हुन्छ।",
 dict(title='Operating Loss',chain=False,note=EX,items=[Tx('Revenue: Rs. 9.6 Lakh','तर',330,58,'deep'),Tx('Operating Cost: − Rs. 15 Lakh','१५',450,58,'neg'),
   Tx('Operating Loss: Rs. 5.4 Lakh','हजार',580,54,'neg',chip=True),I('sad','घाटा',y=960,h=440)])),
sc(13,"यसबाहेक ग्राहकले समयमा पैसा नतिर्ने Credit Risk, Settlement गर्न पैसा नपुग्ने Liquidity Risk, बैंकको ब्याज खर्च र नियामकीय परिवर्तनको जोखिम पनि हुन्छ।",
 dict(title='Major Risks',titleOn='यसबाहेक',chain=False,items=[I('credit','ग्राहकले',y=480,h=360,**L),I('liquidity','Settlement',y=480,h=360,**R),
   I('financing','बैंकको',y=900,h=360,**L),I('regulatory','नियामकीय',y=900,h=360,**R)])),
sc(14,"त्यसैले शेयर ब्रोकरको व्यवसाय बाहिरबाट हेर्दा आकर्षक देखिए पनि यो अत्यन्तै Market-dependent र Risk-sensitive व्यवसाय हो।",
 dict(chain=False,items=[I('office','त्यसैले',y=520,h=480),Tx('Market-Dependent Business','Market-dependent',940,60,'deep',chip=True),Tx('Risk-Sensitive Business','Risk-sensitive',1080,60,'neg',chip=True)])),
sc(15,"सक्रिय बजारमा नाफा कमाउनु अवसर हो, तर सुस्त बजारमा पनि व्यवसाय टिकाउन सक्नु वास्तविक वित्तीय व्यवस्थापन हो।",
 dict(chain=False,items=[I('takeaway','सक्रिय',y=560,h=520),Tx('Earning Profit is an Opportunity.','अवसर',960,52,'pos'),Tx('Sustaining Business is\nFinancial Management.','टिकाउन',1100,58,'deep')])),
sc(16,"यस्तै वित्तीय तथा व्यावसायिक ज्ञानका लागि Growth Grantha सँग जोडिनुहोस्।",
 dict(chain=False,items=[Tx('GROWTH GRANTHA','यस्तै',600,96,'deep'),Tx('Learn. Understand. Grow.','ज्ञानका',740,58,'gold'),Tx('Follow for More Financial Insights.','जोडिनुहोस्',880,48,'pos',chip=True)])),
sc(17,"Disclaimer: प्रस्तुत गणना काल्पनिक उदाहरण तथा अनुमानमा आधारित छ। वास्तविक आम्दानी र नाफा फरक हुन सक्छ। यस गणनामा बैंकको ब्याज, आयकर तथा अन्य अतिरिक्त खर्च समावेश गरिएको छैन।",
 dict(chain=False,items=[Tx('Disclaimer','Disclaimer',400,64,'gold',chip=True),
   Tx('The calculations are illustrative,\nbased on assumed trading volumes,\nnet commission rates and operating\nexpenses. Actual revenue and profit\nmay vary. Financing costs, income tax\nand other expenses are excluded.','प्रस्तुत',760,46,'deep'),
   Tx('This video is for educational purposes only.','समावेश',1130,44,'neg')])),
sc(18,"Growth Grantha",dict(line='Learn. Understand. Grow.',endAt=75,subtitles=False),'card-outro','fade'),
]
for s in S:
    for it in s['data'].get('items',[]):
        if 'from_' in it: it['from']=it.pop('from_')
        if 'art' in it:
            iw,ih=Image.open(f"public/art/lib/{it['art']}.png").size
            it['h']=int(min(it['h'],(it.get('w',980) if 'w' in it else 980)*ih/iw))
p={"slug":"stock-broker","topic":"StockBroker","title":"Share Broker ko Business","fps":30,"theme":"card","palette":"navy","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.5,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/stock-broker/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.6},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"scenes":S}
json.dump(p,open('projects/stock-broker/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
