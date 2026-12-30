"""projects/emotional-finance/project.json: Emotional Financial Decisions (white flow style, creator-style: voice-forward,
big keywords, light SFX, almost no music). Emotion = red (neg), logic = navy (deep)."""
import json
A=lambda m: f"scenes/ef_{m}"
def I(art,on=None,**k):
    d=dict(art=A(art),**k)
    if on: d['on']=on
    return d
def Tx(label,on,y,s=64,tone='deep',x=500,**k): return dict(label=label,on=on,y=y,s=s,tone=tone,x=x,**k)
def sc(i,n,data,typ='flow',tr='none'): return {"id":f"e{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
def emo(i,n,art,on0,tag,tagOn,kw,kwOn):
    return sc(i,n,dict(chain=False,items=[Tx(tag,tagOn,250,72,'neg',chip=True),I(art,on0,y=700,h=620),Tx(kw,kwOn,1150,54,'deep')]))
S=[
sc(1,"तपाईंको पैसा तपाईंले चलाइरहनुभएको छ, कि तपाईंको भावनाले?",
 dict(chain=False,items=[I('puppet',None,pre=True,y=620,h=640),Tx('WHO CONTROLS\nYOUR MONEY?','कि',1150,78,'neg')])),
sc(2,"धेरै पैसा कमाएर पनि आर्थिक रूपमा अगाडि बढ्न नसक्नुको एउटा प्रमुख कारण हो — Emotional Financial Decision.",
 dict(items=[I('earn_wealth','धेरै',y=430,h=400),I('wallet_fly','नसक्नुको',y=900,h=400),Tx('Emotional Financial\nDecisions','Emotional',1300,66,'neg',from_=-1)])),
emo(3,"जब लोभ हावी हुन्छ, अरूले शेयरबाट कमाएको देखेर हामी अध्ययन नै नगरी लगानी गर्छौं।",'greed_buy','जब','GREED — लोभ','लोभ','अध्ययन नगरी लगानी','अध्ययन'),
emo(4,"जब डर हावी हुन्छ, बजार घट्नेबित्तिकै आत्तिएर घाटामै शेयर बेच्छौं।",'fear_sell','जब','FEAR — डर','डर','घाटामै बिक्री','घाटामै'),
emo(5,"जब अहंकार हावी हुन्छ, आफ्नो आवश्यकताभन्दा अरूको जीवनशैली हेरेर महँगा सामान किन्छौं।",'ego_car','जब','EGO — अहंकार','अहंकार','अरूको जीवनशैली हेरेर खर्च','जीवनशैली'),
emo(6,"जब खुसी हावी हुन्छ, बजेट बिर्सेर खर्च गर्छौं।",'happy_spend','जब','EXCITEMENT — उत्साह','खुसी','बजेट बिर्सेर खर्च','बजेट'),
sc(7,"अनि जब दुःखी हुन्छौं, मनलाई खुसी बनाउन अनावश्यक किनमेल गर्छौं।",
 dict(items=[Tx('EMOTIONAL SPENDING','दुःखी',250,68,'neg',chip=True,from_=-1),I('sad_shop','अनि',y=560,h=420,from_=-1),I('worried_exp','अनावश्यक',y=1060,h=420)])),
sc(8,"यसरी कहिले लोभले, कहिले डरले, त कहिले सामाजिक दबाबले हाम्रो आर्थिक निर्णय गरिरहेको हुन्छ।",
 dict(chain=False,items=[I('logic_emotion','यसरी',y=640,h=620),Tx('लोभ • डर • सामाजिक दबाब','सामाजिक',1080,56,'neg'),Tx('EMOTION vs LOGIC','निर्णय',1200,66,'deep')])),
sc(9,"त्यसैले कुनै पनि ठूलो आर्थिक निर्णय लिनुअघि आफैँलाई तीनवटा प्रश्न सोध्नुहोस्।",
 dict(chain=False,items=[I('brain_q','त्यसैले',y=640,h=560),Tx('THINK BEFORE\nYOU SPEND','तीनवटा',1150,74,'deep')])),
sc(10,"के यो मेरो वास्तविक आवश्यकता हो?",dict(chain=False,items=[I('q1','के',y=640,h=620),Tx('NEED OR WANT?','वास्तविक',1150,76,'deep')])),
sc(11,"के मेरो आर्थिक क्षमताले यसलाई धान्न सक्छ?",dict(chain=False,items=[I('q2','के',y=640,h=620),Tx('CAN I AFFORD IT?','क्षमताले',1150,76,'deep')])),
sc(12,"के भोलि पनि मलाई यो निर्णय सही लाग्नेछ?",dict(chain=False,items=[I('q3','के',y=640,h=620),Tx('WILL I REGRET IT?','भोलि',1150,76,'deep')])),
sc(13,"याद राख्नुहोस्, भावना क्षणिक हुन्छ, तर भावनामा बगेर लिएको आर्थिक निर्णयको असर वर्षौंसम्म रहन सक्छ।",
 dict(chain=False,items=[I('emotion_years','याद',y=620,h=540),Tx('TEMPORARY EMOTION.','क्षणिक',1060,62,'neg'),Tx('LONG-TERM CONSEQUENCES.','वर्षौंसम्म',1160,62,'deep')])),
sc(14,"पैसाको निर्णय भावनाले होइन, विवेकले गर्नुहोस्।",
 dict(items=[I('free','पैसाको',y=470,h=440),I('slogan','विवेकले',y=880,h=300,from_=-1),Tx('CONTROL YOUR EMOTIONS.\nCONTROL YOUR MONEY.','गर्नुहोस्',1250,54,'deep',from_=-1)])),
sc(15,"अनि भन्नुहोस्, तपाईंको आर्थिक निर्णयमा सबैभन्दा बढी हावी हुने भावना कुन हो?",
 dict(chain=False,items=[I('comment_poll','अनि',y=640,h=340),Tx('लोभ | डर | अहंकार | खुसी','भावना',960,60,'neg'),Tx('Comment Below','कुन',1100,72,'deep',chip=True)])),
sc(16,"Growth Grantha",dict(line='वित्तीय ज्ञान, व्यावसायिक सफलता।',endAt=75,subtitles=False),'card-outro','fade'),
]
from PIL import Image
for s in S:
    for it in s['data'].get('items',[]):
        if 'from_' in it: it['from']=it.pop('from_')
        if 'art' in it:  # keep wide art inside the 1080 frame (max 980 px wide)
            iw,ih=Image.open(f"public/art/lib/{it['art']}.png").size
            it['h']=int(min(it['h'],980*ih/iw))
        elif 's' in it and not it.get('chip'): it['s']=int(it['s']*1.12)
p={"slug":"emotional-finance","topic":"EmotionalFinance","title":"Emotional Financial Decisions","fps":30,"theme":"card","palette":"navy","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.5,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/emotional-finance/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.6},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"scenes":S}
json.dump(p,open('projects/emotional-finance/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
