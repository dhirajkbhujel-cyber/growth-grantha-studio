"""projects/billing-clinic/project.json: Business Clinic EP01 (card style, navy palette). Run from repo root."""
import json
def T(t,on,s=60,tone='deep',**k): return dict(t=t,on=on,s=s,tone=tone,**k)
def C(t,on,cross=False,**k):
    d=dict(t=t,on=on,**k)
    if cross: d['cross']=True
    return d
def sc(i,typ,n,data,tr='none'): return {"id":f"b{i:02d}","type":typ,"narration":n,"transition":tr,"data":data}
M=lambda m: f"scenes/{m}"
S=[
sc(1,'card-hook',"केही समयअघि हाम्रो एउटा Client को व्यवसायमा एउटा अनौठो समस्या देखियो।",
 dict(pill='BUSINESS CLINIC · EP 01',media=M('bc_shop_owner'),big='A Real Business Case',bigCue={'on':'Client'},bigSize=84,small='एउटा अनौठो समस्या...',smallCue={'on':'अनौठो'},note='Illustrative reenactment of a business case.')),
sc(2,'card',"ग्राहकबाट पैसा आइसकेको थियो,",
 dict(media=M('bc_qr_payment'),mediaNext={'media':M('bc_phone_success'),'on':'आइसकेको'},pill='THE MISSING BILL',
      panel=dict(kind='checklist',title='ग्राहकको Payment',tone='deep',items=[C('Payment Received','आइसकेको')])),'slide'),
sc(3,'card',"तर सम्बन्धित Bill जारी गर्न छुटेको रहेछ।",
 dict(media=M('bc_printer_error'),pill='THE MISSING BILL',
      panel=dict(kind='checklist',title='ग्राहकको Payment',tone='deep',keep=True,items=[C('Payment Received','तर',pre=True),C('Invoice Missing!','छुटेको',True)]))),
sc(4,'card',"ग्राहकहरूले पनि Bill लिनुपर्छ भन्ने नसोचेर Bill लिएका रहेनछन्।",
 dict(media=M('bc_customer_leaving'),mediaNext={'media':M('bc_cash_bank_qr'),'on':'लिएका'},pill='CUSTOMER BEHAVIOUR',
      panel=dict(kind='text',lines=[T('Payment ✓','ग्राहकहरूले',76,'pos'),T('Bill माग्नुपर्छ? सोचेनन्','नसोचेर',56,'muted'),T('Bill लिएनन्','लिएका',76,'neg')],note='जानीजानी होइन: बेवास्ताले छुटेको'))),
sc(5,'card',"Business Owner लाई कुन कारोबारको Billing छुटेको हो र त्यसलाई Accounting मा कसरी मिलाउने भन्ने कुराले अप्ठ्यारो भइरहेको थियो।",
 dict(media=M('bc_owner_stressed'),mediaNext={'media':M('bc_owner_confused'),'on':'Accounting'},pill="THE OWNER'S PROBLEM",
      panel=dict(kind='checklist',title='अप्ठ्यारो',tone='neg',items=[C('कुन कारोबार? Unmatched Transactions','कुन',True),C('Missing Invoices','Billing',True),C('Accounting मा कसरी मिलाउने?','मिलाउने',True)])),'slide'),
sc(6,'card',"हाम्रो Team ले Bank Statement, Sales Record र Billing Record एकआपसमा Reconcile गर्‍यो।",
 dict(media=M('bc_team_meeting'),mediaNext={'media':M('bc_three_records'),'on':'Bank'},pill='FINANCIAL RECONCILIATION',
      panel=dict(kind='icons',title='तीन Record, एकै ठाउँमा',cols=3,artH=150,items=[{'art':M('bc_doc_bank'),'t':'Bank Statement','on':'Bank'},{'art':M('bc_doc_sales'),'t':'Sales Record','on':'Sales'},{'art':M('bc_doc_bill'),'t':'Billing Record','on':'Billing'}])),'slide'),
sc(7,'card',"सम्बन्धित कारोबारहरू पहिचान गरेर छुटेको Billing र Accounting मिलायो।",
 dict(media=M('bc_bill_magnify'),mediaNext={'media':M('bc_records_matched'),'on':'मिलायो'},pill='THE CORRECTIVE ACTION',
      panel=dict(kind='steps',title='छुटेको कारोबार',items=[{'t':'Identified','on':'पहिचान','s':60},{'t':'Reconciled','on':'Billing','s':60},{'t':'Corrected','on':'मिलायो','s':60}]))),
sc(8,'card',"तर समस्या समाधान गरेर मात्र पुग्दैन।",
 dict(media=M('bc_stack_verified'),mediaNext={'media':M('bc_bill_warning'),'on':'पुग्दैन'},pill='THE TURNING POINT',
      panel=dict(kind='text',lines=[T('एक पटक Reconcile ✓','तर',64,'pos'),T('भोलि नयाँ Unmatched?','पुग्दैन',64,'neg')])),'slide'),
sc(9,'card',"भोलि फेरि यही समस्या नदोहोरियोस् भनेर हाम्रो Team ले Payment Received, Sales र Billing Records बीच नियमित Reconciliation गर्ने System पनि Setup गर्‍यो।",
 dict(media=M('bc_flow_payments'),mediaNext={'media':M('bc_dashboard_exceptions'),'on':'System'},pill='FINANCIAL CONTROL SYSTEM',
      panel=dict(kind='steps',title='नियमित Reconciliation',items=[{'t':'Payment Received','on':'Payment','s':50},{'t':'Sales Record','on':'Sales','s':50},{'t':'Billing Record','on':'Billing','s':50},{'t':'Exception → Review → Resolve','on':'System','s':50}]))),
sc(10,'card',"अहिले उक्त System सञ्चालनमा छ।",
 dict(media=M('bc_mess_to_files'),pill='FROM PROBLEM TO SYSTEM',
      panel=dict(kind='formula',dir='col',tokens=[{'t':'PROBLEM','on':'अहिले','tone':'neg'},{'t':'↓','on':'System'},{'t':'SYSTEM','on':'System','tone':'pos'}],result={'t':'सञ्चालनमा छ','on':'सञ्चालनमा','tone':'deep','s':64}))),
sc(11,'card',"हुन सक्छ, तपाईंको व्यवसायमा पनि यस्तै समस्या भइरहेको छ र तपाईंलाई त्यसको जानकारी नै छैन।",
 dict(media=M('bc_qr_payment'),mediaNext={'media':M('bc_owner_tax_doubt'),'on':'जानकारी'},pill='YOUR BUSINESS?',
      panel=dict(kind='text',lines=[T('Shop • Restaurant','तपाईंको',58,'muted'),T('Clothing • Service','व्यवसायमा',58,'muted'),T('तपाईंलाई थाहा छ?','जानकारी',76,'gold')])),'slide'),
sc(12,'card',"हेर्दा सामान्य Accounting Mistake जस्तो लागे पनि यसले भविष्यमा Tax Compliance सम्बन्धी समस्या निम्त्याउन सक्छ।",
 dict(media=M('bc_bill_warning'),pill='TAX COMPLIANCE RISK',
      panel=dict(kind='formula',dir='col',tokens=[{'t':'Missing Invoice','on':'हेर्दा','tone':'neg'},{'t':'↓','on':'भविष्यमा'},{'t':'Tax Compliance Risk','on':'Tax','tone':'neg'}]))),
sc(13,'card',"लागू हुने कर कानुनअनुसार अनावश्यक Fine र Penalty समेत व्यहोर्नुपर्ने अवस्था आउन सक्छ।",
 dict(media=M('bc_owner_tax_doubt'),pill='TAX COMPLIANCE RISK',
      panel=dict(kind='text',lines=[T('Potential','लागू',56,'muted'),T('Fine & Penalty','Fine',88,'neg')],note='लागू हुने कर कानुनअनुसार; रकम परिस्थितिमा निर्भर'))),
sc(14,'card',"त्यसैले ग्राहकले Bill मागे पनि नमागे पनि बिल जारी गर्नुपर्ने प्रत्येक कारोबारको Billing सुनिश्चित गर्नुस्।",
 dict(media=M('bc_owner_issuing_bill'),pill='PRACTICAL GUIDANCE',
      panel=dict(kind='formula',tokens=[{'t':'Payment','on':'त्यसैले'},{'t':'+','on':'नमागे'},{'t':'Invoice','on':'नमागे','tone':'gold'}],result={'t':'हरेक कारोबारमा Billing','on':'सुनिश्चित','tone':'pos','s':62})),'slide'),
sc(15,'card',"Cash, Bank वा QR मार्फत प्राप्त भएको रकम र Sales तथा Billing Records बीच नियमित Reconciliation गर्नुस्।",
 dict(media=M('bc_cash_bank_qr'),mediaNext={'media':M('bc_records_matched'),'on':'Reconciliation'},pill='REGULAR RECONCILIATION',
      panel=dict(kind='checklist',title='नियमित मिलान',tone='deep',items=[C('Cash • Bank • QR रकम','Cash'),C('Sales Records','Sales'),C('Billing Records','Billing')],button={'t':'Mismatch? → Review','on':'Reconciliation','tone':'gold'}))),
sc(16,'card',"याद राख्नुस्— व्यवसायमा पैसा आउनु एउटा कुरा हो।",
 dict(media=M('bc_phone_success'),pill='REMEMBER',
      panel=dict(kind='text',lines=[T('Money Received','याद',80,'deep'),T('= एउटा कुरा','कुरा',60,'muted')])),'slide'),
sc(17,'card',"त्यो पैसा सही कारोबारसँग जोडिनु र व्यवस्थित रूपमा Accounting हुनु अर्को कुरा हो।",
 dict(media=M('bc_records_matched'),pill='REMEMBER',
      panel=dict(kind='checklist',title='Money Received +',tone='pos',items=[C('Verified Transaction','त्यो'),C('Invoice','जोडिनु'),C('Accounting Record','Accounting')],button={'t':'= अर्को कुरा','on':'अर्को','tone':'deep'}))),
sc(18,'card',"Accounting भनेको हिसाब राख्नु मात्र होइन, व्यवसायमाथि नियन्त्रण कायम गर्नु र वित्तीय जोखिम व्यवस्थापन गर्नु पनि हो।",
 dict(media=M('bc_book_shield_growth'),mediaNext={'media':M('bc_owner_confident'),'on':'वित्तीय'},pill='THE CFO PERSPECTIVE',
      panel=dict(kind='steps',title='Accounting is Financial Control.',items=[{'t':'Accounting','on':'हिसाब','s':58},{'t':'Financial Control','on':'नियन्त्रण','s':58},{'t':'Risk Management','on':'जोखिम','s':58}])),'slide'),
sc(19,'card',"Growth Grantha — Real Business. Real Problems. Practical Solutions.",
 dict(media=M('bc_team_happy'),pill='BUSINESS CLINIC',
      panel=dict(kind='text',lines=[T('Real Business.','Real',72,'deep'),T('Real Problems.','Problems',72,'neg'),T('Practical Solutions.','Practical',72,'pos')]))),
sc(20,'card-outro',"Finance Beyond the Numbers.",dict(line='FINANCE BEYOND THE NUMBERS',endAt=75),'fade'),
]
p={"slug":"billing-clinic","topic":"BillingClinic","title":"पैसा आइसकेको थियो, तर Bill जारी गर्न छुटेको रहेछ!","fps":30,"theme":"card","palette":"navy","captions":"bottom",
 "timing":{"leadSec":0.3,"endHoldSec":4.0,"transitionFrames":12,"cutBeforeWordSec":0.25},
 "music":{"file":"projects/billing-clinic/score.mp3","volume":1.0,"duckedVolume":1.0},
 "sfx":{"level":1,"transition":0.7},"brand":{"logo":"brand/logo.png","handle":"@growthgrantha"},"cardShape":"wide","scenes":S}
CONTAIN={'bc_book_shield_growth','bc_cash_bank_qr','bc_flow_payments','bc_records_matched','bc_dashboard_exceptions','bc_stack_verified','bc_bill_magnify','bc_bill_warning'}
for x in S:
    d=x['data']
    if d.get('media','').split('/')[-1] in CONTAIN and x['type']=='card': d['fit']='contain'
    if 'mediaNext' in d and d['mediaNext']['media'].split('/')[-1] in CONTAIN: d['mediaNext']['fit']='contain'
    elif 'mediaNext' in d: d['mediaNext']['fit']='cover'
json.dump(p,open('projects/billing-clinic/project.json','w'),ensure_ascii=False,indent=1);print(len(S))
