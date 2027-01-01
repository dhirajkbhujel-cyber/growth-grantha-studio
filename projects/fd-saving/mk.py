"""projects/fd-saving/project.json: Fixed Deposit: saving or investment? (white flow style, green/gold).
Checked: 1,00,000 x 5% = 5,000; total 1,05,000 before tax. 5% FD vs 7% inflation are illustrative assumptions."""
import json
from PIL import Image
A=lambda m: f"scenes/fs_{m}"
def I(art,on=None,**k):
    d=dict(art=A(art),x=k.pop('x',500),**k)
    if on: d['on']=on
    return d
def Tx(label,on,y,s=60,tone='deep',x=500,**k): return dict(label=label,on=on,y=y,s=s,tone=tone,x=x,**k)
def sc(i,n,data,typ='flow',tr='none'): return {"id":f"f{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
L,R=dict(x=270,w=440),dict(x=730,w=440)
ILL='Illustrative example (assumed rates)'
S=[
sc(1,"तपाईंले बैंकमा Fixed Deposit गर्नुभएको छ?",
 dict(chain=False,items=[I('bank',None,pre=True,y=560,h=560),Tx('FIXED DEPOSIT (FD)','Fixed',1000,80,'deep',chip=True)])),
sc(2,"तर कहिल्यै सोच्नुभएको छ, Fixed Deposit बचत हो कि लगानी?",
 dict(chain=False,items=[I('question','तर',y=430,h=420),I('piggy_invest','बचत',y=900,h=400),Tx('FD = Saving or Investment?','लगानी',1230,64,'gold')])),
sc(3,"यो बुझ्न पहिले Saving र Investment बीचको फरक बुझ्नुपर्छ।",
 dict(chain=False,items=[I('vs','यो',y=420,h=380),I('jars','Saving',y=900,h=460)])),
sc(4,"Saving भनेको आफ्नो आम्दानीबाट केही रकम भविष्यका लागि छुट्याउनु हो।",
 dict(items=[I('salary','Saving',y=450,h=440),I('safe','भविष्यका',y=900,h=360),Tx('Saving = Setting Money Aside','छुट्याउनु',1230,60,'deep',chip=True,**{'from':-1})])),
sc(5,"Investment भनेको आफ्नो पैसालाई प्रतिफल कमाउने उद्देश्यले परिचालन गर्नु हो।",
 dict(chain=False,items=[I('plant_coins','Investment',y=580,h=600),Tx('Investment =\nMoney Working for You','प्रतिफल',1090,62,'pos')])),
sc(6,"मानौं, तपाईंले आफ्नो आम्दानीबाट एक लाख रुपैयाँ बचत गर्नुभयो।",
 dict(chain=False,items=[I('bag','मानौं',y=560,h=560),Tx('Total Savings','एक',990,56,'deep'),Tx('NPR 1,00,000','लाख',1100,96,'gold')])),
sc(7,"त्यो पैसा घरमै राख्नुभयो भने त्यो बचत हो।",
 dict(chain=False,items=[I('safe','त्यो',y=560,h=540),Tx('Cash at Home','घरमै',980,60,'deep',chip=True),Tx('NPR 1,00,000 → NPR 1,00,000','बचत',1110,60,'gold')])),
sc(8,"तर त्यही एक लाख रुपैयाँ बैंकमा वार्षिक पाँच प्रतिशत ब्याजदरमा Fixed Deposit गर्नुभयो भने,",
 dict(title='FIXED DEPOSIT @ 5%',titleOn='तर',chain=False,note=ILL,items=[I('bank_desk','तर',y=470,h=440),I('details','पाँच',y=940,h=380)])),
sc(9,"एक वर्षमा कर कटाउनुअघि पाँच हजार रुपैयाँ ब्याज कमाउनुहुन्छ।",
 dict(title='After 1 Year',chain=False,note=ILL,items=[I('calc','एक',y=420,h=380),Tx('Principal: NPR 1,00,000','एक',720,56,'deep'),
   Tx('Interest: + NPR 5,000','पाँच',830,60,'pos'),Tx('Total: NPR 1,05,000','ब्याज',960,76,'gold',chip=True),Tx('Before Tax','कटाउनुअघि',1080,46,'neg')])),
sc(10,"यसरी तपाईंको पैसाले पनि पैसा कमाउन थाल्छ।",
 dict(chain=False,items=[I('ok_cash','यसरी',y=560,h=520),Tx('Let Your Money\nWork for You!','कमाउन',1040,72,'pos')])),
sc(11,"त्यसैले Fixed Deposit लाई Low-Risk, Fixed-Income Investment मानिन्छ।",
 dict(chain=False,items=[I('fd_card','त्यसैले',y=560,h=560),Tx('Low-Risk • Fixed-Income','Investment',1010,58,'pos',chip=True)])),
sc(12,"तर Fixed Deposit पनि पूर्ण रूपमा जोखिमरहित भने हुँदैन।",
 dict(chain=False,items=[I('zero_risk','तर',y=580,h=600),Tx('Low Risk ≠ Zero Risk','जोखिमरहित',1050,80,'neg')])),
sc(13,"मुद्रास्फीति ब्याजदरभन्दा बढी भएमा तपाईंको पैसाको वास्तविक क्रयशक्ति घट्न सक्छ।",
 dict(chain=False,note='Illustrative: 5% FD and 7% inflation are assumed rates.',
   items=[I('inflation','मुद्रास्फीति',y=540,h=520),Tx('Inflation 7% > FD Interest 5%','बढी',960,58,'neg'),Tx('Purchasing Power ↓','क्रयशक्ति',1080,72,'neg',chip=True)])),
sc(14,"याद राख्नुहोस्, बचतले पूँजी निर्माण गर्छ भने लगानीले त्यो पूँजी बढाउने अवसर दिन्छ।",
 dict(items=[I('saving_builds','याद',y=400,h=420),I('invest_grows','लगानीले',y=860,h=420),Tx('SAVING BUILDS CAPITAL.\nINVESTMENT HELPS IT GROW.','अवसर',1250,56,'deep',**{'from':-1})])),
sc(15,"Learn More, Earn Better, Grow Together.",
 dict(chain=False,items=[I('learn','Learn',y=390,h=380),I('earn','Earn',y=790,h=380),I('grow','Grow',y=1190,h=380)])),
sc(16,"Growth Grantha.",dict(line='Finance | Business | Investment | Growth',endAt=75),'card-outro','fade'),
]
for s in S:
    for it in s['data'].get('items',[]):
        if 'art' in it:
            iw,ih=Image.open(f"public/art/lib/{it['art']}.png").size
            it['h']=int(min(it['h'],980*ih/iw))
p={"slug":"fd-saving","topic":"FDSavingOrInvestment","title":"Fixed Deposit बचत हो कि लगानी?","fps":30,"theme":"card","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.0,"transitionFrames":10,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/fd-saving/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.6},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"scenes":S}
json.dump(p,open('projects/fd-saving/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
