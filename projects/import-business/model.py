"""Import Business in Nepal - one financial model for every figure in the video.
Run: python3 projects/import-business/model.py  (asserts every on-screen number)."""
CAP = 25_00_000
FIXED = {'Employee Expenses': 3_60_000, 'Rent': 2_40_000, 'Marketing': 1_20_000, 'Administration & Depreciation': 60_000}
FIX = sum(FIXED.values())
INV, FRT, INS, DUTY_R, CLR, TRN, VAT_R, Q = 10_00_000, 1_00_000, 10_000, 0.15, 25_000, 30_000, 0.13, 1000
TAX = 0.25

def landed(inv=INV):
    cv = inv + FRT + INS
    duty = cv * DUTY_R
    lc = cv + duty + CLR + TRN
    vat = (cv + duty) * VAT_R
    return dict(cv=cv, duty=duty, lc=lc, vat=vat, cash=lc + vat, unit=lc / Q)

def year(cycles=3, price=1800, bd=0.01, il=0.01, inv=INV):
    L = landed(inv)
    rev = cycles * Q * price
    cogs = cycles * L['lc']
    gp = rev - cogs
    pbt = gp - FIX - rev * bd - cogs * il
    tax = max(0, pbt * TAX)
    pat = pbt - tax
    return dict(rev=rev, cogs=cogs, gp=gp, bd=rev * bd, il=cogs * il, pbt=pbt, tax=tax, pat=pat, roi=pat / CAP * 100, pre=pbt / CAP * 100)

L = landed(); B = year()
r = round
assert sum([15, 2, 2, 1, 5]) == 25
assert (L['cv'], L['duty'], L['lc'], r(L['vat']), r(L['cash'])) == (11_10_000, 1_66_500, 13_31_500, 1_65_945, 14_97_445)
assert L['unit'] == 1331.5 and f"{(L['unit']/1000-1)*100:.2f}" == '33.15'
gpu = 1800 - L['unit']
assert gpu == 468.5 and f"{gpu/1800*100:.2f}" == '26.03' and f"{gpu/L['unit']*100:.2f}" == '35.19'
assert 15 + 20 + 30 + 45 == 110 and f"{365/110:.2f}" == '3.32'
assert (B['rev'], B['cogs'], B['gp'], B['bd'], r(B['il']), r(B['pbt']), r(B['tax']), r(B['pat'])) == (54_00_000, 39_94_500, 14_05_500, 54_000, 39_945, 5_31_555, 1_32_889, 3_98_666)
assert f"{B['pat']/B['rev']*100:.2f}" == '7.38' and f"{B['pre']:.2f}" == '21.26' and f"{B['roi']:.2f}" == '15.95'
cm = 1800 - L['unit'] - 1800 * 0.01 - L['unit'] * 0.01
import math
be = math.ceil(FIX / cm)
assert be == 1785 and be * 1800 == 32_13_000 and f"{(3000-be)/3000*100:.1f}" == '40.5'
sens = {
 'cycles 3->2': B['pbt'] - year(cycles=2)['pbt'],
 'price -5%': B['pbt'] - year(price=1710)['pbt'],
 'bad debt 1->5%': B['pbt'] - year(bd=0.05)['pbt'],
 'invoice +5%': B['pbt'] - year(inv=10_50_000)['pbt'],
 'inv loss 1->5%': B['pbt'] - year(il=0.05)['pbt'],
}
assert [r(v) for v in sens.values()] == [4_37_185, 2_67_300, 2_16_000, 1_74_225, 1_59_780], sens
A = year(2, 1700, .03, .03); F = year(4, 1850, .005, .005)
assert r(A['pbt']) == -2_24_890 and f"{A['roi']:.2f}" == '-9.00'
assert r(F['pat']) == 9_22_778 and f"{F['roi']:.2f}" == '36.91' and r(365/4) == 91
print('landed', L); print('base', B); print('sens', sens); print('adverse', A); print('fav', F)
print('ALL FIGURES VALID')
