"""projects/one-crore/project.json: "If you had Rs. 1 crore, where would you invest?" (white flow style).
No return figures are shown or promised (brief); amount only: Rs. 1,00,00,000 = 1 crore."""
import json
A=lambda m: f"scenes/oc_{m}"
def I(art=None,on=None,**k):
    d=dict(k)
    if art: d['art']=A(art)
    if on: d['on']=on
    return d
def Tx(label,on,y,s=48,tone='deep',x=500,**k): return dict(label=label,on=on,y=y,s=s,tone=tone,x=x,**k)
def sc(i,n,data,typ='flow',tr='none'): return {"id":f"k{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
L,R=dict(x=270,w=440),dict(x=730,w=440)
def pros(card,title,on0,a,b,risk):  # option card + 3 cue chips (2 pros, 1 risk)
    return dict(title=title,chain=False,items=[I(card,on0,y=560,h=560),
        Tx('✓  '+a[0],a[1],1000,46,'pos',chip=True),Tx('✓  '+b[0],b[1],1110,46,'pos',chip=True),Tx('!  '+risk[0],risk[1],1220,46,'neg',chip=True)])
S=[
sc(1,"कल्पना गर्नुहोस्, आज तपाईंसँग एक करोड रुपैयाँ छ।",
 dict(items=[I('fist',None,pre=True,y=480,h=440),I('crore','एक',y=1040,h=330),]) ),
sc(2,"तपाईं कहाँ लगानी गर्नुहुन्छ?",
 dict(items=[I('think_options','तपाईं',y=600,h=540),Tx('Where Would You Invest?','कहाँ',1130,62,'gold')])),
sc(3,"पहिलो विकल्प, घरजग्गा।",
 dict(title='Option 1',titleOn='पहिलो',items=[I('realestate','पहिलो',y=620,h=480),Tx('घरजग्गा (Real Estate)','घरजग्गा',1110,62,'deep')])),
sc(4,"सम्पत्तिको मूल्य बढ्न सक्छ, भाडाबाट आम्दानी पनि हुन सक्छ। तर आवश्यक परेको बेला तुरुन्तै बेच्न कठिन हुन सक्छ।",
 pros('re_card','Option 1 · घरजग्गा','सम्पत्तिको',('Capital Appreciation','बढ्न'),('Rental Income','भाडाबाट'),('Low Liquidity','बेच्न'))),
sc(5,"दोस्रो विकल्प, शेयर बजार।",
 dict(title='Option 2',titleOn='दोस्रो',items=[I('nepse','दोस्रो',y=620,h=480),Tx('शेयर बजार (Share Market)','शेयर',1110,60,'deep')])),
sc(6,"Dividend र Capital Gain बाट प्रतिफल प्राप्त गर्न सकिन्छ। तर बजार घट्दा आफ्नो पूँजी पनि गुम्न सक्छ।",
 pros('share_card','Option 2 · शेयर बजार','Dividend',('Dividend','Dividend'),('Capital Gain','Capital'),('Market Risk','घट्दा'))),
sc(7,"तेस्रो विकल्प, व्यवसाय।",
 dict(title='Option 3',titleOn='तेस्रो',items=[I('business','तेस्रो',y=620,h=480),Tx('व्यवसाय (Business)','व्यवसाय',1110,62,'deep')])),
sc(8,"उच्च प्रतिफल र व्यवसाय विस्तारको सम्भावना हुन्छ। तर समय, सीप, व्यवस्थापन र व्यावसायिक जोखिम पनि उत्तिकै हुन्छ।",
 pros('biz_card','Option 3 · व्यवसाय','उच्च',('Growth Potential','उच्च'),('Business Expansion','विस्तारको'),('Time • Skill • Business Risk','समय'))),
sc(9,"चौथो विकल्प, Fixed Deposit।",
 dict(title='Option 4',titleOn='चौथो',items=[I('bank_fd','चौथो',y=620,h=480),Tx('Fixed Deposit (FD)','Fixed',1110,62,'deep')])),
sc(10,"तुलनात्मक रूपमा स्थिर ब्याज आम्दानी हुन्छ। तर मुद्रास्फीतिका कारण वास्तविक प्रतिफल कम हुन सक्छ।",
 pros('fd_card','Option 4 · Fixed Deposit','तुलनात्मक',('Lower Relative Risk','तुलनात्मक'),('Predictable Interest','स्थिर'),('Inflation Risk','मुद्रास्फीतिका'))),
sc(11,"अब प्रश्न उठ्छ, यीमध्ये सबैभन्दा राम्रो लगानी कुन हो?",
 dict(chain=False,items=[I('realestate','अब',y=420,h=230,**L),I('nepse','अब',d=5,y=420,h=230,**R),I('business','प्रश्न',y=730,h=230,**L),I('bank_fd','प्रश्न',d=5,y=730,h=230,**R),
   Tx('Which Investment Is Best?','राम्रो',1060,64,'gold')])),
sc(12,"यसको उत्तर तपाईंको वित्तीय लक्ष्य, जोखिम बहन गर्ने क्षमता, नगद आवश्यकता र लगानी अवधिमा निर्भर गर्छ।",
 dict(title='It Depends On',titleOn='यसको',chain=False,items=[I('factors','यसको',y=640,h=600,x=250,w=440),
   Tx('Financial Goal','लक्ष्य',430,40,chip=True,x=790,w=320),Tx('Risk Appetite','जोखिम',580,40,chip=True,x=790,w=320,tone='neg'),
   Tx('Liquidity','नगद',730,40,chip=True,x=790,w=320,tone='gold'),Tx('Investment Horizon','अवधिमा',880,40,chip=True,x=790,w=320,tone='pos'),
   Tx('उत्तर: तपाईंमा निर्भर','निर्भर',1110,62,'gold')])),
sc(13,"लगानीमा प्रतिफल मात्र होइन, जोखिम र पूँजीको सुरक्षा पनि महत्त्वपूर्ण हुन्छ।",
 dict(items=[I('balance','लगानीमा',y=600,h=520),Tx('Return + Risk + Capital Safety','सुरक्षा',1110,54,'gold')])),
sc(14,"त्यसो भए, तपाईंसँग एक करोड रुपैयाँ भए कहाँ लगानी गर्नुहुन्थ्यो?",
 dict(note='शैक्षिक जानकारी मात्र; लगानी सल्लाह होइन।',items=[I('poll','त्यसो',y=620,h=600),Tx('Comment मा लेख्नुहोस्','कहाँ',1150,58,'gold')])),
sc(15,"Growth Grantha — वित्तीय ज्ञान, व्यावसायिक सफलता।",dict(line='वित्तीय ज्ञान, व्यावसायिक सफलता।',endAt=75),'card-outro','fade'),
]
p={"slug":"one-crore","topic":"OneCrore","title":"१ करोड भए कहाँ लगानी गर्ने?","fps":30,"theme":"card","palette":"navy","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.0,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/one-crore/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.7},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"scenes":S}
json.dump(p,open('projects/one-crore/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
