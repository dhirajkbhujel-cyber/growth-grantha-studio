"""projects/cinema-popcorn/project.json: "Ticket Rs. 400, Popcorn Rs. 500: why?" in the white flow style. Run from repo root.
Numbers (illustrative): ticket 400 - 200 share/variable = 200 contribution (50%); popcorn 500 - 80 = 420 (84%)."""
import json
A=lambda m: f"scenes/cin_{m}"
def I(art=None,on=None,**k):
    d=dict(k)
    if art: d['art']=A(art)
    if on: d['on']=on
    return d
def P(art,on,**k): return I(art,on,photo=True,**k)
def Tx(label,on,y,s=48,tone='deep',x=500,**k): return dict(label=label,on=on,y=y,s=s,tone=tone,x=x,**k)
def sc(i,n,data,typ='flow',tr='none'): return {"id":f"p{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
ILL='Illustrative example only. Contribution ≠ Net Profit.'
S=[
sc(1,"फिल्म हलमा टिकटको मूल्य ४०० रुपैयाँ,",
 dict(items=[I('hall',None,pre=True,x=500,y=450,h=400),I('ticket','टिकटको',x=500,y=1010,h=380)])),
sc(2,"तर एक बट्टा पपकर्नको मूल्य ५०० रुपैयाँ!",
 dict(chain=False,items=[I('ticket',None,pre=True,x=270,y=560,h=250,w=420),I('popcorn','पपकर्नको',x=730,y=540,h=440,w=440),
   Tx('Popcorn > Ticket ?!','५००',1000,84,'neg')])),
sc(3,"आखिर किन? कहिल्यै सोच्नुभएको छ?",
 dict(items=[I('confused','आखिर',x=500,y=620,h=560),Tx('WHY?','किन',1150,120,'neg')])),
sc(4,"यसको पछाडि एउटा रोचक Financial Funda छ।",
 dict(items=[I('funda','यसको',x=500,y=620,h=520),Tx('Ticket vs Popcorn को हिसाब','रोचक',1110,52,'deep')])),
sc(5,"फिल्मको टिकट बिक्रीबाट आएको सबै पैसा फिल्म हलको हुँदैन।",
 dict(title='Ticket Revenue Sharing',titleOn='फिल्मको',items=[I('ticket','फिल्मको',x=500,y=520,h=360),Tx('सबै पैसा हलको होइन','हुँदैन',1000,70,'neg')])),
sc(6,"त्यसको केही हिस्सा फिल्म निर्माता तथा वितरकलाई जान्छ।",
 dict(title='Ticket Revenue Sharing',chain=False,items=[I('revshare','त्यसको',x=500,y=520,h=300),
   Tx('Producer','निर्माता',930,46,chip=True,x=230,w=320,**{'from':0}),Tx('Distributor','वितरकलाई',930,46,chip=True,x=500,w=320,**{'from':0}),
   Tx('Cinema Hall','जान्छ',930,46,chip=True,tone='gold',x=780,w=320,**{'from':0})])),
sc(7,"तर पपकर्न बिक्रीबाट हुने आम्दानीको अधिकांश हिस्सा फिल्म हलकै हुन्छ।",
 dict(title='Food & Beverage Revenue',titleOn='तर',items=[I('counter','तर',x=500,y=560,h=440),Tx('अधिकांश हिस्सा → Cinema Hall','अधिकांश',1060,56,'pos')])),
sc(8,"उदाहरणका लागि, मानौँ ४०० रुपैयाँको टिकटबाट हललाई २०० रुपैयाँ बाँकी रहन्छ।",
 dict(title='Illustrative Example',titleOn='उदाहरणका',note=ILL,items=[I('ticket','उदाहरणका',x=500,y=420,h=260),I('tab_ticket','२००',x=500,y=920,h=430)])),
sc(9,"तर ८० रुपैयाँ प्रत्यक्ष लागत परेको पपकर्न ५०० रुपैयाँमा बेच्दा ४२० रुपैयाँ बाँकी रहन्छ।",
 dict(title='Illustrative Example',note=ILL,items=[I('popcorn','तर',x=500,y=390,h=300,label='प्रत्यक्ष लागत Rs. 80',s=44,tone='neg'),
   I('tab_popcorn','बेच्दा',x=500,y=930,h=400),Tx('Rs. 500 − Rs. 80 = Rs. 420','४२०',1290,54,'pos',**{'from':-1})])),
sc(10,"Financial Management को भाषामा यसलाई Contribution Margin भनिन्छ।",
 dict(title='Contribution Margin',titleOn='Financial',note=ILL,items=[I('contrib_bars','Financial',x=500,y=470,h=360),I('margin_donuts','Contribution',x=500,y=980,h=400),
   Tx('200 ÷ 400 = 50%   ·   420 ÷ 500 = 84%','भनिन्छ',1300,40,'muted',**{'from':-1})])),
sc(11,"अर्कोतर्फ, एकपटक ग्राहक फिल्म हलभित्र प्रवेश गरेपछि खानेकुरा किन्ने विकल्प सीमित हुन्छन्।",
 dict(items=[P('captive','अर्कोतर्फ',x=500,y=430,h=340,label='Customer Inside Cinema',s=44),I('alternatives','विकल्प',x=500,y=1010,h=330)])),
sc(12,"यसलाई Captive Market भनिन्छ।",
 dict(items=[P('captive','यसलाई',x=500,y=560,h=420),Tx('Captive Market','Captive',1080,100,'gold')])),
sc(13,"अब यसबाट हामीले आफ्नो व्यवसायमा के सिक्ने?",
 dict(items=[I('lesson','अब',x=500,y=600,h=470),Tx('हाम्रो व्यवसायमा के सिक्ने?','के',1100,62,'deep')])),
sc(14,"व्यवसायमा सबै उत्पादन समान नाफा कमाउनका लागि राखिएका हुँदैनन्।",
 dict(chain=False,items=[I('ticket','व्यवसायमा',x=270,y=520,h=240,w=420),I('popcorn','व्यवसायमा',d=6,x=730,y=500,h=320,w=420),
   Tx('सबै उत्पादन','सबै',870,64,'deep'),Tx('उस्तै नाफाका लागि होइनन्','हुँदैनन्',980,60,'neg')])),
sc(15,"केही उत्पादन ग्राहक आकर्षित गर्न राखिन्छन् भने केही उत्पादन नाफा बढाउन राखिन्छन्।",
 dict(chain=False,items=[I('acquisition','केही',x=270,y=560,h=320,w=440),I('profitgen','भने',x=730,y=560,h=320,w=440),
   Tx('ग्राहक तान्ने','आकर्षित',880,52,'deep',x=270,w=440),Tx('नाफा बढाउने','बढाउन',880,52,'pos',x=730,w=440)])),
sc(16,"त्यसैले आफ्नो व्यवसायमा कुन उत्पादन धेरै बिक्री भइरहेको छ भन्ने मात्र नहेर्नुहोस्।",
 dict(items=[I('productwise','त्यसैले',x=500,y=520,h=380),Tx('High Sales ≠ High Profit','मात्र',1000,66,'neg')])),
sc(17,"कुन उत्पादनले ग्राहक आकर्षित गरिरहेको छ, कुन उत्पादनले सञ्चालन खर्च धानिरहेको छ र कुन उत्पादनले नाफा बढाइरहेको छ भन्ने पनि विश्लेषण गर्नुहोस्।",
 dict(title='Product-wise Analysis',titleOn='कुन',chain=False,items=[I('three_roles','कुन',x=500,y=470,h=300),
   Tx('Customer Acquisition','आकर्षित',820,48,chip=True),Tx('Fixed Cost Coverage','सञ्चालन',940,48,chip=True,tone='gold'),
   Tx('Profit Generation','बढाइरहेको',1060,48,chip=True,tone='pos'),Tx('विश्लेषण गर्नुहोस्','विश्लेषण',1210,56,'deep')])),
sc(18,"किनकि सबैभन्दा धेरै बिक्री हुने उत्पादन नै सबैभन्दा धेरै नाफा दिने उत्पादन नहुन सक्छ।",
 dict(items=[I('drivers','किनकि',x=500,y=560,h=420),Tx('Revenue Driver ≠ Profit Driver','नाफा',1060,58,'gold')])),
sc(19,"व्यवसायमा बिक्री बढाउनु मात्र पर्याप्त हुँदैन, सही Revenue Mix र Profit Margin व्यवस्थापन गर्न पनि जान्नुपर्छ।",
 dict(title='Revenue Mix + Margin Management',titleOn='व्यवसायमा',titleS=44,chain=False,items=[I('revmix','व्यवसायमा',x=500,y=500,h=380),
   Tx('बिक्री मात्र पर्याप्त छैन','पर्याप्त',890,58,'neg'),Tx('Revenue Mix + Profit Margin','Revenue',1010,58,'gold')])),
sc(20,"यस्तै Financial Insights मार्फत तपाईंको व्यवसायको वित्तीय अवस्था बुझ्न, सही व्यावसायिक निर्णय लिन र नाफा बढाउन Growth Grantha ले तपाईंलाई सहयोग गर्न सक्छ।",
 dict(chain=False,items=[I('insights','यस्तै',x=500,y=500,h=400),
   Tx('बुझ्न','बुझ्न',880,48,chip=True,x=230,w=300),Tx('निर्णय','निर्णय',880,48,chip=True,x=500,w=300),Tx('नाफा','नाफा',880,48,chip=True,tone='pos',x=770,w=300),
   Tx('Growth Grantha ले सहयोग गर्न सक्छ','Growth',1030,52,'gold')])),
sc(21,"व्यवसाय र वित्तीय व्यवस्थापनसम्बन्धी यस्तै उपयोगी जानकारीका लागि Growth Grantha लाई Follow गर्न नभुल्नुहोला।",
 dict(items=[I('phone_follow','व्यवसाय',x=500,y=600,h=540),Tx('Follow Growth Grantha','Follow',1130,70,'deep')])),
sc(22,"Growth Grantha — Finance Beyond the Numbers.",dict(line='FINANCE BEYOND THE NUMBERS',endAt=80),'card-outro','fade'),
]
p={"slug":"cinema-popcorn","topic":"CinemaPopcorn","title":"टिकट रु. ४००, पपकर्न रु. ५००: किन?","fps":30,"theme":"card","palette":"navy","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.0,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/cinema-popcorn/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.7},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"scenes":S}
json.dump(p,open('projects/cinema-popcorn/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
