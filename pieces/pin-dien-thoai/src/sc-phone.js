SCENES.hook = function () { paperSheet('hook', { ruled: false }); phone(PH_X, PH_Y, { xray: seg(TT, 2.5, 3.8), batt: 0.7 }); inkTag('pin = bình chứa điện?'); };
SCENES.payoff = function () { paperSheet('payoff', { ruled: false }); phone(PH_X, PH_Y, { xray: 1, screen: 1, batt: 0.7 }); };
SCENES.end = function () { paperSheet('end', { ruled: false }); phone(PH_X, PH_Y, { xray: 1 - seg(TT, ET('end') + 0.5, ET('end') + 1.5), screen: 1, batt: 0.9 }); };
