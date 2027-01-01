"""projects/income-2027/project.json: Top 5 income sources 2027 (white flow style, Growth Grantha green/gold palette).
No income figures or promises (brief). Investment scene carries the risk disclaimer."""
import json
from PIL import Image
A=lambda m: f"scenes/is_{m}"
def I(art,on=None,**k):
    d=dict(art=A(art),**k)
    if on: d['on']=on
    return d
def Tx(label,on,y,s=60,tone='deep',x=500,**k): return dict(label=label,on=on,y=y,s=s,tone=tone,x=x,**k)
def sc(i,n,data,typ='flow',tr='none'): return {"id":f"i{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
def num(i,n,title,panel,chips,note=None):
    its=[I(panel,'Number',x=500,y=600,h=640)]+[Tx(t,o,1020+k*135,48,tone,chip=True) for k,(t,o,tone) in enumerate(chips)]
    if note: its.append(Tx(note,'तर',1330,34,'deep'))
    d=dict(title=title,titleOn='Number',chain=False,items=its)
    return sc(i,n,d)
S=[
sc(1,"2027 मा पैसा कमाउन चाहनुहुन्छ? यी पाँचवटा Income Sources बारे आजै बुझ्नुहोस्।",
 dict(chain=False,items=[I('hook',None,pre=True,x=500,y=560,h=640),Tx('TOP 5 INCOME SOURCES · 2027','पाँचवटा',1060,52,'gold',chip=True)])),
num(2,"Number 1 – AI & Automation AI Tools प्रयोग गरेर व्यवसायका कामहरू Automate गर्ने र विभिन्न Digital Services प्रदान गरेर पैसा कमाउन सकिन्छ।",
 '01 | AI & Automation','ai_panel',[('AI Tools → Automate','Automate','deep'),('Digital Services','Digital','pos')]),
num(3,"Number 2 – Content Creation Facebook, YouTube, TikTok, Online Courses र Digital Products पनि आम्दानीका स्रोत बन्न सक्छन्।",
 '02 | Content Creation','content_panel',[('Facebook • YouTube • TikTok','Facebook','deep'),('Online Courses • Digital Products','Online','pos')]),
num(4,"Number 3 – Freelancing & Remote Jobs Accounting, Video Editing, Graphic Design, Coding वा Digital Marketing जस्ता सीपबाट नेपालमै बसेर विदेशी मुद्रा कमाउन सकिन्छ।",
 '03 | Freelancing & Remote Jobs','freelance_panel',[('Accounting • Design • Coding','Accounting','deep'),('नेपालमै बसेर विदेशी मुद्रा','नेपालमै','pos')]),
num(5,"Number 4 – Online Business E-commerce, Reselling तथा आफ्नै Product वा Service अनलाइनमार्फत बिक्री गरेर आम्दानी गर्न सकिन्छ।",
 '04 | Online Business','online_panel',[('E-commerce • Reselling','E-commerce','deep'),('आफ्नै Product / Service','आफ्नै','pos')]),
num(6,"Number 5 – Investment Share Market, Mutual Fund, Fixed Deposit तथा अन्य सम्पत्तिमा लगानी गरेर पनि आम्दानी गर्न सकिन्छ। तर लगानीको जोखिम बुझ्न जरुरी छ।",
 '05 | Investment & Asset Income','invest_panel',[('Share • Mutual Fund • FD • Property','Share','deep'),('जोखिम बुझ्न जरुरी','जोखिम','neg')],
 note='Income opportunities involve varying levels of skill,\neffort and risk. Investment returns are not guaranteed.'),
sc(7,"तर याद राख्नुहोस्, पैसा कमाउने अवसरहरू जति नै धेरै भए पनि, ती अवसरलाई आम्दानीमा बदल्न तपाईंले आफूलाई Skilled बनाउनै पर्छ।",
 dict(items=[I('think','तर',x=500,y=420,h=380),I('skill_books','आम्दानीमा',x=500,y=880,h=380),Tx('अवसर → Skill → आम्दानी','Skilled',1240,62,'gold',**{'from':-1})])),
sc(8,"त्यसैले 2027 मा पैसा कमाउने लक्ष्य मात्र नराख्नुहोस्, पैसा कमाउन सक्ने क्षमता विकास गर्ने लक्ष्य पनि राख्नुहोस्।",
 dict(items=[I('learn_q','त्यसैले',x=500,y=330,h=320),I('growth_man','विकास',x=500,y=760,h=380),I('slogan','पनि',x=500,y=1200,h=380,**{'from':-1})])),
sc(9,"Learn More, Earn Better, Grow Together.",
 dict(chain=False,items=[I('build','Learn',x=500,y=380,h=260),I('create','Earn',x=500,y=680,h=260),I('earn','Grow',x=500,y=980,h=260)])),
sc(10,"Growth Grantha.",dict(line='Finance | Business | Investment | Growth',endAt=75),'card-outro','fade'),
]
for s in S:
    for it in s['data'].get('items',[]):
        if 'art' in it:
            iw,ih=Image.open(f"public/art/lib/{it['art']}.png").size
            it['h']=int(min(it['h'],980*ih/iw))
p={"slug":"income-2027","topic":"IncomeSources2027","title":"2027 मा पैसा कमाउने Top 5 Income Sources","fps":30,"theme":"card","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.0,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/income-2027/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.6},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"scenes":S}
json.dump(p,open('projects/income-2027/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
