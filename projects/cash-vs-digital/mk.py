"""projects/cash-vs-digital/project.json: Is it time to carry cash again? (white flow style, navy palette).
No incidents, company names or loss figures (brief); payment failure is not blamed on a cyberattack."""
import json
from PIL import Image
A=lambda m: f"scenes/dp_{m}"
def I(art,on=None,**k):
    d=dict(art=A(art),x=k.pop('x',500),**k)
    if on: d['on']=on
    return d
def Tx(label,on,y,s=60,tone='deep',x=500,**k): return dict(label=label,on=on,y=y,s=s,tone=tone,x=x,**k)
def sc(i,n,data,typ='flow',tr='none'): return {"id":f"d{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
L,R=dict(x=270,w=440),dict(x=730,w=440)
def tip(i,n,no,title,card,kw,kwOn):
    return sc(i,n,dict(title=f'Tip {no}',titleOn=n.split()[0],chain=False,items=[I(card,n.split()[0],y=600,h=640),Tx(kw,kwOn,1040,58,'pos',chip=True)]))
S=[
sc(1,"के अब फेरि नगद बोकेर हिँड्ने बेला आएको हो?",
 dict(chain=False,items=[I('phone_cash',None,pre=True,y=560,h=560),Tx('CASH vs DIGITAL PAYMENT','नगद',1000,70,'deep',chip=True)])),
sc(2,"कल्पना गर्नुहोस्, तपाईंको बैंक खातामा पर्याप्त पैसा छ।",
 dict(chain=False,items=[I('idea','कल्पना',y=540,h=520),Tx('Sufficient Bank Balance ✓','पर्याप्त',1000,62,'pos',chip=True)])),
sc(3,"तर पसलमा QR बाट भुक्तानी गर्न सक्नुभएन।",
 dict(chain=False,items=[I('shop','तर',y=430,h=420),I('failed','सक्नुभएन',y=900,h=380),Tx('Payment Failed!','सक्नुभएन',1200,72,'neg')])),
sc(4,"Mobile Banking चल्दैन, Digital Wallet पनि बन्द छ।",
 dict(chain=False,items=[I('mobile_down','Mobile',y=480,h=460,**L),I('wallet_down','Digital',y=480,h=460,**R),I('network_down','बन्द',y=930,h=300),Tx('Service Unavailable','बन्द',1200,66,'neg',chip=True)])),
sc(5,"अब तपाईं के गर्नुहुन्छ?",
 dict(chain=False,items=[I('stress','अब',y=560,h=560),Tx("What's Your Backup?",'के',1000,76,'gold')])),
sc(6,"बढ्दो डिजिटल कारोबारसँगै Cyberattack, Data Theft र Payment System Disruption को जोखिम पनि बढिरहेको छ।",
 dict(title='Growing Digital Risks',titleOn='बढ्दो',chain=False,items=[I('cyber','Cyberattack',y=430,h=380),I('data_theft','Data',y=860,h=340,**L),I('disruption','Payment',y=860,h=340,**R),
   Tx('Risks grow with digital use','जोखिम',1150,52,'neg')])),
sc(7,"साइबर आक्रमण हुँदा पैसा चोरी हुने जोखिम मात्र होइन,",
 dict(chain=False,items=[I('bank_lock','साइबर',y=560,h=540),Tx('Financial Security Risk','चोरी',1000,66,'neg',chip=True)])),
sc(8,"आफ्नो पैसा सुरक्षित हुँदाहुँदै पनि प्रयोग गर्न नपाउने अवस्था आउन सक्छ।",
 dict(chain=False,items=[I('vault','आफ्नो',y=540,h=520),Tx('Money Safe ✓','सुरक्षित',960,62,'pos'),Tx('Access Unavailable!','नपाउने',1080,70,'neg',chip=True)])),
sc(9,"त्यसैले डिजिटल भुक्तानी प्रयोग गर्दा चारवटा कुरामा ध्यान दिनुहोस्।",
 dict(chain=False,items=[I('tips','त्यसैले',y=580,h=600),Tx('4 Financial Safety Tips','चारवटा',1040,66,'deep',chip=True)])),
tip(10,"पहिलो, आकस्मिक आवश्यकताका लागि केही नगद साथमा राख्नुहोस्।",1,'','tip1','Keep Some Emergency Cash','नगद'),
tip(11,"दोस्रो, एउटै Payment System मा मात्र निर्भर नहुनुहोस्।",2,'','tip2','Use Multiple Payment Options','निर्भर'),
tip(12,"तेस्रो, आफ्नो OTP, Password र PIN कसैलाई नदिनुहोस्।",3,'','tip3','Never Share OTP, Password, PIN','कसैलाई'),
tip(13,"चौथो, शंकास्पद Link र QR Code बाट सावधान रहनुहोस्।",4,'','tip4','Verify Before You Pay','सावधान'),
sc(14,"यसको अर्थ डिजिटल भुक्तानी त्याग्नुपर्छ भन्ने होइन।",
 dict(chain=False,items=[I('pay_shop','यसको',y=420,h=340,**L),I('pay_rest','डिजिटल',y=420,h=340,**R),I('supermarket','भुक्तानी',y=820,h=340),
   Tx('Digital Payment = Convenience','होइन',1110,60,'pos',chip=True)])),
sc(15,"प्रविधिको प्रयोगसँगै सम्भावित जोखिम व्यवस्थापन गर्न पनि सिक्नुपर्छ।",
 dict(chain=False,items=[I('balance','प्रविधिको',y=560,h=560),Tx('Technology + Risk Management','व्यवस्थापन',1000,58,'deep',chip=True)])),
sc(16,"Digital Payment हाम्रो सुविधा हो, तर नगद हाम्रो वैकल्पिक माध्यम बन्न सक्छ।",
 dict(chain=False,items=[I('phone_wallet','Digital',y=430,h=420),I('digital_cash','नगद',y=900,h=400)])),
sc(17,"Growth Grantha — वित्तीय ज्ञान, व्यावसायिक सफलता।",dict(line='वित्तीय ज्ञान, व्यावसायिक सफलता।',endAt=75),'card-outro','fade'),
]
for s in S:
    for it in s['data'].get('items',[]):
        if 'art' in it:
            iw,ih=Image.open(f"public/art/lib/{it['art']}.png").size
            it['h']=int(min(it['h'],(it.get('w',980))*ih/iw))
p={"slug":"cash-vs-digital","topic":"CashVsDigital","title":"के अब फेरि नगद बोकेर हिँड्ने बेला आएको हो?","fps":30,"theme":"card","palette":"navy","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.0,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/cash-vs-digital/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.6},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"scenes":S}
json.dump(p,open('projects/cash-vs-digital/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
