import * as THREE from 'three';

const O$1 = [415, 1120], K$1 = 0.4;
const m = ([x, y, ...r]) => [(x - O$1[0]) * K$1, (y - O$1[1]) * K$1, ...r];
const AV = { cl: 'av', h: 5, t: 2.4 }, RUE = { cl: 'rue', h: 3.6, t: 2 }, RES = { cl: 'res', h: 3.2, t: 1.8 }, ACC = { cl: 'acc', h: 3.5, t: 0 }, BR = { cl: 'bret', h: 2.8, t: 0, sens: 1 };
const plan = {
  origine: O$1, echelle: K$1,
  routes: [
    { id: 'principale', nom: 'Rue principale', cl: 'rue', h: 4, t: 2.4, p: [[252, 1120], [830, 1120]] },
    { id: 'n10', nom: 'Route nationale N10', cl: 'n10', h: 8.8, t: 0, c: 1, p: [[-460, 668], [-200, 667], [35, 671], [200, 680], [330, 695], [500, 714], [650, 741], [797, 777], [900, 815], [1050, 881], [1200, 951], [1310, 1000], [1420, 1047], [1520, 1082], [1640, 1115], [1860, 1160], [2120, 1200]] },
    { id: 'nord-ext', nom: 'Avenue du Nord', ...AV, t: 0, p: [[830, -170], [830, 90]] },
    { id: 'nord', nom: 'Avenue du Nord', ...AV, c: 1, p: [[830, 90], [830, 246], [830, 400], [830, 588], [826, 650], [812, 722], [797, 777], [770, 832], [722, 920]] },
    { id: 'ouest', nom: 'Avenue de l’Ouest', ...AV, c: 1, pont: 'n10', p: [[830, 246], [700, 246], [560, 246], [480, 248], [420, 274], [383, 322], [373, 380], [373, 460], [362, 520], [342, 590], [311, 692], [281, 790], [260, 880], [253, 980], [252, 1120], [260, 1230], [292, 1330], [345, 1435], [372, 1482], [425, 1552], [500, 1632], [572, 1692], [650, 1738], [730, 1757], [830, 1760]] },
    { id: 'est', nom: 'Avenue de l’Est', ...AV, c: 1, pont: 'n10', p: [[830, 246], [1000, 246], [1180, 246], [1300, 247], [1362, 270], [1398, 322], [1408, 390], [1408, 588], [1407, 690], [1396, 775], [1364, 860], [1306, 998], [1262, 1092], [1215, 1185], [1160, 1270], [1096, 1350], [1020, 1420]] },
    { id: 'centre', nom: 'Rue du Centre', ...RUE, c: 1, p: [[722, 920], [655, 888], [575, 862], [510, 876], [466, 922], [446, 962], [420, 982], [380, 985], [320, 985], [252, 985]] },
    { id: 'mairie-n', nom: 'Rue des Oliviers', ...RUE, c: 1, p: [[722, 920], [800, 954], [882, 992], [928, 1022], [944, 1070], [945, 1130], [944, 1192]] },
    { id: 'place-o', nom: 'Rue de la Place', ...RUE, c: 1, p: [[722, 920], [704, 968], [672, 1036], [653, 1084], [650, 1120], [650, 1180], [650, 1245]] },
    { id: 'place-e', nom: 'Rue du Marché', ...RUE, c: 1, p: [[866, 984], [845, 1036], [832, 1080], [830, 1120], [830, 1180], [830, 1245]] },
    { id: 'place-s', nom: 'Rue de la Place', ...RUE, p: [[650, 1245], [830, 1245]] },
    { id: 'diag-e', nom: 'Rue du Parc', ...RUE, p: [[830, 1245, 14], [858, 1258, 30], [1020, 1420]] },
    { id: 'depot', nom: 'Rue du Dépôt', ...RUE, c: 1, p: [[944, 1192], [1000, 1190], [1050, 1196], [1100, 1218], [1172, 1254]] },
    { id: 'coude', nom: 'Rue des Oliviers', ...RUE, c: 1, p: [[944, 1192], [938, 1226], [902, 1302]] },
    { id: 'diag-o', nom: 'Rue du Commerce', ...RUE, p: [[650, 1245], [520, 1362], [368, 1476]] },
    { id: 'sud-o', nom: 'Boulevard du Centre', ...RUE, c: 1, p: [[259, 1224], [320, 1224], [390, 1224], [428, 1231], [452, 1264], [480, 1312], [520, 1362], [596, 1420], [675, 1472], [750, 1492], [830, 1497], [920, 1476], [1020, 1420]] },
    { id: 'pawn', nom: 'Rue du Puits', ...RUE, c: 1, p: [[727, 1245], [727, 1300], [724, 1352], [702, 1412], [675, 1472]] },
    { id: 'sud', nom: 'Avenue du Sud', ...AV, p: [[830, 1497], [830, 1920]] },
    { id: 'sud-ext', nom: 'Avenue du Sud', ...AV, t: 0, p: [[830, 1920], [830, 2440]] },
    { id: 'lot-1', nom: 'Rue des Palmiers', ...RES, h: 3.6, c: 1, p: [[1020, 1420], [1075, 1477], [1132, 1535], [1190, 1589], [1246, 1640], [1278, 1684], [1288, 1724], [1288, 1760]] },
    { id: 'lot-2', nom: 'Rue des Dunes', ...RES, c: 1, p: [[1132, 1535], [1186, 1480], [1242, 1424], [1292, 1360], [1318, 1328], [1342, 1318], [1376, 1332], [1418, 1362], [1438, 1398], [1440, 1450], [1440, 1600], [1440, 1760], [1440, 1850], [1430, 1888], [1396, 1906], [1330, 1907], [1180, 1907], [1040, 1907], [978, 1906], [945, 1888], [935, 1850], [935, 1760]] },
    { id: 'lot-3', nom: 'Rue des Cactus', ...RES, c: 1, p: [[1132, 1535], [1075, 1582], [1010, 1612], [965, 1626], [940, 1654], [935, 1700], [935, 1760]] },
    { id: 'lot-4', nom: 'Rue du Mirage', ...RES, c: 1, p: [[1234, 1432], [1290, 1478], [1336, 1512], [1376, 1523], [1440, 1524]] },
    { id: 'lot-5', nom: 'Rue du Sud', ...RES, h: 3.6, p: [[830, 1760], [1440, 1760]] },
    { id: 'lot-6', nom: 'Rue de l’Oasis', ...RES, p: [[1181, 1760], [1181, 1907]] },
    { id: 'indus', nom: 'Rue de l’Industrie', ...AV, h: 4.4, t: 2, p: [[830, 588], [1408, 588]] },
    { id: 'indus-n', nom: 'Rue des Quais', ...RES, h: 3.4, p: [[936, 246], [936, 588]] },
    { id: 'hyper', nom: 'Allée du Nord', ...ACC, h: 3.8, p: [[373, 476], [830, 476]] },
    { id: 'hyper-2', nom: 'Allée du Nord', ...ACC, p: [[770, 327], [830, 327]] },
    { id: 'hyper-3', nom: 'Allée du Nord', ...ACC, p: [[770, 588], [830, 588]] },
    { id: 'p2', nom: 'Parking', ...ACC, p: [[830, 476], [880, 476]] },
    { id: 'p3', nom: 'Parking', ...ACC, p: [[936, 588], [936, 640]] },
    { id: 'garage', nom: 'Allée du Garage Custom', ...ACC, p: [[1127, 588], [1127, 640]] },
    { id: 'p4', nom: 'Grand parking', ...ACC, c: 1, p: [[675, 1472], [656, 1516], [640, 1552], [626, 1580]] },
    { id: 'p5', nom: 'Grand parking', ...ACC, c: 1, p: [[600, 1711], [616, 1680], [628, 1640], [634, 1590]] },
    { id: 'p6', nom: 'Grand parking', ...ACC, p: [[448, 1417], [470, 1445]] },
    { id: 'salon', nom: 'Allée du Grand Concessionnaire', ...ACC, h: 4.5, p: [[830, 2015], [690, 2015]] },
    { id: 'meubles', nom: 'Allée des Meubles', ...ACC, h: 4.5, p: [[830, 2015], [868, 2015]] },
    { id: 'ent-n', nom: 'Entrée poids lourds', ...ACC, h: 4.2, p: [[936, 317.5], [1006, 317.5]] },
    { id: 'ent-s', nom: 'Entrée du personnel', ...ACC, p: [[1070, 588], [1070, 548]] },
    { id: 'ent-e', nom: 'Entrée utilitaires', ...ACC, h: 4, p: [[1238.75, 588], [1238.75, 506]] },
    { id: 'b1', nom: 'Bretelle', ...BR, c: 1, p: [[366, 452], [352, 496], [322, 548], [270, 603], [200, 640], [120, 654], [30, 657]] },
    { id: 'b2', nom: 'Bretelle', ...BR, c: 1, p: [[20, 686], [100, 695], [160, 715], [206, 755], [236, 812], [246, 880], [247, 940]] },
    { id: 'b3', nom: 'Bretelle', ...BR, c: 1, p: [[263, 936], [268, 892], [288, 842], [330, 794], [390, 762], [460, 744], [540, 738], [620, 750]] },
    { id: 'b4', nom: 'Bretelle', ...BR, c: 1, p: [[590, 713], [520, 697], [450, 668], [406, 628], [380, 578], [372, 530], [377, 470]] },
    { id: 'b5', nom: 'Bretelle', ...BR, c: 1, p: [[1402, 700], [1386, 780], [1350, 838], [1290, 880], [1220, 900], [1150, 899], [1080, 880], [1020, 852]] },
    { id: 'b6', nom: 'Bretelle', ...BR, c: 1, p: [[1620, 1094], [1530, 1064], [1462, 1022], [1410, 965], [1386, 900], [1388, 836], [1404, 770], [1412, 700]] },
    { id: 'b7', nom: 'Bretelle', ...BR, c: 1, p: [[1010, 878], [1070, 916], [1130, 966], [1176, 1022], [1200, 1084], [1196, 1140], [1178, 1200], [1130, 1300]] },
    { id: 'b8', nom: 'Bretelle', ...BR, c: 1, p: [[1140, 1312], [1190, 1238], [1228, 1174], [1276, 1126], [1340, 1100], [1410, 1094], [1500, 1100], [1610, 1122]] }
  ],
  feux: [[830, 246], [830, 588], [797, 777], [722, 920], [650, 1120], [650, 1245], [520, 1362], [830, 1497], [1020, 1420], [830, 1760]],
  zebres: [['principale', [447.5, 1120]], ['sud-o', [790, 1495]], ['diag-e', [945, 1345]]],
  parkings: [
    { nom: 'Parking nord', z: [[425, 470], [795, 470], [795, 594], [762, 606], [700, 612], [640, 618], [634, 648], [486, 648], [425, 596]], r: [[440, 490, 440, 580, -1], [481, 492, 481, 602], [525, 492, 525, 602], [569, 492, 569, 602], [613, 492, 613, 602], [657, 492, 657, 602], [701, 492, 701, 574], [745, 492, 745, 574], [782, 492, 782, 574, 1], [496, 634, 624, 634, 1]], pmr: [1, 6] },
    { nom: 'Parking nord-est', z: [[742, 306], [796, 306], [796, 470], [742, 470]], r: [[756, 346, 756, 460, -1], [783, 346, 783, 460, 1]] },
    { nom: 'Parking logistique', z: [[868, 290], [936, 290], [936, 566], [868, 566]], r: [[881, 304, 881, 462, -1], [918, 312, 918, 458], [881, 490, 881, 556, -1], [918, 490, 918, 552]] },
    { nom: 'Parking garage', z: [[868, 612], [968, 612], [968, 744], [868, 744]], r: [[881, 640, 881, 734, -1], [918, 656, 918, 730], [955, 630, 955, 734, 1]] },
    { nom: 'Parking du garage custom', z: [[1048, 614], [1207, 614], [1207, 716], [1048, 716]], r: [[1053, 628, 1053, 700, -1], [1202, 628, 1202, 700, 1], [1170, 640, 1170, 680]], pmr: [1, 2], sans: [1000, 711, 1260, 722] },
    { nom: 'Grand parking public', z: [[398, 1492], [452, 1448], [476, 1424], [500, 1448], [552, 1494], [596, 1500], [640, 1560], [652, 1600], [668, 1640], [700, 1650], [700, 1706], [622, 1702], [604, 1680], [560, 1640], [470, 1562]], r: [[424, 1500, 474, 1449, -1], [446, 1522, 500, 1467], [474, 1550, 536, 1487], [504, 1578, 566, 1515], [534, 1604, 594, 1543], [566, 1632, 616, 1581], [652, 1700, 652, 1662, 0], [688, 1700, 688, 1662, 1]], pmr: [0, 5], icone: [520, 1530] },
    { nom: 'Parking client et livraisons', z: [[597.75, 1831.25], [705, 1831.25], [705, 2026.25], [597.75, 2026.25]], r: [[671.5, 1857.75, 671.5, 1993.76], [629, 1857.75, 629, 1993.76]], pmr: [0, 4], sans: [700, 1931.5, 712, 1989], mats: [34, 68, 102], lampe: [160.548, 366, 1.5708, 1.1, 0], neuf: 1 },
    { nom: 'Parking voitures', z: [[1025, 476.25], [1185, 476.25], [1185, 553.75], [1025, 553.75]], r: [[1036, 478.5, 1174, 478.5, 1], [1050, 521, 1160, 521]], pmr: [0, 3], neuf: 1 },
    { nom: 'Parking camions', z: [[995, 275], [1277.5, 275], [1277.5, 510], [1198.75, 510], [1198.75, 360], [995, 360]], r: [], icone: [1256, 400], lampe: [340, -207.95, 3.14159265, 1.1, 0.16], sans: [[1015, 352, 1200, 368], [1192, 355, 1206, 482]], neuf: 1 },
    { nom: 'Parking Meubles & Maison', z: [[868, 1965], [965, 1965], [965, 2125], [868, 2125]], r: [[881, 1970, 881, 2000, -1], [881, 2034, 881, 2116, -1], [926, 1988, 926, 2102]], pmr: [2, 3], neuf: 1 }
  ],
  parc: { dans: [860, 1400], centre: [862, 1382], ovale: [98, 72], allees: [[[770, 1345], [741, 1318], [720, 1306]], [[765, 1395], [735, 1420], [700, 1432]], [[800, 1438], [778, 1470], [770, 1490]], [[868, 1453], [874, 1492]], [[942, 1420], [985, 1462]], [[955, 1360], [975, 1340]], [[862, 1310], [862, 1262], [858, 1240]], [[862, 1311], [865, 1366]], [[878, 1410], [874, 1453]]], jeu: [872, 1388, -72] },
  place: { dans: [740, 1185], centre: [740, 1183] },
  vides: [[395, 262, 1395, 850], [255, 1000, 1200, 1760], [440, 870, 960, 1200], [860, 1240, 1515, 1980]],
  noms: [['Industriel', 1190, 410], ['Centre', 590, 990], ['Commercial', 455, 1300], ['Résidentiel', 1190, 1650]],
  quartiers: [['Quartier industriel', 330, 180, 1450, 690], ['Quartier résidentiel', 870, 1300, 1530, 1990], ['Quartier commercial', 235, 1290, 700, 1780], ['Quartier centre', 235, 800, 1220, 1500], ['Quartier commercial', 570, 1770, 850, 2060], ['Quartier commercial', 850, 1995, 1080, 2150]],
  pan: [
    ['n10', [-60, 668], 1, ['v90']], ['n10', [660, 740], 1, ['v70']], ['n10', [880, 806], 1, ['v90']], ['n10', [1720, 1130], -1, ['v90']], ['n10', [930, 826], -1, ['v70']], ['n10', [700, 752], -1, ['v90']],
    ['nord-ext', [830, 60], 1, ['v50']], ['nord-ext', [830, 20], -1, ['v80']], ['sud-ext', [830, 1950], -1, ['v50']], ['sud-ext', [830, 1995], 1, ['v80']], ['ouest', [560, 246], 1, ['v50']], ['est', [1180, 246], 1, ['v50']], ['ouest', [252, 1060], 1, ['v50']], ['lot-5', [870, 1760], 1, ['v30']], ['lot-1', [1048, 1449], 1, ['v30']],
    ['principale', [440.5, 1120], 1, ['passage']], ['principale', [454.5, 1120], -1, ['passage']], ['diag-o', [470, 1400], 1, ['parking']], ['ouest', [545, 1670], 1, ['parking']], ['hyper', [395, 476], 1, ['parking']]
  ],
  dir: [
    ['nord', [830, 292], 1, 'h1', [['Hypermarché', 'd']], { w: 2.1 }], ['ouest', [373, 412], 1, 'h2', [['Hypermarché', 'g']], { w: 2.1 }],
    ['indus', [1075, 588], 1, 'g1', [['Garage Custom', 'd'], ['Peinture', 'd']], { w: 2.2 }], ['est', [1408, 470], 1, 'g2', [['Garage Custom', 'd']], { w: 2.1 }],
    ['n10', [90, 673], 1, 'n1', [['N10', 0, '#b3261e', '#fff'], ['Quartier centre', 'd']], { w: 2.4 }], ['n10', [560, 724], 1, 'n2', [['Quartier industriel', 'g'], ['Quartier centre', 'd']], { w: 2.6 }], ['n10', [1560, 1093], -1, 'n3', [['N10', 0, '#b3261e', '#fff'], ['Quartier résidentiel', 'g']], { w: 2.6 }], ['n10', [1010, 862], -1, 'n4', [['Quartier industriel', 'd'], ['Quartier centre', 'g']], { w: 2.6 }],
    ['nord-ext', [830, 40], 1, 'v1', [['SABLERIVE', 0]], { w: 2.3 }], ['sud-ext', [830, 1970], -1, 'v2', [['SABLERIVE', 0]], { w: 2.3 }], ['nord', [830, 200], 1, 'a1', [['Quartier centre', 'h'], ['Parking nord', 'd']], { w: 2.3 }], ['sud', [830, 1830], -1, 'a2', [['Centre, parc', 'h'], ['Résidentiel', 'd']], { w: 2.2 }],
    ['principale', [625, 1112], 1, 'a3', [['Mairie, place', 'h'], ['Parc municipal', 'd']], { w: 2.2, e: 0.5 }]
  ],
  arbres: [['palmier', 262, 1090], ['olivier', 640, 1070], ['olivier', 632, 1185], ['chene', 480, 940], ['olivier', 560, 930], ['chene', 610, 1000], ['olivier', 760, 1010], ['chene', 800, 1060], ['olivier', 890, 1050], ['chene', 895, 1110], ['olivier', 890, 1170], ['palmier', 890, 1225], ['olivier', 1000, 1290], ['chene', 1060, 1260], ['olivier', 560, 1290], ['chene', 600, 1350], ['olivier', 640, 1410], ['olivier', 760, 1540], ['chene', 770, 1640], ['olivier', 760, 1710], ['chene', 1160, 1700], ['olivier', 1120, 1690], ['olivier', 1180, 1720], ['palmier', 1330, 1400], ['olivier', 1360, 1440], ['chene', 1390, 1640], ['olivier', 1030, 1840], ['chene', 1300, 1840], ['olivier', 900, 1560], ['chene', 960, 1545], ['palmier', 700, 700], ['palmier', 740, 712], ['olivier', 420, 330], ['chene', 420, 420], ['olivier', 1360, 520], ['chene', 1360, 330], ['olivier', 300, 1180, 0.9], ['olivier', 640, 840], ['palmier', 690, 850], ['chene', 1000, 1080], ['olivier', 1080, 1150]]
};

const worldConfig = {
  name: 'Sablerive',
  seed: 11,
  grid: { w: 26, d: 24 },
  road: { width: 8, sidewalk: 2.4, curb: 0.16 },
  roads: [{ axis: 'x', at: 0, from: -65, to: 166, nom: 'Rue principale', regards: [[-18, 1.6], [21, -1.9], [47, 1.4]] }],
  ville: { x0: -164, x1: 500, z0: -444, z1: 444 },
  bornes: { x0: -270, x1: 600, z0: -520, z1: 520 },
  espaces: [{ id: 'parc', type: 'parc', pos: m(plan.parc.jeu), rot: plan.parc.jeu[2], size: [30, 40], name: 'Parc municipal', jeu: [0, 0, 17, 29] }],
  sun: { azimuth: 208, elevation: 36 },
  fog: { color: [0.90, 0.735, 0.545], density: 0.0056 },
  quality: { dpr: 1.5, dprMin: 1, shadow: 2048, shadowRange: 32, interiorRange: 34, interiorMax: 40, ecran: 512 },
  scatter: { cactus: 90, bush: 620, rock: 300, margin: 95 },
  spawn: { x: -50, z: 2.6, yaw: -90 },
  start: { money: 150 },
  vehicle: { name: 'pickup ERG 4x4', x: 36.5, z: -8.6, yaw: 0, tank: 80, fuel: 21 },
  cargo: [['outils', 46.4, -21.2, 0.3], ['caisse', 47.2, -20.9, -0.2], ['bidon', 45.7, -21.4, 0.1], ['malle', 49.3, -18.2, 0.15], ['planche', 48.4, -15.4, 0.1], ['pneu', 50.3, -16, 0], ['cBoisson', 36.3, -31.5, 0.05], ['cSnack', 36.9, -31.5, -0.06], ['cHuile', 36.3, -31.5, -0.04, 0.3], ['packEau', 37.35, -31.4, 0.1], ['cBoisson', 38.2, -33.0, 0.5], ['cSnack', 34.9, -32.9, 0.2], ['diable', 40.2, -30.3, 3.1], ['jerrican', 43.35, -14.6, 1.4]],
  autos: [{ id: 'plume', nom: 'Plume', teinte: '#d2502f', couleur: 'Corail', prix: 3990, vmax: 45, autonomie: 75, places: 2, usure: 125, max: 3 }],
  recharge: { prix: 0.35, kwh: 8, vitesse: 2 },
  bonus: 4000,
  horloge: { depart: '08:00', minutesParJour: 24 },
  realEstateCatalog: {
    bail: 30,
    alertes: [3, 1],
    maisons: [
      { id: 'adobe', num: 1, type: 'Adobe', surface: 90, pieces: 3, prix: 18900, loyer: 590 },
      { id: 'ranch', num: 2, type: 'Ranch', surface: 90, pieces: 3, prix: 24900, loyer: 760 },
      { id: 'moderne', num: 3, type: 'Villa', surface: 140, pieces: 4, prix: 39900, loyer: 1190 },
      { id: 'cabane', num: 4, type: 'Cabane', surface: 50, pieces: 2, prix: 14900, loyer: 450 },
      { id: 'mission', num: 5, type: 'Maison à la tour', surface: 80, pieces: 3, prix: 29900, loyer: 890 }
    ],
    terrains: [
      { id: 't1', num: 1, x: 229, z: 275, w: 24, d: 20, rot: 180, prix: 3100, quartier: 'Résidentiel' },
      { id: 't2', num: 2, x: 256, z: 274, w: 22, d: 18, rot: 180, prix: 2600, quartier: 'Résidentiel' },
      { id: 't3', num: 3, x: 281, z: 274.5, w: 20, d: 19, rot: 180, prix: 2500, quartier: 'Résidentiel' },
      { id: 't4', num: 4, x: 325, z: 275, w: 24, d: 20, rot: 180, prix: 3100, quartier: 'Résidentiel' },
      { id: 't5', num: 5, x: 349, z: 274, w: 20, d: 18, rot: 180, prix: 2300, quartier: 'Résidentiel' },
      { id: 't6', num: 6, x: 381, z: 275, w: 26, d: 20, rot: 180, prix: 3400, quartier: 'Résidentiel' },
      { id: 't7', num: 7, x: 268, z: 299.5, w: 28, d: 18, rot: 0, prix: 3200, quartier: 'Résidentiel' },
      { id: 't8', num: 8, x: 330, z: 300, w: 26, d: 18, rot: 0, prix: 3000, quartier: 'Résidentiel' },
      { id: 't9', num: 9, x: 368, z: 300, w: 28, d: 18, rot: 0, prix: 3200, quartier: 'Résidentiel' },
      { id: 't10', num: 10, x: 228, z: 236, w: 24, d: 22, rot: 0, prix: 3500, quartier: 'Résidentiel' },
      { id: 't11', num: 11, x: 257, z: 236, w: 22, d: 22, rot: 0, prix: 3200, quartier: 'Résidentiel' },
      { id: 't12', num: 12, x: 388, z: 180, w: 24, d: 22, rot: 90, prix: 3500, quartier: 'Résidentiel' },
      { id: 't13', num: 13, x: 386, z: 231, w: 28, d: 24, rot: 90, prix: 4400, quartier: 'Résidentiel' },
      { id: 't14', num: 14, x: 431, z: 185, w: 24, d: 26, rot: -90, prix: 2900, quartier: 'Bordure est' },
      { id: 't15', num: 15, x: 431, z: 276, w: 24, d: 24, rot: -90, prix: 2700, quartier: 'Bordure est' }
    ]
  },
  salon: {
    dealerCatalog: [
      { id: 'oria', classe: 'suv', theme: 'familiale', nom: 'SUV Familial', serie: 'Oria', genre: 'SUV familial 5 portes', couleur: 'Blanc Glacier', teinte: '#e8edf2', prix: 12900, portes: 5, places: 5, coffre: 'Grand coffre plat', energie: 'Essence', vmax: 130, reservoir: 58, plein: 30, max: 3 }
    ]
  },
  livreur: { prix: [25, 45, 75], max: 8 },
  camion: { name: 'camion de livraison', tank: 70, fuel: 32 },
  logistique: {
    max: 16, prime: 0.15, zones: 8, quais: 12,
    gains: { env: 9, plat: 11, kraft: 14, cP: 22, cM: 36, cG: 58, pc: 115, tv: 130, meuble: 165 },
    utilitaires: { fourgon: { name: 'fourgon de livraison', tank: 70, fuel: 46 }, compact: { name: 'fourgonnette compacte', tank: 45, fuel: 31 } },
    flotte: ['fourgon', 'compact', 'fourgon', 'compact', 'fourgon', 'compact', 'fourgon', 'compact'], parking: ['fourgon', 'compact'],
    engins: { elevateur: 3, manuel: 8, electrique: 12 }
  },
  fuel: { sp95: 1.879, gazole: 1.759, rate: 1.9 },
  lots: [
    { id: 'adobe', type: 'adobe', cell: [-2, -1], num: 1, name: 'Maison adobe' },
    { id: 'superette', type: 'superette', cell: [-1, -1], name: 'Supérette' },
    { id: 'mairie', type: 'mairie', cell: [0, -1], name: 'Mairie' },
    { id: 'station', type: 'station', cell: [1, -1], name: 'Station Mirage', extend: 16 },
    { id: 'concession', type: 'concession', cell: [2, -1], name: 'Auto sans permis', extend: 12, livraison: { places: 2 }, cargo: [['bac', -9.55, -6.6, 0.1, 0.885], ['mallette', -8.75, -6.55, -0.15, 0.885], ['bac', -6.0, -5.55, 0.4], ['cric', -5.6, -3.1, 1.4], ['croix', -8.1, -6.5, 0.6, 0.885], ['bidonVide', -10.1, -5.4, 0.3]] },
    { id: 'depot', type: 'depot', cell: [2, 1], name: 'Dépôt livraison' },
    { id: 'ranch', type: 'ranch', cell: [-2, 1], num: 2, name: 'Ranch' },
    { id: 'moderne', type: 'moderne', cell: [-1, 1], num: 3, name: 'Villa moderne' },
    { id: 'cabane', type: 'cabane', cell: [0, 1], num: 4, name: 'Cabane au réservoir' },
    { id: 'mission', type: 'mission', cell: [1, 1], num: 5, name: 'Maison à la tour' },
    { id: 'custom', type: 'custom', pos: m([1127.5, 730]), rot: 180, name: 'Garage Custom & Peinture' },
    { id: 'hyper', type: 'hyper', pos: [70.4, -286.4], rot: 0, size: [72, 50], bati: [-36, 36, -21, 21], emprise: [-41, 62, -38, 47], name: 'Hypermarché' },
    { id: 'mode', type: 'mode', pos: [-31, -39.8], rot: 180, size: [58, 18], bati: [-15, 15, -7.6, 6.6], emprise: [-29, 17, -9, 8.7], name: 'Mode & Chaussures' },
    { id: 'salon', type: 'salon', pos: [132.6, 312], rot: 90, size: [101, 52], bati: [-40, 41, -15, 15], emprise: [-63, 28.5, -47, 54], neuf: [-63, 21.5, -47, 54], portee: 78, acces: -6.5, name: 'Grand Concessionnaire' },
    { id: 'agence', type: 'agence', pos: [118, -17.1], rot: 0, size: [24, 21], bati: [-5.7, 5.7, -6.2, 1.8], emprise: [-7, 7, -7.4, 10.5], acces: 4, name: 'Agence immobilière' },
    { id: 'tatoueur', type: 'tatoueur', pos: [143, -15.1], rot: 0, size: [20, 17], bati: [-5.5, 5.5, -8.1, -0.1], emprise: [-6.8, 6.8, -8.5, 8.5], acces: 3.7, name: 'Salon de tatouage' },
    { id: 'bar', type: 'bar', pos: [181.2, 14.5], rot: -90, size: [29, 17], bati: [-13.7, 0.8, -8.5, 3.4], emprise: [-9, 9, -14.6, 14.6], acces: -6.35, name: 'Bar Le Désert' },
    { id: 'entrepot', type: 'entrepot', pos: [277, -283], rot: 0, size: [126, 120], bati: [-37, 37, -21, 21], emprise: [-45, 69, -56, 60], acces: -20, portee: 64, name: 'Grand Entrepôt Logistique' },
    { id: 'meubles', type: 'meubles', pos: [248, 368], rot: -90, size: [72, 56], bati: [-32, 32, -22, 22], emprise: [-70, 24, -36, 36], neuf: [-74, 24, -36, 36], acces: -10, portee: 64, name: 'Meubles & Maison' }
  ]
};

function lotTransform(l, c = worldConfig) {
  const [cx, r] = l.cell || [0, -1], s = Math.sign(r) || -1;
  const [x, z] = l.pos || [(cx + 0.5) * c.grid.w, s * (c.road.width / 2 + c.road.sidewalk + (Math.abs(r) - 0.5) * c.grid.d)];
  const rot = (l.rot ?? (s < 0 ? 0 : 180)) * Math.PI / 180;
  return { x, z, rot };
}

function etendue(c = worldConfig) { const b = worldBounds(c), v = c.ville; return v ? { x0: Math.min(b.x0, v.x0), x1: Math.max(b.x1, v.x1), z0: Math.min(b.z0, v.z0), z1: Math.max(b.z1, v.z1) } : b; }

function worldBounds(c = worldConfig) {
  const b = { x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9 };
  for (const l of c.lots) {
    if (!l.cell) continue;
    const t = lotTransform(l, c), q = Math.abs(Math.sin(t.rot)) > 0.7;
    const hw = (q ? c.grid.d : c.grid.w) / 2, hd = (q ? c.grid.w : c.grid.d) / 2;
    b.x0 = Math.min(b.x0, t.x - hw); b.x1 = Math.max(b.x1, t.x + hw);
    b.z0 = Math.min(b.z0, t.z - hd); b.z1 = Math.max(b.z1, t.z + hd);
  }
  return b;
}

const N$1 = 512;
const K = N$1 - 1, TAU = Math.PI * 2;
const rnd = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const clamp$6 = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const ss$1 = (a, b, v) => { v = clamp$6((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const mix = (a, b, t) => a + (b - a) * t;

function field(px, py, oct, seed) {
  const out = new Float32Array(N$1 * N$1), xi = new Int32Array(N$1), xf = new Float32Array(N$1);
  let amp = 1, r = rnd(seed);
  for (let o = 0; o < oct; o++) {
    const P = px << o, Q = py << o;
    if (P > N$1 || Q > N$1) break;
    const lat = new Float32Array(P * Q).map(r);
    for (let x = 0; x < N$1; x++) { const g = x * P / N$1; xi[x] = g | 0; const f = g - xi[x]; xf[x] = f * f * (3 - 2 * f); }
    for (let y = 0; y < N$1; y++) {
      const g = y * Q / N$1, y0 = g | 0, f = g - y0, fy = f * f * (3 - 2 * f), a = y0 * P, b = ((y0 + 1) % Q) * P;
      for (let x = 0; x < N$1; x++) {
        const x0 = xi[x], x1 = (x0 + 1) % P, t = xf[x];
        const u = lat[a + x0] + (lat[a + x1] - lat[a + x0]) * t, v = lat[b + x0] + (lat[b + x1] - lat[b + x0]) * t;
        out[y * N$1 + x] += amp * (u + (v - u) * fy);
      }
    }
    amp *= 0.5;
  }
  let lo = 1e9, hi = -1e9;
  for (const v of out) { if (v < lo) lo = v; if (v > hi) hi = v; }
  for (let i = 0; i < out.length; i++) out[i] = (out[i] - lo) / (hi - lo);
  return out;
}

function cells(p, seed, warp, w) {
  const e = new Float32Array(N$1 * N$1), id = new Float32Array(N$1 * N$1), r = rnd(seed);
  const X = new Float32Array(p * p).map(r), Y = new Float32Array(p * p).map(r), I = new Float32Array(p * p).map(r);
  for (let y = 0; y < N$1; y++) for (let x = 0; x < N$1; x++) {
    const k = y * N$1 + x, gx = x * p / N$1 + (warp ? (warp[k] - 0.5) * w : 0), gy = y * p / N$1 + (warp ? (warp[(k + 7777) % (N$1 * N$1)] - 0.5) * w : 0);
    const ix = Math.floor(gx), iy = Math.floor(gy);
    let a = 9, b = 9, q = 0;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const c = ((iy + j + p) % p) * p + (ix + i + p) % p, dx = ix + i + X[c] - gx, dy = iy + j + Y[c] - gy, d = dx * dx + dy * dy;
      if (d < a) { b = a; a = d; q = c; } else if (d < b) b = d;
    }
    e[k] = Math.sqrt(b) - Math.sqrt(a); id[k] = I[q];
  }
  return { e, id };
}

const tex = (d, srgb) => {
  const t = new THREE.DataTexture(d, N$1, N$1, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
  return t;
};

function make$1(fn, bump) {
  const A = new Uint8Array(N$1 * N$1 * 4), B = new Uint8Array(N$1 * N$1 * 4), C = new Uint8Array(N$1 * N$1 * 4), H = new Float32Array(N$1 * N$1), o = [0, 0, 0, 0, 1, 0];
  for (let y = 0, i = 0; y < N$1; y++) for (let x = 0; x < N$1; x++, i++) {
    fn(o, i, x, y); const j = i * 4;
    A[j] = clamp$6(o[0]) * 255; A[j + 1] = clamp$6(o[1]) * 255; A[j + 2] = clamp$6(o[2]) * 255; A[j + 3] = 255;
    H[i] = o[3]; C[j] = 255; C[j + 1] = clamp$6(o[4]) * 255; C[j + 2] = clamp$6(o[5]) * 255; C[j + 3] = 255;
  }
  for (let y = 0, i = 0; y < N$1; y++) for (let x = 0; x < N$1; x++, i++) {
    const dx = (H[y * N$1 + (x - 1 & K)] - H[y * N$1 + (x + 1 & K)]) * bump, dy = (H[(y - 1 & K) * N$1 + x] - H[(y + 1 & K) * N$1 + x]) * bump, l = 127.5 / Math.hypot(dx, dy, 1), j = i * 4;
    B[j] = 127.5 + dx * l; B[j + 1] = 127.5 + dy * l; B[j + 2] = 127.5 + l; B[j + 3] = 255;
  }
  return { map: tex(A, true), normalMap: tex(B), orm: tex(C) };
}

async function buildTextures(progress) {
  const S = {}, at = (f, x, y) => f[(y & K) * N$1 + (x & K)];
  const A = field(3, 3, 7, 1), B = field(8, 8, 6, 2), C = field(48, 48, 3, 3), D = field(128, 128, 2, 4), V = field(56, 3, 4, 5), G = field(3, 160, 2, 6), W = new Float32Array(N$1 * N$1).map(rnd(9));
  const crack = cells(4, 21, B, 0.55), grit = cells(72, 22), peb = cells(22, 23, C, 0.3);
  const rgb = (o, r, g, b, k = 1) => { o[0] = r * k; o[1] = g * k; o[2] = b * k; };
  const jobs = {
    sand: [(o, i, x, y) => {
      const m = ss$1(0.3, 0.65, A[i]), r = Math.sin((y + B[i] * 34 + A[i] * 90) * TAU * 15 / N$1) * 0.5 + 0.5, p = ss$1(0.93, 1, peb.id[i]) * ss$1(0.12, 0.5, peb.e[i]);
      const k = 0.9 + B[i] * 0.12 + (W[i] - 0.5) * 0.1 + (r - 0.5) * 0.07 * m;
      rgb(o, mix(0.83, 0.55, p), mix(0.665, 0.45, p), mix(0.475, 0.36, p), k);
      o[3] = r * 0.55 * m + C[i] * 0.16 + W[i] * 0.09 + p * 0.7; o[4] = 0.96 - p * 0.15; o[5] = 0;
    }, 2.1],
    asphalt: [(o, i, x, y) => {
      const c = (1 - ss$1(0.0, 0.022, crack.e[i])) * ss$1(0.3, 0.6, at(A, x + 200, y + 130)), d = ss$1(0.5, 0.85, A[i]), g = grit.id[i], k = 0.27 + g * 0.13 + (W[i] - 0.5) * 0.05 + B[i] * 0.05;
      rgb(o, mix(k, 0.70, d * 0.5) - c * 0.11, mix(k * 0.98, 0.58, d * 0.5) - c * 0.11, mix(k * 0.94, 0.43, d * 0.5) - c * 0.1);
      o[3] = ss$1(0, 0.5, grit.e[i]) * 0.3 * (1 - d * 0.5) - c * 1.6 + B[i] * 0.3; o[4] = 0.8 + d * 0.15 + g * 0.05; o[5] = 0;
    }, 1.9],
    concrete: [(o, i) => {
      const c = 1 - ss$1(0, 0.012, crack.e[i]), s = ss$1(0.55, 0.9, at(A, i % N$1 + 90, (i / N$1 | 0) + 40)), p = ss$1(0.8, 0.95, C[i]);
      rgb(o, 0.76, 0.715, 0.65, 0.84 + B[i] * 0.16 - s * 0.13 - c * 0.3 - p * 0.12 + (W[i] - 0.5) * 0.05);
      o[3] = B[i] * 0.4 + D[i] * 0.12 - c * 0.8 - p * 0.5; o[4] = 0.86 + s * 0.1; o[5] = 0;
    }, 1.7],
    pave: [(o, i, x, y) => {
      const jx = Math.min(x & 255, 255 - (x & 255)), jy = Math.min(y & 255, 255 - (y & 255)), j = 1 - ss$1(1, 6, Math.min(jx, jy)), q = ((x >> 8) + (y >> 8) * 2) * 0.05, c = (1 - ss$1(0, 0.014, crack.e[i])) * ss$1(0.45, 0.6, A[i]);
      rgb(o, 0.74, 0.69, 0.61, 0.8 + q * 0.5 + B[i] * 0.16 - j * 0.32 - c * 0.3 + (W[i] - 0.5) * 0.06);
      o[3] = B[i] * 0.3 + D[i] * 0.15 - j * 1.5 - c * 0.9; o[4] = 0.88; o[5] = 0;
    }, 1.9],
    stucco: [(o, i) => {
      const c = (1 - ss$1(0, 0.01, crack.e[i])) * ss$1(0.5, 0.62, A[i]), t = ss$1(0.35, 0.65, B[i]), p = ss$1(0.78, 0.95, C[i]);
      rgb(o, 0.98, 0.96, 0.93, 0.87 + A[i] * 0.06 + t * 0.045 - c * 0.3 - p * 0.07 + (W[i] - 0.5) * 0.04);
      o[3] = t * 0.75 + C[i] * 0.5 + D[i] * 0.22 - c * 0.7; o[4] = 0.92; o[5] = 0;
    }, 1.5],
    plaster: [(o, i) => { rgb(o, 0.97, 0.96, 0.94, 0.93 + A[i] * 0.06); o[3] = C[i] * 0.3 + B[i] * 0.3; o[4] = 0.88; o[5] = 0; }, 0.9],
    wood: [(o, i, x, y) => {
      const j = 1 - ss$1(1, 4, Math.min(x & 127, 127 - (x & 127))), q = (((x >> 7) * 37) % 5) / 5, v = at(V, x + (x >> 7) * 61, y + (x >> 7) * 173 + B[i] * 14);
      rgb(o, 0.95, 0.86, 0.74, 0.62 + v * 0.34 + q * 0.1 - j * 0.45 - ss$1(0.75, 0.95, C[i]) * 0.07);
      o[3] = v * 0.7 - j * 1.6; o[4] = 0.8 - v * 0.14; o[5] = 0;
    }, 1.8],
    metal: [(o, i) => {
      const q = B[i] * 0.62 + C[i] * 0.3 + A[i] * 0.2, r = ss$1(0.82, 0.88, q), e = ss$1(0.74, 0.83, q);
      rgb(o, mix(0.96, 0.60 + C[i] * 0.2, r), mix(0.96, 0.36 + C[i] * 0.14, r), mix(0.95, 0.22 + C[i] * 0.06, r), 0.9 + B[i] * 0.08 - e * 0.05);
      o[3] = -r * 0.5 + r * C[i] * 0.7 + D[i] * 0.06; o[4] = mix(0.46 + B[i] * 0.16, 0.95, r); o[5] = 0.25 * (1 - r);
    }, 1.5],
    steel: [(o, i) => { rgb(o, 0.80, 0.79, 0.77, 0.82 + G[i] * 0.16); o[3] = G[i] * 0.3; o[4] = 0.3 + G[i] * 0.16 + A[i] * 0.12; o[5] = 1; }, 0.7],
    corr: [(o, i, x, y) => {
      const h = Math.cos(x * TAU * 6 / N$1) * 0.5 + 0.5, r = ss$1(0.5, 0.8, at(V, x, y) * 0.6 + A[i] * 0.55);
      rgb(o, mix(0.86, 0.58, r), mix(0.84, 0.36, r), mix(0.80, 0.22, r), 0.72 + h * 0.2 + B[i] * 0.08);
      o[3] = h * 9; o[4] = mix(0.42, 0.93, r); o[5] = 0.75 * (1 - r);
    }, 1],
    clay: [(o, i, x, y) => {
      const c = x >> 7, u = (x & 127) / 128, row = (y + (c & 1) * 40) % 171, t = row / 171, h = Math.sqrt(Math.max(0, 1 - (u * 2 - 1) ** 2)), q = ((c * 7 + ((y + (c & 1) * 40) / 171 | 0) * 13) % 9) / 9;
      rgb(o, 0.76 + q * 0.12, 0.44 + q * 0.09, 0.30 + q * 0.05, 0.55 + h * 0.38 + B[i] * 0.12 - (t > 0.95 ? 0.25 : 0));
      o[3] = h * 26 + (1 - t) * 8 + B[i] * 0.8; o[4] = 0.88; o[5] = 0;
    }, 0.42],
    floor: [(o, i, x, y) => {
      const j = 1 - ss$1(0.5, 3, Math.min(Math.min(x & 127, 127 - (x & 127)), Math.min(y & 127, 127 - (y & 127)))), q = (((x >> 7) * 5 + (y >> 7) * 11) % 7) / 7;
      rgb(o, 0.93, 0.90, 0.85, 0.82 + q * 0.07 + B[i] * 0.07 - j * 0.3); o[3] = -j * 1.1; o[4] = 0.28 + j * 0.6 + A[i] * 0.16; o[5] = 0;
    }, 1.6],
    fabric: [(o, i, x, y) => {
      const a = x >> 3, b = y >> 3, u = (x & 7) / 7 - 0.5, v = (y & 7) / 7 - 0.5, q = (a + b) & 1, h = q ? 1 - u * u * 3 : 1 - v * v * 3, st = (y & 127) < 5 ? 0.3 : 0;
      rgb(o, 0.93, 0.91, 0.88, 0.62 + h * 0.3 + B[i] * 0.08 - st); o[3] = h * 1.3 - st * 5; o[4] = 0.93; o[5] = 0;
    }, 1.1],
    rock: [(o, i, x, y) => {
      const s = Math.sin((y + B[i] * 70) * TAU * 7 / N$1) * 0.5 + 0.5, c = 1 - ss$1(0, 0.05, crack.e[i]);
      rgb(o, 0.78, 0.57, 0.41, 0.72 + s * 0.14 + B[i] * 0.2 - c * 0.18); o[3] = B[i] * 1.6 + C[i] * 0.5 - c * 1.2 + s * 0.5; o[4] = 0.93; o[5] = 0;
    }, 2.2]
  };
  const keys = Object.keys(jobs);
  for (let i = 0; i < keys.length; i++) {
    S[keys[i]] = make$1(...jobs[keys[i]]);
    progress((i + 1) / keys.length);
    await new Promise(r => setTimeout(r, 0));
  }
  const mac = new Uint8Array(N$1 * N$1 * 4);
  for (let i = 0; i < N$1 * N$1; i++) { mac[i * 4] = A[i] * 255; mac[i * 4 + 1] = B[i] * 255; mac[i * 4 + 2] = V[i] * 255; mac[i * 4 + 3] = 255; }
  S.macro = tex(mac);
  return S;
}

function twigTexture(seed, green) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), r = rnd(seed); g.lineCap = 'round';
  const br = (x, y, a, l, w) => {
    if (l < 7) return;
    const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l, k = 0.7 + r() * 0.5;
    g.strokeStyle = green ? `rgb(${120 * k | 0},${118 * k | 0},${74 * k | 0})` : `rgb(${168 * k | 0},${134 * k | 0},${92 * k | 0})`;
    g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke();
    const n = 2 + (r() * 2 | 0); for (let i = 0; i < n; i++) br(X, Y, a + (r() - 0.5) * 1.5, l * (0.62 + r() * 0.2), w * 0.72);
  };
  for (let i = 0; i < 8; i++) br(128 + (r() - 0.5) * 30, 254, -Math.PI / 2 + (i / 7 - 0.5) * 2.3, 34 + r() * 24 + 14 * (1 - Math.abs(i / 7 - 0.5) * 2), 3.4);
  g.globalCompositeOperation = 'destination-over'; g.fillStyle = green ? 'rgba(110,108,68,.012)' : 'rgba(158,124,84,.012)'; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

const S$2 = 2048, SH = 4096, cv$1 = document.createElement('canvas'), store$1 = {};
cv$1.width = S$2; cv$1.height = SH;
const g = cv$1.getContext('2d');
g.fillStyle = '#fff'; g.fillRect(0, 0, S$2, SH);
let X$1 = 20, Y$1 = 2, R = 0;
const FONT = '"Avenir Next Condensed","DIN Condensed","Roboto Condensed","sans-serif-condensed","Arial Narrow",sans-serif';
const atlasTex = new THREE.CanvasTexture(cv$1);
atlasTex.colorSpace = THREE.SRGBColorSpace; atlasTex.anisotropy = 8;
function slot(key, w, h, draw) {
  if (store$1[key]) return store$1[key];
  if (X$1 + w + 4 > S$2) { X$1 = 2; Y$1 += R + 4; R = 0; }
  if (Y$1 + h > SH) console.warn('atlas plein : ' + key);
  g.save(); g.translate(X$1, Y$1); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); g.restore();
  const s = store$1[key] = { u0: (X$1 + 1) / S$2, v0: 1 - (Y$1 + h - 1) / SH, u1: (X$1 + w - 1) / S$2, v1: 1 - (Y$1 + 1) / SH };
  X$1 += w + 4; R = Math.max(R, h); atlasTex.needsUpdate = true;
  slot.y = Y$1 + R; return s;
}
const ECRAN = 512;
const taille = (c, W, H, net) => { const s = net ? 1 : Math.min(1, ECRAN / Math.max(W, H)); c.width = Math.round(W * s); c.height = Math.round(H * s); return s; };
const WHITE = { u0: 4 / S$2, v0: 1 - 8 / SH, u1: 8 / S$2, v1: 1 - 4 / SH };
const text = (c, t, x, y, px, col, w = 700, max) => { c.font = `${w} ${px}px ${FONT}`; c.fillStyle = col; c.fillText(t, x, y, max); };
const plate = (key, w, h, bg, lines) => slot(key, w, h, c => { c.fillStyle = bg; c.fillRect(0, 0, w, h); for (const [t, y, px, col, wt] of lines) text(c, t, w / 2, y, px, col, wt, w - 16); });
function planche(S, SH) {
  const cv = document.createElement('canvas'), store = {}; cv.width = S; cv.height = SH; const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, S, SH); let X = 20, Y = 2, R = 0;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const A = { tex, get y() { return Y + R; }, WHITE: { u0: 4 / S, v0: 1 - 8 / SH, u1: 8 / S, v1: 1 - 4 / SH } };
  A.slot = (key, w, h, draw) => { if (store[key]) return store[key]; if (X + w + 4 > S) { X = 2; Y += R + 4; R = 0; } if (Y + h > SH) console.warn('planche pleine : ' + key); g.save(); g.translate(X, Y); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); g.restore(); const s = store[key] = { u0: (X + 1) / S, v0: 1 - (Y + h - 1) / SH, u1: (X + w - 1) / S, v1: 1 - (Y + 1) / SH }; X += w + 4; R = Math.max(R, h); tex.needsUpdate = true; return s; };
  A.plate = (key, w, h, bg, lines) => A.slot(key, w, h, c => { c.fillStyle = bg; c.fillRect(0, 0, w, h); for (const [t, y, px, col, wt] of lines) text(c, t, w / 2, y, px, col, wt, w - 14); }); return A;
}
const H2$2 = planche(2048, 2048);

THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace(
  /return mix\( 1\.0, shadow, shadowIntensity \);/,
  'vec2 eg = smoothstep( vec2( 0.0 ), vec2( 0.09 ), shadowCoord.xy ) * smoothstep( vec2( 0.0 ), vec2( 0.09 ), 1.0 - shadowCoord.xy ); return mix( 1.0, shadow, shadowIntensity * eg.x * eg.y );'
);

const TILE = { sand: 4, asphalt: 3.6, bitume: 3.6, concrete: 2.4, pave: 2.4, stucco: 2.6, plaster: 2, wood: 0.9, metal: 1.8, steel: 1, corr: 1, tole: 1.5, cire: 2.4, clay: 1, floor: 2.4, rock: 2, carPlast: 0.3, carRub: 0.3, carInt: 0.26, carSeat: 0.2, carAlloy: 0.5 };
const U$1 = { uMacro: { value: null } }, store = {};
let T$2, env, env2;

function weather(m, dust, mode = '') {
  m.userData.dust = { value: dust };
  m.onBeforeCompile = s => {
    s.uniforms.uMacro = U$1.uMacro; s.uniforms.uDust = m.userData.dust;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', `#include <project_vertex>
      vec4 wq = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        wq = instanceMatrix * wq;
      #endif
      vW = ( modelMatrix * wq ).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform sampler2D uMacro; uniform float uDust;')
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 ma = texture2D( uMacro, vW.xz * 0.023 + vW.y * 0.011 ).rgb;
      float mw = texture2D( uMacro, vec2( vW.x + vW.z, vW.y ) * 0.16 ).g;
      float dst = 0.0;
      ${mode === 'ground' ? `
      vec3 far = texture2D( map, vMapUv * 0.173 + 0.31 ).rgb;
      diffuseColor.rgb = mix( diffuseColor.rgb, far, 0.4 ) * mix( 0.78, 1.16, ma.r );
      float pk = smoothstep( 0.42, 0.62, texture2D( uMacro, vW.xz * 0.061 ).g );
      diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.86, 0.83, 0.80 ), pk * 0.6 );` : mode === 'drift' ? `
      float al = smoothstep( 0.34, 0.8, diffuseColor.a + ( texture2D( uMacro, vW.xz * 0.31 ).g - 0.5 ) * 0.95 );
      diffuseColor.rgb = texture2D( map, vMapUv ).rgb * mix( 0.8, 1.12, ma.r ); diffuseColor.a = al * 0.94;` : mode === 'paint' ? `
      diffuseColor.a = smoothstep( 0.3, 0.46, texture2D( uMacro, vW.xz * 1.1 ).g * 0.7 + texture2D( uMacro, vW.xz * 0.21 ).g * 0.3 + max( diffuseColor.a - 1.0, 0.0 ) * 0.2 ) * 0.88;` : `
      float st = texture2D( uMacro, vec2( ( vW.x + vW.z ) * 0.083, vW.y * 0.05 ) ).b;
      diffuseColor.rgb *= mix( 0.84, 1.1, ma.r ) * mix( 1.0, 0.86 + 0.2 * st, min( uDust, 1.0 ) );
      dst = ( 1.0 - smoothstep( 0.05, 0.35 + mw * 1.3, vW.y ) ) * uDust * 0.75;
      diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.60, 0.40, 0.215 ), clamp( dst, 0.0, 0.85 ) );`}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( roughnessFactor, 0.97, clamp( dst, 0.0, 1.0 ) );');
  };
  m.customProgramCacheKey = () => 'w' + mode;
  return m;
}

const std = (o, set) => new THREE.MeshStandardMaterial(set ? { map: T$2[set].map, normalMap: T$2[set].normalMap, roughnessMap: T$2[set].orm, metalnessMap: T$2[set].orm, roughness: 1, metalness: 1, vertexColors: true, ...o } : { vertexColors: true, ...o });
const DUST = { stucco: 1, concrete: 0.9, metal: 0.7, wood: 0.7, corr: 0.35, clay: 0.25, steel: 0.4, rock: 0.5, pave: 0.45, asphalt: 0, floor: 0.2 };
const make = {
  sand: () => weather(std({ normalScale: new THREE.Vector2(1.15, 1.15), polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 6 }, 'sand'), 0, 'ground'),
  bitume: () => weather(std({}, 'asphalt'), 0, 'ground'),
  drift: () => weather(std({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }, 'sand'), 0, 'drift'),
  paint: () => weather(std({ transparent: true, depthWrite: false, roughness: 0.75, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 0, 'paint'),
  ao: () => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }),
  flat: () => std({ roughness: 0.72, metalness: 0 }),
  gloss: () => std({ roughness: 0.24, metalness: 0.12 }),
  glass: () => std({ roughness: 0.04, metalness: 0.92, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }),
  verre: () => std({ roughness: 0.06, metalness: 0.5, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }),
  tole: () => weather(std({ roughness: 0.46, metalness: 0.35, normalMap: T$2.corr.normalMap, normalScale: new THREE.Vector2(0.9, 0.9) }), 0.4),
  laque: () => weather(std({ roughness: 0.5, metalness: 0.25 }), 0.32),
  laqueI: () => std({ roughness: 0.5, metalness: 0.1 }),
  vitrine: () => std({ roughness: 0.04, metalness: 0.9, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }),
  cire: () => std({ roughness: 0.3, metalness: 0.05, map: T$2.plaster.map }),
  glow: () => new THREE.MeshBasicMaterial({ vertexColors: true }),
  atlas: () => new THREE.MeshStandardMaterial({ map: atlasTex, vertexColors: true, roughness: 0.55, metalness: 0 }),
  miroir: () => std({ roughness: 0.16, metalness: 0.7 }),
  inox: () => std({ roughness: 0.4, metalness: 0.38 }),
  rayon: () => new THREE.MeshStandardMaterial({ map: H2$2.tex, vertexColors: true, roughness: 0.5, metalness: 0 }),
  rayonGlow: () => new THREE.MeshBasicMaterial({ map: H2$2.tex, vertexColors: true }),
  ceil: () => std({ emissive: '#ffe8cc', emissiveIntensity: 0.2 }, 'plaster'),
  metalI: () => std({ roughness: 0.55, metalness: 0.1, map: T$2.plaster.map, normalMap: T$2.plaster.normalMap, normalScale: new THREE.Vector2(0.35, 0.35) }),
  atlasGlow: () => new THREE.MeshBasicMaterial({ map: atlasTex, vertexColors: true })
};
const ENV = 1, STRONG = { cire: 0.9, vitrine: 1.5, glass: 1.5, gloss: 1.1, steel: 1.1 };

function M(name) {
  if (store[name]) return store[name]; if (name.includes('#')) return M(name.split('#')[0]);
  const int = name.endsWith('I'), b = int ? name.slice(0, -1) : name;
  let m = make[name] ? make[name]() : make[b] && !(int && T$2[b]) ? make[b]() : T$2[b] ? (int ? std({}, b) : weather(std({}, b), DUST[b] ?? 0.4)) : null;
  if (!m) throw new Error('mat ' + name);
  if (m.isMeshStandardMaterial) { m.envMap = STRONG[b] ? env2 || env : env; m.envMapIntensity = (STRONG[b] || ENV) * (int ? 0.42 * CLR : 1); }
  if (int && m.isMeshStandardMaterial && !Object.hasOwn(m, 'onBeforeCompile')) m.onBeforeCompile = ambiant;
  m.name = name; m.userData.b = b;
  return store[name] = m;
}
const AMB = { value: new THREE.Color(0, 0, 0) }, ambiant = s => { s.uniforms.uAmb = AMB; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uAmb;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uAmb;'); };
let CLR = 1; function clarte(k, a = 0) { AMB.value.setRGB(a, a * 0.94, a * 0.86); if (k === CLR) return; for (const [n, m] of Object.entries(store)) if (n.endsWith('I') && m.isMeshStandardMaterial) m.envMapIntensity *= k / CLR; if (store.ceil) store.ceil.emissiveIntensity = Math.min(0.86, 0.2 * k); CLR = k; }
async function initMaterials(progress) { T$2 = await buildTextures(progress); U$1.uMacro.value = T$2.macro; return T$2; }
function setEnv(e, strong) {
  if (strong) env2 = e; else env = e;
  for (const m of Object.values(store)) if (m.isMeshStandardMaterial && (!!STRONG[m.userData.b] === !!strong || !strong)) { m.envMap = e; m.needsUpdate = true; }
}
const lit = (o, k = 1) => { const m = new THREE.MeshStandardMaterial(o); m.envMap = env; m.envMapIntensity = k; return m; };
const weathered = (m, d, mode) => weather(m, d, mode);
const addMat = (n, m, k = 1, e = env2 || env) => { m.name = n; m.userData.b = n; if (m.isMeshStandardMaterial) { m.envMap = e; m.envMapIntensity = k; } return store[n] = m; };
const CAB = { uSunL: { value: new THREE.Vector3(0, 1, 0) }, uSunK: { value: 1 } };
const LP = s => { s.uniforms.uMacro = U$1.uMacro; Object.assign(s.uniforms, CAB); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 lp; varying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL = lp;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; uniform sampler2D uMacro; uniform vec3 uSunL; uniform float uSunK;'); };
function carMats() {
  const dusty = (m, a, b, k, up) => { m.onBeforeCompile = s => { LP(s); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    float nq = texture2D( uMacro, vec2( vL.x + vL.z * 0.7, vL.y * 1.4 ) * 0.42 ).g, nr = texture2D( uMacro, vec2( vL.x - vL.z, vL.y ) * 1.9 ).g;
    float dst = clamp( smoothstep( ${b.toFixed(2)}, ${a.toFixed(2)}, vL.y - ( nq - 0.5 ) * 0.62 ) * ( 0.45 + nr * 0.6 ) * ${k.toFixed(2)} + ${up.toFixed(2)} * nq * nr * 2.0, 0.0, 0.88 );
    diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.52, 0.35, 0.19 ), dst );`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( roughnessFactor, 0.96, dst );').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= 1.0 - dst;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= 1.0 - dst;\n#endif'); }; m.customProgramCacheKey = () => 'car' + a + b + k + up; return m; };
  const cab = m => { m.onBeforeCompile = s => { LP(s); s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', `
    vec3 sl = uSunL, iv = 1.0 / ( abs( sl ) + 1e-4 ), te = vec3( sl.x > 0.0 ? 0.96 - vL.x : vL.x + 0.95, 1.79 - vL.y, sl.z > 0.0 ? 0.88 - vL.z : vL.z + 0.88 ) * iv;
    float tm = min( te.x, min( te.y, te.z ) ); vec3 qx = vL + sl * max( tm, 0.0 ); float cb = smoothstep( 1.13, 1.18, qx.y );
    if ( te.y <= tm + 1e-4 ) cb = smoothstep( 0.22, 0.29, qx.x );
    else if ( te.z <= tm + 1e-4 ) cb *= ( 1.0 - smoothstep( 1.72, 1.78, qx.y ) ) * smoothstep( 0.04, 0.08, abs( qx.x + 0.115 ) ) * ( qx.x < 0.0 ? smoothstep( -0.9, -0.84, qx.x ) : 1.0 );
    else if ( sl.x < 0.0 ) cb *= smoothstep( 1.2, 1.25, qx.y ) * ( 1.0 - smoothstep( 0.6, 0.68, abs( qx.z ) ) );
    cb *= uSunK * step( 0.0, sl.y );
    ` + THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= cb;')); }; m.customProgramCacheKey = () => 'cab'; return m; };
  const P = T$2.plaster, n = v => new THREE.Vector2(v, v);
  addMat('carPaint', dusty(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.45, clearcoat: 1, clearcoatRoughness: 0.07 }), 0.4, 0.86, 0.6, 0.07), 1.15);
  addMat('carPlast', dusty(std({ roughness: 0.78, metalness: 0, normalMap: P.normalMap, normalScale: n(0.9) }), 0.35, 0.8, 0.5, 0.06), 0.9);
  addMat('carRub', dusty(std({ roughness: 0.94, metalness: 0, normalMap: P.normalMap, normalScale: n(0.6) }), 0.5, 0.52, 0, 0.3), 0.7);
  addMat('carAlloy', std({ roughness: 0.3, metalness: 0.95 }), 1.1);
  addMat('carMir', std({ roughness: 0.03, metalness: 1 }), 1.25);
  addMat('carGlass', std({ roughness: 0.04, metalness: 0.85, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide }), 1.4);
  addMat('carInt', cab(std({ roughness: 0.74, metalness: 0, normalMap: P.normalMap, normalScale: n(0.8) })), 1.15, env);
  addMat('carSeat', cab(std({ map: T$2.fabric.map, normalMap: T$2.fabric.normalMap, roughness: 0.92, metalness: 0 })), 1.05, env);
  addMat('lamps', new THREE.MeshBasicMaterial({ vertexColors: true }));
}
const macroTex = () => U$1.uMacro.value;

const NOCAST = new Set(['mbS0', 'mbS1', 'entA', 'entG', 'entS', 'immoGlow', 'encreG', 'barG', 'panneau', 'autGlow', 'vetGlow', 'glass', 'verre', 'vitrine', 'glow', 'paint', 'ao', 'drift', 'atlas', 'atlasGlow', 'rayon', 'rayonGlow', 'asphalt', 'bitume', 'pave', 'sand', 'ceil', 'herbe']), RGBA = new Set(['drift', 'ao', 'paint']);
const NEUTRAL = new Set(['mb0', 'mb1', 'mb2', 'mbS0', 'mbS1', 'entA', 'entG', 'entS', 'immo', 'immoGlow', 'encreA', 'encreG', 'briqueI', 'barA', 'barG', 'billard', 'pierreI', 'autGlow', 'vet', 'vetGlow', 'glass', 'verre', 'vitrine', 'glow', 'atlasGlow', 'rayonGlow', 'gloss', 'ceil', 'miroir']);
const C$3 = new THREE.Color(), v = new THREE.Vector3(), n3 = new THREE.Matrix3(), E = new THREE.Euler(), Q$2 = new THREE.Quaternion(), ONE = new THREE.Vector3(1, 1, 1);
const CORN = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const mat4 = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), Q$2.setFromEuler(E.set(rx, ry, rz)), ONE);

const flags = (m, q, cast) => { const k = q.split('#')[0], base = k.replace(/I$/, ''); m.castShadow = cast && k === q && !k.endsWith('I') && !NOCAST.has(base); m.receiveShadow = base !== 'ao' && base !== 'glow'; m.userData.int = k !== q || k.endsWith('I') || base === 'ceil'; m.renderOrder = { ao: 3, drift: 2, paint: 1, glass: 5, verre: 5, vitrine: 5 }[base] || 0; };

class Kit {
  constructor() { this.g = {}; this.col = []; this.int = false; this.z = ''; this.al = null; this.T = new THREE.Matrix4(); }
  at(x, y, z, ry, fn) { const p = this.T; this.T = p.clone().multiply(mat4(x, y, z, 0, ry, 0)); fn(this); this.T = p; return this; }
  inside(fn) { const p = this.int; this.int = true; fn(this); this.int = p; return this; }
  pt(x, y, z) { return new THREE.Vector3(x, y, z).applyMatrix4(this.T); }
  push(mat, P, Nn, UV, I, c = '#fff', m, alpha) {
    mat = this.al?.[mat] || mat;
    const key = (this.int && !NEUTRAL.has(mat) ? mat + 'I' : mat) + this.z, b = this.g[key] ||= { p: [], n: [], u: [], c: [], i: [] }, o = b.p.length / 3, X = m ? this.T.clone().multiply(m) : this.T;
    n3.getNormalMatrix(X); C$3.set(c);
    for (let i = 0; i < P.length; i += 3) {
      v.set(P[i], P[i + 1], P[i + 2]).applyMatrix4(X); b.p.push(v.x, v.y, v.z);
      v.set(Nn[i], Nn[i + 1], Nn[i + 2]).applyMatrix3(n3).normalize(); b.n.push(v.x, v.y, v.z);
      b.c.push(C$3.r * this.gain(mat), C$3.g * this.gain(mat), C$3.b * this.gain(mat)); if (RGBA.has(mat)) b.c.push(alpha ? alpha[i / 3] : 1);
    }
    for (const u of UV) b.u.push(u);
    for (const i of I) b.i.push(i + o);
  }
  gain(mat) { return mat === 'glow' ? 3.2 : mat === 'atlasGlow' || mat === 'rayonGlow' ? 1.7 : mat === 'vetGlow' || mat === 'autGlow' || mat === 'immoGlow' || mat === 'encreG' || mat === 'barG' || mat === 'entG' ? 1.35 : 1; }
  box(mat, x, y, z, w, h, d, c, o = {}) {
    if (Kit.simple && o.b) o = { ...o, b: 0 };
    const H = [w / 2, h / 2, d / 2], ctr = [x, y + h / 2, z], rot = o.rx || o.ry || o.rz, b = Math.min(o.b || 0, ...H.map(e => e * 0.98)), t = TILE[mat] || 1, P = [], Nn = [], UV = [], I = [];
    const off = rot ? [0, 0, 0] : ctr, ext = [w, h, d];
    for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
      const b1 = (a + 1) % 3, b2 = (a + 2) % 3, k = P.length / 3; let ua = a === 0 ? 2 : 0, va = a === 1 ? 2 : 1;
      if ((mat === 'wood') && ext[ua] > ext[va]) [ua, va] = [va, ua];
      CORN.forEach(([su, sv]) => {
        const p = [0, 0, 0], n = [0, 0, 0]; p[a] = s * H[a]; p[b1] = su * (H[b1] - b); p[b2] = sv * (H[b2] - b); n[a] = s; P.push(...p); Nn.push(...n);
        if (o.slot) { const S = o.faces && !o.faces.includes(a) ? (o.side || WHITE) : o.slot, fu = (a === 0 ? -s * p[2] : a === 2 ? s * p[0] : p[0]) / ext[ua] + 0.5, fv = p[va] / ext[va] + 0.5; UV.push(S.u0 + (S.u1 - S.u0) * fu, S.v0 + (S.v1 - S.v0) * fv); }
        else UV.push((p[ua] + off[ua]) / t, (p[va] + off[va]) / t);
      });
      s > 0 ? I.push(k, k + 1, k + 2, k, k + 2, k + 3) : I.push(k, k + 2, k + 1, k, k + 3, k + 2);
    }
    if (b > 0) {
      const id = (a, sg) => { const su = sg[(a + 1) % 3], sv = sg[(a + 2) % 3]; return (a * 2 + (sg[a] > 0 ? 1 : 0)) * 4 + (sv < 0 ? (su < 0 ? 0 : 1) : (su < 0 ? 3 : 2)); };
      const tri = (i, j, k, nn) => {
        const g = q => [P[q * 3], P[q * 3 + 1], P[q * 3 + 2]], A = g(i), B = g(j), D = g(k), e = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], f = [D[0] - A[0], D[1] - A[1], D[2] - A[2]];
        const r = (e[1] * f[2] - e[2] * f[1]) * nn[0] + (e[2] * f[0] - e[0] * f[2]) * nn[1] + (e[0] * f[1] - e[1] * f[0]) * nn[2];
        r > 0 ? I.push(i, j, k) : I.push(i, k, j);
      };
      for (let a = 0; a < 3; a++) {
        const c1 = (a + 1) % 3, e = (a + 2) % 3;
        for (const sa of [-1, 1]) for (const sc of [-1, 1]) {
          const S = se => { const q = [0, 0, 0]; q[a] = sa; q[c1] = sc; q[e] = se; return q; }, nn = [0, 0, 0]; nn[a] = sa; nn[c1] = sc;
          const A = id(a, S(-1)), B = id(a, S(1)), D = id(c1, S(1)), F = id(c1, S(-1)); tri(A, B, D, nn); tri(A, D, F, nn);
        }
      }
      for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) { const q = [i, j, k]; tri(id(0, q), id(1, q), id(2, q), q); }
    }
    this.push(mat, P, Nn, UV, I, c, mat4(...ctr, o.rx, o.ry, o.rz));
    if (o.s) this.solid(x, y, z, w, h, d, o);
    return this;
  }
  geo(mat, g, c, o = {}) {
    const p = g.attributes.position.array, n = g.attributes.normal.array, u = g.attributes.uv?.array, t = TILE[mat] || 1, UV = [];
    if (o.slot) { const S = o.slot; for (let i = 0; i < u.length; i += 2) UV.push(S.u0 + (S.u1 - S.u0) * u[i], S.v0 + (S.v1 - S.v0) * u[i + 1]); }
    else if (o.uv && u) for (let i = 0; i < u.length; i += 2) UV.push(u[i] * o.uv[0] / t, u[i + 1] * o.uv[1] / t);
    else for (let i = 0; i < p.length; i += 3) { const a = Math.abs(n[i]), b = Math.abs(n[i + 1]), d = Math.abs(n[i + 2]); a > b && a > d ? UV.push(p[i + 2] / t, p[i + 1] / t) : b > d ? UV.push(p[i] / t, p[i + 2] / t) : UV.push(p[i] / t, p[i + 1] / t); }
    this.push(mat, p, n, UV, g.index ? g.index.array : [...Array(p.length / 3).keys()], c, mat4(o.x || 0, o.y || 0, o.z || 0, o.rx, o.ry, o.rz));
    g.dispose(); return this;
  }
  cyl(mat, x, y, z, r0, r1, h, seg, c, o = {}) {
    this.geo(mat, new THREE.CylinderGeometry(r1, r0, h, seg, 1, !!o.open), c, { uv: [Math.PI * 2 * r0, h], x, y: y + h / 2, z, ...o });
    if (o.s) this.solid(x, y, z, r0 * 2, h, r0 * 2, o); return this;
  }
  quad(mat, p, c, o = {}) {
    const q = p.map(a => new THREE.Vector3(...a)), e = q[1].clone().sub(q[0]), f = q[q.length - 1].clone().sub(q[0]), n = e.clone().cross(f).normalize(), t = TILE[mat] || 1, ud = e.clone().normalize(), vd = n.clone().cross(ud), S = o.slot, UV = [], uv01 = [[0, 0], [1, 0], [1, 1], [0, 1]];
    q.forEach((a, i) => { if (S) UV.push(S.u0 + (S.u1 - S.u0) * uv01[i][0], S.v0 + (S.v1 - S.v0) * uv01[i][1]); else { const r = o.abs ? a : a.clone().sub(q[0]); o.abs ? UV.push(r.x / t, r.z / t) : UV.push(r.dot(ud) / t, r.dot(vd) / t); } });
    this.push(mat, q.flatMap(a => [a.x, a.y, a.z]), q.flatMap(() => [n.x, n.y, n.z]), UV, q.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3], c, null, o.a); return this;
  }
  panel(mat, x, y, z, w, h, ry, slot, c = '#fff') { return this.at(x, y, z, ry, () => this.quad(mat, [[-w / 2, 0, 0], [w / 2, 0, 0], [w / 2, h, 0], [-w / 2, h, 0]], c, { slot })); }
  solid(x, y, z, w, h, d, o = {}) {
    const B = new THREE.Box3(); for (const i of [-1, 1]) for (const j of [0, 1]) for (const k of [-1, 1]) B.expandByPoint(v.set(x + i * w / 2, y + j * h, z + k * d / 2).applyMatrix4(this.T));
    const c = { x0: B.min.x, x1: B.max.x, y0: B.min.y, y1: B.max.y, z0: B.min.z, z1: B.max.z, ray: o.ray !== false, on: true, kind: o.kind || 'dur', hard: !!o.hard }; this.col.push(c); return c;
  }
  meshes(cast = true) {
    return Object.entries(this.g).map(([k, b]) => {
      const g = new THREE.BufferGeometry(), base = k.split('#')[0].replace(/I$/, ''), cs = RGBA.has(base) ? 4 : 3;
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, cs)); g.setIndex(b.i); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, M(k)); m.name = k; flags(m, k, cast);
      return m;
    });
  }
  group(cast) { const g = new THREE.Group(); g.add(...this.meshes(cast)); return g; }
}

const GL = {
  A: [[[0, 0], [0, 0.72], [0.2, 1], [0.38, 1], [0.58, 0.72], [0.58, 0]], [[0, 0.4], [0.58, 0.4]]],
  E: [[[0.54, 1], [0, 1], [0, 0], [0.54, 0]], [[0, 0.52], [0.44, 0.52]]],
  G: [[[0.57, 0.86], [0.44, 1], [0.13, 1], [0, 0.86], [0, 0.14], [0.13, 0], [0.44, 0], [0.57, 0.14], [0.57, 0.46], [0.32, 0.46]]],
  I: [[[0, 0], [0, 1]]],
  L: [[[0, 1], [0, 0], [0.5, 0]]],
  M: [[[0, 0], [0, 1], [0.1, 1], [0.39, 0.42], [0.68, 1], [0.78, 1], [0.78, 0]]],
  N: [[[0, 0], [0, 1]], [[0.05, 0.94], [0.67, 0.06]], [[0.72, 0], [0.72, 1]]],
  O: [[[0.29, 0], [0.13, 0], [0, 0.14], [0, 0.86], [0.13, 1], [0.45, 1], [0.58, 0.86], [0.58, 0.14], [0.45, 0], [0.29, 0]]],
  P: [[[0, 0], [0, 1], [0.43, 1], [0.56, 0.87], [0.56, 0.59], [0.43, 0.46], [0, 0.46]]],
  R: [[[0, 0], [0, 1], [0.43, 1], [0.56, 0.87], [0.56, 0.59], [0.43, 0.46], [0, 0.46]], [[0.28, 0.46], [0.56, 0]]],
  S: [[[0.57, 0.86], [0.44, 1], [0.13, 1], [0, 0.87], [0, 0.65], [0.13, 0.52], [0.44, 0.49], [0.57, 0.36], [0.57, 0.14], [0.44, 0], [0.13, 0], [0, 0.14]]],
  T: [[[0, 1], [0.58, 1]], [[0.29, 1], [0.29, 0]]],
  U: [[[0, 1], [0, 0.14], [0.13, 0], [0.45, 0], [0.58, 0.14], [0.58, 1]]]
};
GL.D = [[[0, 0], [0, 1], [0.38, 1], [0.57, 0.8], [0.57, 0.2], [0.38, 0], [0, 0]]];
GL.H = [[[0, 0], [0, 1]], [[0, 0.52], [0.58, 0.52]], [[0.58, 0], [0.58, 1]]];
GL.Y = [[[0, 1], [0.3, 0.48], [0.6, 1]], [[0.3, 0.48], [0.3, 0]]];
GL.V = [[[0, 1], [0.31, 0], [0.62, 1]]];
GL.C = [[[0.57, 0.84], [0.44, 1], [0.13, 1], [0, 0.86], [0, 0.14], [0.13, 0], [0.44, 0], [0.57, 0.16]]];
GL.Q = [...GL.O, [[0.34, 0.26], [0.62, -0.06]]];
GL[8] = [[[0.15, 0.54], [0.02, 0.66], [0.02, 0.88], [0.15, 1], [0.43, 1], [0.56, 0.88], [0.56, 0.66], [0.43, 0.54], [0.15, 0.54], [0, 0.4], [0, 0.13], [0.14, 0], [0.44, 0], [0.58, 0.13], [0.58, 0.4], [0.43, 0.54]]];
GL[0] = [[[0.14, 0], [0, 0.14], [0, 0.86], [0.14, 1], [0.42, 1], [0.56, 0.86], [0.56, 0.14], [0.42, 0], [0.14, 0]]];
GL['—'] = [[[0, 0.48], [0.62, 0.48]]];
GL['&'] = [[[0.66, 0], [0.14, 0.66], [0.12, 0.86], [0.24, 1], [0.38, 1], [0.48, 0.86], [0.44, 0.7], [0.08, 0.38], [0, 0.22], [0.08, 0.05], [0.24, 0], [0.42, 0.06], [0.62, 0.38]]];
GL.B = [[[0.38, 0.52], [0, 0.52], [0, 1], [0.38, 1], [0.53, 0.88], [0.53, 0.64], [0.38, 0.52], [0.43, 0.52], [0.58, 0.38], [0.58, 0.13], [0.43, 0], [0, 0], [0, 0.52]]];
GL['È'] = [...GL.E, [[0.18, 1.36], [0.36, 1.22]]];
GL['Ô'] = [...GL.O, [[0.13, 1.18], [0.29, 1.33], [0.45, 1.18]]];
GL['É'] = [...GL.E, [[0.2, 1.22], [0.38, 1.36]]];
function letters(k, mat, str, x, y, z, size, depth, c, th = 0.17) {
  if (Kit.simple) return 0;
  const W = ch => Math.max(...(GL[ch] || [[[0.4, 0]]]).flat().map(p => p[0])), gap = th + 0.16, tot = [...str].reduce((s, ch) => s + W(ch) + gap, -gap); let cx = -tot / 2;
  for (const ch of str) {
    for (const l of GL[ch] || []) {
      const n = l.length, a = [], b = [];
      for (let i = 0; i < n; i++) {
        const d = (p, q) => { const x = q[0] - p[0], y = q[1] - p[1], m = Math.hypot(x, y); return [x / m, y / m]; }, d0 = i ? d(l[i - 1], l[i]) : d(l[0], l[1]), d1 = i < n - 1 ? d(l[i], l[i + 1]) : d0;
        let nx = -(d0[1] + d1[1]), ny = d0[0] + d1[0]; const m = Math.hypot(nx, ny); nx /= m; ny /= m; const s = Math.min(th / 2 / Math.max(0.35, nx * -d0[1] + ny * d0[0]), th * 0.9), ex = i === 0 ? -d0[0] * th / 2 : i === n - 1 ? d0[0] * th / 2 : 0, ey = i === 0 ? -d0[1] * th / 2 : i === n - 1 ? d0[1] * th / 2 : 0;
        a.push([l[i][0] + nx * s + ex, l[i][1] + ny * s + ey]); b.push([l[i][0] - nx * s + ex, l[i][1] - ny * s + ey]);
      }
      const sh = new THREE.Shape([...a, ...b.reverse()].map(p => new THREE.Vector2(p[0] * size, p[1] * size)));
      k.geo(mat, new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelSize: size * 0.012, bevelThickness: size * 0.012, bevelSegments: 1 }), c, { x: x + cx * size, y, z });
    }
    cx += W(ch) + gap;
  }
  return tot * size;
}

/* Clipper 6.4.2 - Copyright Angus Johnson 2010-2017, JavaScript version by Timo - Boost Software License 1.0 (http://www.boost.org/LICENSE_1_0.txt) - JSBN Copyright (c) 2005 Tom Wu, BSD */
const module$1={exports:{}};const self={};
!function(){"use strict";var t,e={version:"6.4.2.2",use_lines:!0,use_xyz:!1},i=!1;if("undefined"!=typeof module$1&&module$1.exports?(module$1.exports=e,i=!0):("function"==typeof define&&define.amd&&define(e),"undefined"!=typeof document?window.ClipperLib=e:self.ClipperLib=e),i){n="chrome";t="Netscape";}else {var n=navigator.userAgent.toString().toLowerCase();t=navigator.appName;}var o,r={};-1!=n.indexOf("chrome")&&-1==n.indexOf("chromium")?r.chrome=1:r.chrome=0,-1!=n.indexOf("chromium")?r.chromium=1:r.chromium=0,-1!=n.indexOf("safari")&&-1==n.indexOf("chrome")&&-1==n.indexOf("chromium")?r.safari=1:r.safari=0,-1!=n.indexOf("firefox")?r.firefox=1:r.firefox=0,-1!=n.indexOf("firefox/17")?r.firefox17=1:r.firefox17=0,-1!=n.indexOf("firefox/15")?r.firefox15=1:r.firefox15=0,-1!=n.indexOf("firefox/3")?r.firefox3=1:r.firefox3=0,-1!=n.indexOf("opera")?r.opera=1:r.opera=0,-1!=n.indexOf("msie 10")?r.msie10=1:r.msie10=0,-1!=n.indexOf("msie 9")?r.msie9=1:r.msie9=0,-1!=n.indexOf("msie 8")?r.msie8=1:r.msie8=0,-1!=n.indexOf("msie 7")?r.msie7=1:r.msie7=0,-1!=n.indexOf("msie ")?r.msie=1:r.msie=0,e.biginteger_used=null;function s(t,i,n){e.biginteger_used=1,null!=t&&("number"==typeof t&&void 0===i?this.fromInt(t):"number"==typeof t?this.fromNumber(t,i,n):null==i&&"string"!=typeof t?this.fromString(t,256):this.fromString(t,i));}function l(){return new s(null,void 0,void 0)}"Microsoft Internet Explorer"==t?(s.prototype.am=function(t,e,i,n,o,r){for(var s=32767&e,l=e>>15;--r>=0;){var p=32767&this[t],u=this[t++]>>15,h=l*p+u*s;o=((p=s*p+((32767&h)<<15)+i[n]+(1073741823&o))>>>30)+(h>>>15)+l*u+(o>>>30),i[n++]=1073741823&p;}return o},o=30):"Netscape"!=t?(s.prototype.am=function(t,e,i,n,o,r){for(;--r>=0;){var s=e*this[t++]+i[n]+o;o=Math.floor(s/67108864),i[n++]=67108863&s;}return o},o=26):(s.prototype.am=function(t,e,i,n,o,r){for(var s=16383&e,l=e>>14;--r>=0;){var p=16383&this[t],u=this[t++]>>14,h=l*p+u*s;o=((p=s*p+((16383&h)<<14)+i[n]+o)>>28)+(h>>14)+l*u,i[n++]=268435455&p;}return o},o=28),s.prototype.DB=o,s.prototype.DM=(1<<o)-1,s.prototype.DV=1<<o;s.prototype.FV=Math.pow(2,52),s.prototype.F1=52-o,s.prototype.F2=2*o-52;var p,u,h=new Array;for(p="0".charCodeAt(0),u=0;u<=9;++u)h[p++]=u;for(p="a".charCodeAt(0),u=10;u<36;++u)h[p++]=u;for(p="A".charCodeAt(0),u=10;u<36;++u)h[p++]=u;function a(t){return "0123456789abcdefghijklmnopqrstuvwxyz".charAt(t)}function f(t,e){var i=h[t.charCodeAt(e)];return null==i?-1:i}function d(t){var e=l();return e.fromInt(t),e}function P(t){var e,i=1;return 0!=(e=t>>>16)&&(t=e,i+=16),0!=(e=t>>8)&&(t=e,i+=8),0!=(e=t>>4)&&(t=e,i+=4),0!=(e=t>>2)&&(t=e,i+=2),0!=(e=t>>1)&&(t=e,i+=1),i}function m(t){this.m=t;}function y(t){this.m=t,this.mp=t.invDigit(),this.mpl=32767&this.mp,this.mph=this.mp>>15,this.um=(1<<t.DB-15)-1,this.mt2=2*t.t;}function c(t,e){return t&e}function v(t,e){return t|e}function C(t,e){return t^e}function I(t,e){return t&~e}function x(t){if(0==t)return -1;var e=0;return 65535&t||(t>>=16,e+=16),255&t||(t>>=8,e+=8),15&t||(t>>=4,e+=4),3&t||(t>>=2,e+=2),1&t||++e,e}function _(t){for(var e=0;0!=t;)t&=t-1,++e;return e}function L(){}function E(t){return t}function T(t){this.r2=l(),this.q3=l(),s.ONE.dlShiftTo(2*t.t,this.r2),this.mu=this.r2.divide(t),this.m=t;}m.prototype.convert=function(t){return t.s<0||t.compareTo(this.m)>=0?t.mod(this.m):t},m.prototype.revert=function(t){return t},m.prototype.reduce=function(t){t.divRemTo(this.m,null,t);},m.prototype.mulTo=function(t,e,i){t.multiplyTo(e,i),this.reduce(i);},m.prototype.sqrTo=function(t,e){t.squareTo(e),this.reduce(e);},y.prototype.convert=function(t){var e=l();return t.abs().dlShiftTo(this.m.t,e),e.divRemTo(this.m,null,e),t.s<0&&e.compareTo(s.ZERO)>0&&this.m.subTo(e,e),e},y.prototype.revert=function(t){var e=l();return t.copyTo(e),this.reduce(e),e},y.prototype.reduce=function(t){for(;t.t<=this.mt2;)t[t.t++]=0;for(var e=0;e<this.m.t;++e){var i=32767&t[e],n=i*this.mpl+((i*this.mph+(t[e]>>15)*this.mpl&this.um)<<15)&t.DM;for(t[i=e+this.m.t]+=this.m.am(0,n,t,e,0,this.m.t);t[i]>=t.DV;)t[i]-=t.DV,t[++i]++;}t.clamp(),t.drShiftTo(this.m.t,t),t.compareTo(this.m)>=0&&t.subTo(this.m,t);},y.prototype.mulTo=function(t,e,i){t.multiplyTo(e,i),this.reduce(i);},y.prototype.sqrTo=function(t,e){t.squareTo(e),this.reduce(e);},s.prototype.copyTo=function(t){for(var e=this.t-1;e>=0;--e)t[e]=this[e];t.t=this.t,t.s=this.s;},s.prototype.fromInt=function(t){this.t=1,this.s=t<0?-1:0,t>0?this[0]=t:t<-1?this[0]=t+this.DV:this.t=0;},s.prototype.fromString=function(t,e){var i;if(16==e)i=4;else if(8==e)i=3;else if(256==e)i=8;else if(2==e)i=1;else if(32==e)i=5;else {if(4!=e)return void this.fromRadix(t,e);i=2;}this.t=0,this.s=0;for(var n=t.length,o=!1,r=0;--n>=0;){var l=8==i?255&t[n]:f(t,n);l<0?"-"==t.charAt(n)&&(o=!0):(o=!1,0==r?this[this.t++]=l:r+i>this.DB?(this[this.t-1]|=(l&(1<<this.DB-r)-1)<<r,this[this.t++]=l>>this.DB-r):this[this.t-1]|=l<<r,(r+=i)>=this.DB&&(r-=this.DB));}8==i&&128&t[0]&&(this.s=-1,r>0&&(this[this.t-1]|=(1<<this.DB-r)-1<<r)),this.clamp(),o&&s.ZERO.subTo(this,this);},s.prototype.clamp=function(){for(var t=this.s&this.DM;this.t>0&&this[this.t-1]==t;)--this.t;},s.prototype.dlShiftTo=function(t,e){var i;for(i=this.t-1;i>=0;--i)e[i+t]=this[i];for(i=t-1;i>=0;--i)e[i]=0;e.t=this.t+t,e.s=this.s;},s.prototype.drShiftTo=function(t,e){for(var i=t;i<this.t;++i)e[i-t]=this[i];e.t=Math.max(this.t-t,0),e.s=this.s;},s.prototype.lShiftTo=function(t,e){var i,n=t%this.DB,o=this.DB-n,r=(1<<o)-1,s=Math.floor(t/this.DB),l=this.s<<n&this.DM;for(i=this.t-1;i>=0;--i)e[i+s+1]=this[i]>>o|l,l=(this[i]&r)<<n;for(i=s-1;i>=0;--i)e[i]=0;e[s]=l,e.t=this.t+s+1,e.s=this.s,e.clamp();},s.prototype.rShiftTo=function(t,e){e.s=this.s;var i=Math.floor(t/this.DB);if(i>=this.t)e.t=0;else {var n=t%this.DB,o=this.DB-n,r=(1<<n)-1;e[0]=this[i]>>n;for(var s=i+1;s<this.t;++s)e[s-i-1]|=(this[s]&r)<<o,e[s-i]=this[s]>>n;n>0&&(e[this.t-i-1]|=(this.s&r)<<o),e.t=this.t-i,e.clamp();}},s.prototype.subTo=function(t,e){for(var i=0,n=0,o=Math.min(t.t,this.t);i<o;)n+=this[i]-t[i],e[i++]=n&this.DM,n>>=this.DB;if(t.t<this.t){for(n-=t.s;i<this.t;)n+=this[i],e[i++]=n&this.DM,n>>=this.DB;n+=this.s;}else {for(n+=this.s;i<t.t;)n-=t[i],e[i++]=n&this.DM,n>>=this.DB;n-=t.s;}e.s=n<0?-1:0,n<-1?e[i++]=this.DV+n:n>0&&(e[i++]=n),e.t=i,e.clamp();},s.prototype.multiplyTo=function(t,e){var i=this.abs(),n=t.abs(),o=i.t;for(e.t=o+n.t;--o>=0;)e[o]=0;for(o=0;o<n.t;++o)e[o+i.t]=i.am(0,n[o],e,o,0,i.t);e.s=0,e.clamp(),this.s!=t.s&&s.ZERO.subTo(e,e);},s.prototype.squareTo=function(t){for(var e=this.abs(),i=t.t=2*e.t;--i>=0;)t[i]=0;for(i=0;i<e.t-1;++i){var n=e.am(i,e[i],t,2*i,0,1);(t[i+e.t]+=e.am(i+1,2*e[i],t,2*i+1,n,e.t-i-1))>=e.DV&&(t[i+e.t]-=e.DV,t[i+e.t+1]=1);}t.t>0&&(t[t.t-1]+=e.am(i,e[i],t,2*i,0,1)),t.s=0,t.clamp();},s.prototype.divRemTo=function(t,e,i){var n=t.abs();if(!(n.t<=0)){var o=this.abs();if(o.t<n.t)return null!=e&&e.fromInt(0),void(null!=i&&this.copyTo(i));null==i&&(i=l());var r=l(),p=this.s,u=t.s,h=this.DB-P(n[n.t-1]);h>0?(n.lShiftTo(h,r),o.lShiftTo(h,i)):(n.copyTo(r),o.copyTo(i));var a=r.t,f=r[a-1];if(0!=f){var d=f*(1<<this.F1)+(a>1?r[a-2]>>this.F2:0),m=this.FV/d,y=(1<<this.F1)/d,c=1<<this.F2,v=i.t,C=v-a,I=null==e?l():e;for(r.dlShiftTo(C,I),i.compareTo(I)>=0&&(i[i.t++]=1,i.subTo(I,i)),s.ONE.dlShiftTo(a,I),I.subTo(r,r);r.t<a;)r[r.t++]=0;for(;--C>=0;){var x=i[--v]==f?this.DM:Math.floor(i[v]*m+(i[v-1]+c)*y);if((i[v]+=r.am(0,x,i,C,0,a))<x)for(r.dlShiftTo(C,I),i.subTo(I,i);i[v]<--x;)i.subTo(I,i);}null!=e&&(i.drShiftTo(a,e),p!=u&&s.ZERO.subTo(e,e)),i.t=a,i.clamp(),h>0&&i.rShiftTo(h,i),p<0&&s.ZERO.subTo(i,i);}}},s.prototype.invDigit=function(){if(this.t<1)return 0;var t=this[0];if(!(1&t))return 0;var e=3&t;return (e=(e=(e=(e=e*(2-(15&t)*e)&15)*(2-(255&t)*e)&255)*(2-((65535&t)*e&65535))&65535)*(2-t*e%this.DV)%this.DV)>0?this.DV-e:-e},s.prototype.isEven=function(){return 0==(this.t>0?1&this[0]:this.s)},s.prototype.exp=function(t,e){if(t>4294967295||t<1)return s.ONE;var i=l(),n=l(),o=e.convert(this),r=P(t)-1;for(o.copyTo(i);--r>=0;)if(e.sqrTo(i,n),(t&1<<r)>0)e.mulTo(n,o,i);else {var p=i;i=n,n=p;}return e.revert(i)},s.prototype.toString=function(t){if(this.s<0)return "-"+this.negate().toString(t);var e;if(16==t)e=4;else if(8==t)e=3;else if(2==t)e=1;else if(32==t)e=5;else {if(4!=t)return this.toRadix(t);e=2;}var i,n=(1<<e)-1,o=!1,r="",s=this.t,l=this.DB-s*this.DB%e;if(s-- >0)for(l<this.DB&&(i=this[s]>>l)>0&&(o=!0,r=a(i));s>=0;)l<e?(i=(this[s]&(1<<l)-1)<<e-l,i|=this[--s]>>(l+=this.DB-e)):(i=this[s]>>(l-=e)&n,l<=0&&(l+=this.DB,--s)),i>0&&(o=!0),o&&(r+=a(i));return o?r:"0"},s.prototype.negate=function(){var t=l();return s.ZERO.subTo(this,t),t},s.prototype.abs=function(){return this.s<0?this.negate():this},s.prototype.compareTo=function(t){var e=this.s-t.s;if(0!=e)return e;var i=this.t;if(0!=(e=i-t.t))return this.s<0?-e:e;for(;--i>=0;)if(0!=(e=this[i]-t[i]))return e;return 0},s.prototype.bitLength=function(){return this.t<=0?0:this.DB*(this.t-1)+P(this[this.t-1]^this.s&this.DM)},s.prototype.mod=function(t){var e=l();return this.abs().divRemTo(t,null,e),this.s<0&&e.compareTo(s.ZERO)>0&&t.subTo(e,e),e},s.prototype.modPowInt=function(t,e){var i;return i=t<256||e.isEven()?new m(e):new y(e),this.exp(t,i)},s.ZERO=d(0),s.ONE=d(1),L.prototype.convert=E,L.prototype.revert=E,L.prototype.mulTo=function(t,e,i){t.multiplyTo(e,i);},L.prototype.sqrTo=function(t,e){t.squareTo(e);},T.prototype.convert=function(t){if(t.s<0||t.t>2*this.m.t)return t.mod(this.m);if(t.compareTo(this.m)<0)return t;var e=l();return t.copyTo(e),this.reduce(e),e},T.prototype.revert=function(t){return t},T.prototype.reduce=function(t){for(t.drShiftTo(this.m.t-1,this.r2),t.t>this.m.t+1&&(t.t=this.m.t+1,t.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);t.compareTo(this.r2)<0;)t.dAddOffset(1,this.m.t+1);for(t.subTo(this.r2,t);t.compareTo(this.m)>=0;)t.subTo(this.m,t);},T.prototype.mulTo=function(t,e,i){t.multiplyTo(e,i),this.reduce(i);},T.prototype.sqrTo=function(t,e){t.squareTo(e),this.reduce(e);};var g=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],X=(1<<26)/g[g.length-1];s.prototype.chunkSize=function(t){return Math.floor(Math.LN2*this.DB/Math.log(t))},s.prototype.toRadix=function(t){if(null==t&&(t=10),0==this.signum()||t<2||t>36)return "0";var e=this.chunkSize(t),i=Math.pow(t,e),n=d(i),o=l(),r=l(),s="";for(this.divRemTo(n,o,r);o.signum()>0;)s=(i+r.intValue()).toString(t).substr(1)+s,o.divRemTo(n,o,r);return r.intValue().toString(t)+s},s.prototype.fromRadix=function(t,e){this.fromInt(0),null==e&&(e=10);for(var i=this.chunkSize(e),n=Math.pow(e,i),o=!1,r=0,l=0,p=0;p<t.length;++p){var u=f(t,p);u<0?"-"==t.charAt(p)&&0==this.signum()&&(o=!0):(l=e*l+u,++r>=i&&(this.dMultiply(n),this.dAddOffset(l,0),r=0,l=0));}r>0&&(this.dMultiply(Math.pow(e,r)),this.dAddOffset(l,0)),o&&s.ZERO.subTo(this,this);},s.prototype.fromNumber=function(t,e,i){if("number"==typeof e)if(t<2)this.fromInt(1);else for(this.fromNumber(t,i),this.testBit(t-1)||this.bitwiseTo(s.ONE.shiftLeft(t-1),v,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(e);)this.dAddOffset(2,0),this.bitLength()>t&&this.subTo(s.ONE.shiftLeft(t-1),this);else {var n=new Array,o=7&t;n.length=1+(t>>3),e.nextBytes(n),o>0?n[0]&=(1<<o)-1:n[0]=0,this.fromString(n,256);}},s.prototype.bitwiseTo=function(t,e,i){var n,o,r=Math.min(t.t,this.t);for(n=0;n<r;++n)i[n]=e(this[n],t[n]);if(t.t<this.t){for(o=t.s&this.DM,n=r;n<this.t;++n)i[n]=e(this[n],o);i.t=this.t;}else {for(o=this.s&this.DM,n=r;n<t.t;++n)i[n]=e(o,t[n]);i.t=t.t;}i.s=e(this.s,t.s),i.clamp();},s.prototype.changeBit=function(t,e){var i=s.ONE.shiftLeft(t);return this.bitwiseTo(i,e,i),i},s.prototype.addTo=function(t,e){for(var i=0,n=0,o=Math.min(t.t,this.t);i<o;)n+=this[i]+t[i],e[i++]=n&this.DM,n>>=this.DB;if(t.t<this.t){for(n+=t.s;i<this.t;)n+=this[i],e[i++]=n&this.DM,n>>=this.DB;n+=this.s;}else {for(n+=this.s;i<t.t;)n+=t[i],e[i++]=n&this.DM,n>>=this.DB;n+=t.s;}e.s=n<0?-1:0,n>0?e[i++]=n:n<-1&&(e[i++]=this.DV+n),e.t=i,e.clamp();},s.prototype.dMultiply=function(t){this[this.t]=this.am(0,t-1,this,0,0,this.t),++this.t,this.clamp();},s.prototype.dAddOffset=function(t,e){if(0!=t){for(;this.t<=e;)this[this.t++]=0;for(this[e]+=t;this[e]>=this.DV;)this[e]-=this.DV,++e>=this.t&&(this[this.t++]=0),++this[e];}},s.prototype.multiplyLowerTo=function(t,e,i){var n,o=Math.min(this.t+t.t,e);for(i.s=0,i.t=o;o>0;)i[--o]=0;for(n=i.t-this.t;o<n;++o)i[o+this.t]=this.am(0,t[o],i,o,0,this.t);for(n=Math.min(t.t,e);o<n;++o)this.am(0,t[o],i,o,0,e-o);i.clamp();},s.prototype.multiplyUpperTo=function(t,e,i){--e;var n=i.t=this.t+t.t-e;for(i.s=0;--n>=0;)i[n]=0;for(n=Math.max(e-this.t,0);n<t.t;++n)i[this.t+n-e]=this.am(e-n,t[n],i,0,0,this.t+n-e);i.clamp(),i.drShiftTo(1,i);},s.prototype.modInt=function(t){if(t<=0)return 0;var e=this.DV%t,i=this.s<0?t-1:0;if(this.t>0)if(0==e)i=this[0]%t;else for(var n=this.t-1;n>=0;--n)i=(e*i+this[n])%t;return i},s.prototype.millerRabin=function(t){var e=this.subtract(s.ONE),i=e.getLowestSetBit();if(i<=0)return !1;var n=e.shiftRight(i);(t=t+1>>1)>g.length&&(t=g.length);for(var o=l(),r=0;r<t;++r){o.fromInt(g[Math.floor(Math.random()*g.length)]);var p=o.modPow(n,this);if(0!=p.compareTo(s.ONE)&&0!=p.compareTo(e)){for(var u=1;u++<i&&0!=p.compareTo(e);)if(0==(p=p.modPowInt(2,this)).compareTo(s.ONE))return !1;if(0!=p.compareTo(e))return !1}}return !0},s.prototype.clone=function(){var t=l();return this.copyTo(t),t},s.prototype.intValue=function(){if(this.s<0){if(1==this.t)return this[0]-this.DV;if(0==this.t)return -1}else {if(1==this.t)return this[0];if(0==this.t)return 0}return (this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]},s.prototype.byteValue=function(){return 0==this.t?this.s:this[0]<<24>>24},s.prototype.shortValue=function(){return 0==this.t?this.s:this[0]<<16>>16},s.prototype.signum=function(){return this.s<0?-1:this.t<=0||1==this.t&&this[0]<=0?0:1},s.prototype.toByteArray=function(){var t=this.t,e=new Array;e[0]=this.s;var i,n=this.DB-t*this.DB%8,o=0;if(t-- >0)for(n<this.DB&&(i=this[t]>>n)!=(this.s&this.DM)>>n&&(e[o++]=i|this.s<<this.DB-n);t>=0;)n<8?(i=(this[t]&(1<<n)-1)<<8-n,i|=this[--t]>>(n+=this.DB-8)):(i=this[t]>>(n-=8)&255,n<=0&&(n+=this.DB,--t)),128&i&&(i|=-256),0==o&&(128&this.s)!=(128&i)&&++o,(o>0||i!=this.s)&&(e[o++]=i);return e},s.prototype.equals=function(t){return 0==this.compareTo(t)},s.prototype.min=function(t){return this.compareTo(t)<0?this:t},s.prototype.max=function(t){return this.compareTo(t)>0?this:t},s.prototype.and=function(t){var e=l();return this.bitwiseTo(t,c,e),e},s.prototype.or=function(t){var e=l();return this.bitwiseTo(t,v,e),e},s.prototype.xor=function(t){var e=l();return this.bitwiseTo(t,C,e),e},s.prototype.andNot=function(t){var e=l();return this.bitwiseTo(t,I,e),e},s.prototype.not=function(){for(var t=l(),e=0;e<this.t;++e)t[e]=this.DM&~this[e];return t.t=this.t,t.s=~this.s,t},s.prototype.shiftLeft=function(t){var e=l();return t<0?this.rShiftTo(-t,e):this.lShiftTo(t,e),e},s.prototype.shiftRight=function(t){var e=l();return t<0?this.lShiftTo(-t,e):this.rShiftTo(t,e),e},s.prototype.getLowestSetBit=function(){for(var t=0;t<this.t;++t)if(0!=this[t])return t*this.DB+x(this[t]);return this.s<0?this.t*this.DB:-1},s.prototype.bitCount=function(){for(var t=0,e=this.s&this.DM,i=0;i<this.t;++i)t+=_(this[i]^e);return t},s.prototype.testBit=function(t){var e=Math.floor(t/this.DB);return e>=this.t?0!=this.s:!!(this[e]&1<<t%this.DB)},s.prototype.setBit=function(t){return this.changeBit(t,v)},s.prototype.clearBit=function(t){return this.changeBit(t,I)},s.prototype.flipBit=function(t){return this.changeBit(t,C)},s.prototype.add=function(t){var e=l();return this.addTo(t,e),e},s.prototype.subtract=function(t){var e=l();return this.subTo(t,e),e},s.prototype.multiply=function(t){var e=l();return this.multiplyTo(t,e),e},s.prototype.divide=function(t){var e=l();return this.divRemTo(t,e,null),e},s.prototype.remainder=function(t){var e=l();return this.divRemTo(t,null,e),e},s.prototype.divideAndRemainder=function(t){var e=l(),i=l();return this.divRemTo(t,e,i),new Array(e,i)},s.prototype.modPow=function(t,e){var i,n,o=t.bitLength(),r=d(1);if(o<=0)return r;i=o<18?1:o<48?3:o<144?4:o<768?5:6,n=o<8?new m(e):e.isEven()?new T(e):new y(e);var s=new Array,p=3,u=i-1,h=(1<<i)-1;if(s[1]=n.convert(this),i>1){var a=l();for(n.sqrTo(s[1],a);p<=h;)s[p]=l(),n.mulTo(a,s[p-2],s[p]),p+=2;}var f,c,v=t.t-1,C=!0,I=l();for(o=P(t[v])-1;v>=0;){for(o>=u?f=t[v]>>o-u&h:(f=(t[v]&(1<<o+1)-1)<<u-o,v>0&&(f|=t[v-1]>>this.DB+o-u)),p=i;!(1&f);)f>>=1,--p;if((o-=p)<0&&(o+=this.DB,--v),C)s[f].copyTo(r),C=!1;else {for(;p>1;)n.sqrTo(r,I),n.sqrTo(I,r),p-=2;p>0?n.sqrTo(r,I):(c=r,r=I,I=c),n.mulTo(I,s[f],r);}for(;v>=0&&!(t[v]&1<<o);)n.sqrTo(r,I),c=r,r=I,I=c,--o<0&&(o=this.DB-1,--v);}return n.revert(r)},s.prototype.modInverse=function(t){var e=t.isEven();if(this.isEven()&&e||0==t.signum())return s.ZERO;for(var i=t.clone(),n=this.clone(),o=d(1),r=d(0),l=d(0),p=d(1);0!=i.signum();){for(;i.isEven();)i.rShiftTo(1,i),e?(o.isEven()&&r.isEven()||(o.addTo(this,o),r.subTo(t,r)),o.rShiftTo(1,o)):r.isEven()||r.subTo(t,r),r.rShiftTo(1,r);for(;n.isEven();)n.rShiftTo(1,n),e?(l.isEven()&&p.isEven()||(l.addTo(this,l),p.subTo(t,p)),l.rShiftTo(1,l)):p.isEven()||p.subTo(t,p),p.rShiftTo(1,p);i.compareTo(n)>=0?(i.subTo(n,i),e&&o.subTo(l,o),r.subTo(p,r)):(n.subTo(i,n),e&&l.subTo(o,l),p.subTo(r,p));}return 0!=n.compareTo(s.ONE)?s.ZERO:p.compareTo(t)>=0?p.subtract(t):p.signum()<0?(p.addTo(t,p),p.signum()<0?p.add(t):p):p},s.prototype.pow=function(t){return this.exp(t,new L)},s.prototype.gcd=function(t){var e=this.s<0?this.negate():this.clone(),i=t.s<0?t.negate():t.clone();if(e.compareTo(i)<0){var n=e;e=i,i=n;}var o=e.getLowestSetBit(),r=i.getLowestSetBit();if(r<0)return e;for(o<r&&(r=o),r>0&&(e.rShiftTo(r,e),i.rShiftTo(r,i));e.signum()>0;)(o=e.getLowestSetBit())>0&&e.rShiftTo(o,e),(o=i.getLowestSetBit())>0&&i.rShiftTo(o,i),e.compareTo(i)>=0?(e.subTo(i,e),e.rShiftTo(1,e)):(i.subTo(e,i),i.rShiftTo(1,i));return r>0&&i.lShiftTo(r,i),i},s.prototype.isProbablePrime=function(t){var e,i=this.abs();if(1==i.t&&i[0]<=g[g.length-1]){for(e=0;e<g.length;++e)if(i[0]==g[e])return !0;return !1}if(i.isEven())return !1;for(e=1;e<g.length;){for(var n=g[e],o=e+1;o<g.length&&n<X;)n*=g[o++];for(n=i.modInt(n);e<o;)if(n%g[e++]==0)return !1}return i.millerRabin(t)},s.prototype.square=function(){var t=l();return this.squareTo(t),t};var O=s;O.prototype.IsNegative=function(){return -1==this.compareTo(O.ZERO)},O.op_Equality=function(t,e){return 0==t.compareTo(e)},O.op_Inequality=function(t,e){return 0!=t.compareTo(e)},O.op_GreaterThan=function(t,e){return t.compareTo(e)>0},O.op_LessThan=function(t,e){return t.compareTo(e)<0},O.op_Addition=function(t,e){return new O(t,void 0,void 0).add(new O(e,void 0,void 0))},O.op_Subtraction=function(t,e){return new O(t,void 0,void 0).subtract(new O(e,void 0,void 0))},O.Int128Mul=function(t,e){return new O(t,void 0,void 0).multiply(new O(e,void 0,void 0))},O.op_Division=function(t,e){return t.divide(e)},O.prototype.ToDouble=function(){return parseFloat(this.toString())};var N=function(t,e){var i;if(void 0===Object.getOwnPropertyNames){for(i in e.prototype)void 0!==t.prototype[i]&&t.prototype[i]!==Object.prototype[i]||(t.prototype[i]=e.prototype[i]);for(i in e)void 0===t[i]&&(t[i]=e[i]);t.$baseCtor=e;}else {for(var n=Object.getOwnPropertyNames(e.prototype),o=0;o<n.length;o++)void 0===Object.getOwnPropertyDescriptor(t.prototype,n[o])&&Object.defineProperty(t.prototype,n[o],Object.getOwnPropertyDescriptor(e.prototype,n[o]));for(i in e)void 0===t[i]&&(t[i]=e[i]);t.$baseCtor=e;}};e.Path=function(){return []},e.Path.prototype.push=Array.prototype.push,e.Paths=function(){return []},e.Paths.prototype.push=Array.prototype.push,e.DoublePoint=function(){var t=arguments;this.X=0,this.Y=0,1===t.length?(this.X=t[0].X,this.Y=t[0].Y):2===t.length&&(this.X=t[0],this.Y=t[1]);},e.DoublePoint0=function(){this.X=0,this.Y=0;},e.DoublePoint0.prototype=e.DoublePoint.prototype,e.DoublePoint1=function(t){this.X=t.X,this.Y=t.Y;},e.DoublePoint1.prototype=e.DoublePoint.prototype,e.DoublePoint2=function(t,e){this.X=t,this.Y=e;},e.DoublePoint2.prototype=e.DoublePoint.prototype,e.PolyNode=function(){this.m_Parent=null,this.m_polygon=new e.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1;},e.PolyNode.prototype.IsHoleNode=function(){for(var t=!0,e=this.m_Parent;null!==e;)t=!t,e=e.m_Parent;return t},e.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},e.PolyNode.prototype.Contour=function(){return this.m_polygon},e.PolyNode.prototype.AddChild=function(t){var e=this.m_Childs.length;this.m_Childs.push(t),t.m_Parent=this,t.m_Index=e;},e.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},e.PolyNode.prototype.GetNextSiblingUp=function(){return null===this.m_Parent?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},e.PolyNode.prototype.Childs=function(){return this.m_Childs},e.PolyNode.prototype.Parent=function(){return this.m_Parent},e.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},e.PolyTree=function(){this.m_AllPolys=[],e.PolyNode.call(this);},e.PolyTree.prototype.Clear=function(){for(var t=0,e=this.m_AllPolys.length;t<e;t++)this.m_AllPolys[t]=null;this.m_AllPolys.length=0,this.m_Childs.length=0;},e.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},e.PolyTree.prototype.Total=function(){var t=this.m_AllPolys.length;return t>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&t--,t},N(e.PolyTree,e.PolyNode),e.Math_Abs_Int64=e.Math_Abs_Int32=e.Math_Abs_Double=function(t){return Math.abs(t)},e.Math_Max_Int32_Int32=function(t,e){return Math.max(t,e)},r.msie||r.opera||r.safari?e.Cast_Int32=function(t){return 0|t}:e.Cast_Int32=function(t){return ~~t},void 0===Number.toInteger&&(Number.toInteger=null),r.chrome?e.Cast_Int64=function(t){return t<-2147483648||t>2147483647?t<0?Math.ceil(t):Math.floor(t):~~t}:r.firefox&&"function"==typeof Number.toInteger?e.Cast_Int64=function(t){return Number.toInteger(t)}:r.msie7||r.msie8?e.Cast_Int64=function(t){return parseInt(t,10)}:r.msie?e.Cast_Int64=function(t){return t<-2147483648||t>2147483647?t<0?Math.ceil(t):Math.floor(t):0|t}:e.Cast_Int64=function(t){return t<0?Math.ceil(t):Math.floor(t)},e.Clear=function(t){t.length=0;},e.PI=3.141592653589793,e.PI2=6.283185307179586,e.IntPoint=function(){var t=arguments,i=t.length;if(this.X=0,this.Y=0,e.use_xyz)if(this.Z=0,3===i)this.X=t[0],this.Y=t[1],this.Z=t[2];else if(2===i)this.X=t[0],this.Y=t[1],this.Z=0;else if(1===i)if(t[0]instanceof e.DoublePoint){var n=t[0];this.X=e.Clipper.Round(n.X),this.Y=e.Clipper.Round(n.Y),this.Z=0;}else {void 0===(o=t[0]).Z&&(o.Z=0),this.X=o.X,this.Y=o.Y,this.Z=o.Z;}else this.X=0,this.Y=0,this.Z=0;else if(2===i)this.X=t[0],this.Y=t[1];else if(1===i)if(t[0]instanceof e.DoublePoint){n=t[0];this.X=e.Clipper.Round(n.X),this.Y=e.Clipper.Round(n.Y);}else {var o=t[0];this.X=o.X,this.Y=o.Y;}else this.X=0,this.Y=0;},e.IntPoint.op_Equality=function(t,e){return t.X===e.X&&t.Y===e.Y},e.IntPoint.op_Inequality=function(t,e){return t.X!==e.X||t.Y!==e.Y},e.IntPoint0=function(){this.X=0,this.Y=0,e.use_xyz&&(this.Z=0);},e.IntPoint0.prototype=e.IntPoint.prototype,e.IntPoint1=function(t){this.X=t.X,this.Y=t.Y,e.use_xyz&&(void 0===t.Z?this.Z=0:this.Z=t.Z);},e.IntPoint1.prototype=e.IntPoint.prototype,e.IntPoint1dp=function(t){this.X=e.Clipper.Round(t.X),this.Y=e.Clipper.Round(t.Y),e.use_xyz&&(this.Z=0);},e.IntPoint1dp.prototype=e.IntPoint.prototype,e.IntPoint2=function(t,i,n){this.X=t,this.Y=i,e.use_xyz&&(this.Z=void 0===n?0:n);},e.IntPoint2.prototype=e.IntPoint.prototype,e.IntRect=function(){var t=arguments,e=t.length;if(4===e)this.left=t[0],this.top=t[1],this.right=t[2],this.bottom=t[3];else if(1===e){var i=t[0];this.left=i.left,this.top=i.top,this.right=i.right,this.bottom=i.bottom;}else this.left=0,this.top=0,this.right=0,this.bottom=0;},e.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0;},e.IntRect0.prototype=e.IntRect.prototype,e.IntRect1=function(t){this.left=t.left,this.top=t.top,this.right=t.right,this.bottom=t.bottom;},e.IntRect1.prototype=e.IntRect.prototype,e.IntRect4=function(t,e,i,n){this.left=t,this.top=e,this.right=i,this.bottom=n;},e.IntRect4.prototype=e.IntRect.prototype,e.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},e.PolyType={ptSubject:0,ptClip:1},e.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},e.JoinType={jtSquare:0,jtRound:1,jtMiter:2},e.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},e.EdgeSide={esLeft:0,esRight:1},e.Direction={dRightToLeft:0,dLeftToRight:1},e.TEdge=function(){this.Bot=new e.IntPoint0,this.Curr=new e.IntPoint0,this.Top=new e.IntPoint0,this.Delta=new e.IntPoint0,this.Dx=0,this.PolyTyp=e.PolyType.ptSubject,this.Side=e.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null;},e.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new e.IntPoint0;},e.MyIntersectNodeSort=function(){},e.MyIntersectNodeSort.Compare=function(t,e){var i=e.Pt.Y-t.Pt.Y;return i>0?1:i<0?-1:0},e.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null;},e.Scanbeam=function(){this.Y=0,this.Next=null;},e.Maxima=function(){this.X=0,this.Next=null,this.Prev=null;},e.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null;},e.OutPt=function(){this.Idx=0,this.Pt=new e.IntPoint0,this.Next=null,this.Prev=null;},e.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new e.IntPoint0;},e.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null;},e.ClipperBase.horizontal=-9007199254740992,e.ClipperBase.Skip=-2,e.ClipperBase.Unassigned=-1,e.ClipperBase.tolerance=1e-20,e.ClipperBase.loRange=47453132,e.ClipperBase.hiRange=0xfffffffffffff,e.ClipperBase.near_zero=function(t){return t>-e.ClipperBase.tolerance&&t<e.ClipperBase.tolerance},e.ClipperBase.IsHorizontal=function(t){return 0===t.Delta.Y},e.ClipperBase.prototype.PointIsVertex=function(t,i){var n=i;do{if(e.IntPoint.op_Equality(n.Pt,t))return !0;n=n.Next;}while(n!==i);return !1},e.ClipperBase.prototype.PointOnLineSegment=function(t,e,i,n){return n?t.X===e.X&&t.Y===e.Y||t.X===i.X&&t.Y===i.Y||t.X>e.X==t.X<i.X&&t.Y>e.Y==t.Y<i.Y&&O.op_Equality(O.Int128Mul(t.X-e.X,i.Y-e.Y),O.Int128Mul(i.X-e.X,t.Y-e.Y)):t.X===e.X&&t.Y===e.Y||t.X===i.X&&t.Y===i.Y||t.X>e.X==t.X<i.X&&t.Y>e.Y==t.Y<i.Y&&(t.X-e.X)*(i.Y-e.Y)===(i.X-e.X)*(t.Y-e.Y)},e.ClipperBase.prototype.PointOnPolygon=function(t,e,i){for(var n=e;;){if(this.PointOnLineSegment(t,n.Pt,n.Next.Pt,i))return !0;if((n=n.Next)===e)break}return !1},e.ClipperBase.prototype.SlopesEqual=e.ClipperBase.SlopesEqual=function(){var t,i,n,o,r,s,l=arguments,p=l.length;return 3===p?(t=l[0],i=l[1],l[2]?O.op_Equality(O.Int128Mul(t.Delta.Y,i.Delta.X),O.Int128Mul(t.Delta.X,i.Delta.Y)):e.Cast_Int64(t.Delta.Y*i.Delta.X)===e.Cast_Int64(t.Delta.X*i.Delta.Y)):4===p?(n=l[0],o=l[1],r=l[2],l[3]?O.op_Equality(O.Int128Mul(n.Y-o.Y,o.X-r.X),O.Int128Mul(n.X-o.X,o.Y-r.Y)):e.Cast_Int64((n.Y-o.Y)*(o.X-r.X))-e.Cast_Int64((n.X-o.X)*(o.Y-r.Y))===0):(n=l[0],o=l[1],r=l[2],s=l[3],l[4]?O.op_Equality(O.Int128Mul(n.Y-o.Y,r.X-s.X),O.Int128Mul(n.X-o.X,r.Y-s.Y)):e.Cast_Int64((n.Y-o.Y)*(r.X-s.X))-e.Cast_Int64((n.X-o.X)*(r.Y-s.Y))===0)},e.ClipperBase.SlopesEqual3=function(t,i,n){return n?O.op_Equality(O.Int128Mul(t.Delta.Y,i.Delta.X),O.Int128Mul(t.Delta.X,i.Delta.Y)):e.Cast_Int64(t.Delta.Y*i.Delta.X)===e.Cast_Int64(t.Delta.X*i.Delta.Y)},e.ClipperBase.SlopesEqual4=function(t,i,n,o){return o?O.op_Equality(O.Int128Mul(t.Y-i.Y,i.X-n.X),O.Int128Mul(t.X-i.X,i.Y-n.Y)):e.Cast_Int64((t.Y-i.Y)*(i.X-n.X))-e.Cast_Int64((t.X-i.X)*(i.Y-n.Y))===0},e.ClipperBase.SlopesEqual5=function(t,i,n,o,r){return r?O.op_Equality(O.Int128Mul(t.Y-i.Y,n.X-o.X),O.Int128Mul(t.X-i.X,n.Y-o.Y)):e.Cast_Int64((t.Y-i.Y)*(n.X-o.X))-e.Cast_Int64((t.X-i.X)*(n.Y-o.Y))===0},e.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var t=0,i=this.m_edges.length;t<i;++t){for(var n=0,o=this.m_edges[t].length;n<o;++n)this.m_edges[t][n]=null;e.Clear(this.m_edges[t]);}e.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1;},e.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;null!==this.m_MinimaList;){var t=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=t;}this.m_CurrentLM=null;},e.ClipperBase.prototype.RangeTest=function(t,i){i.Value?(t.X>e.ClipperBase.hiRange||t.Y>e.ClipperBase.hiRange||-t.X>e.ClipperBase.hiRange||-t.Y>e.ClipperBase.hiRange)&&e.Error("Coordinate outside allowed range in RangeTest()."):(t.X>e.ClipperBase.loRange||t.Y>e.ClipperBase.loRange||-t.X>e.ClipperBase.loRange||-t.Y>e.ClipperBase.loRange)&&(i.Value=!0,this.RangeTest(t,i));},e.ClipperBase.prototype.InitEdge=function(t,i,n,o){t.Next=i,t.Prev=n,t.Curr.X=o.X,t.Curr.Y=o.Y,e.use_xyz&&(t.Curr.Z=o.Z),t.OutIdx=-1;},e.ClipperBase.prototype.InitEdge2=function(t,i){t.Curr.Y>=t.Next.Curr.Y?(t.Bot.X=t.Curr.X,t.Bot.Y=t.Curr.Y,e.use_xyz&&(t.Bot.Z=t.Curr.Z),t.Top.X=t.Next.Curr.X,t.Top.Y=t.Next.Curr.Y,e.use_xyz&&(t.Top.Z=t.Next.Curr.Z)):(t.Top.X=t.Curr.X,t.Top.Y=t.Curr.Y,e.use_xyz&&(t.Top.Z=t.Curr.Z),t.Bot.X=t.Next.Curr.X,t.Bot.Y=t.Next.Curr.Y,e.use_xyz&&(t.Bot.Z=t.Next.Curr.Z)),this.SetDx(t),t.PolyTyp=i;},e.ClipperBase.prototype.FindNextLocMin=function(t){for(var i;;){for(;e.IntPoint.op_Inequality(t.Bot,t.Prev.Bot)||e.IntPoint.op_Equality(t.Curr,t.Top);)t=t.Next;if(t.Dx!==e.ClipperBase.horizontal&&t.Prev.Dx!==e.ClipperBase.horizontal)break;for(;t.Prev.Dx===e.ClipperBase.horizontal;)t=t.Prev;for(i=t;t.Dx===e.ClipperBase.horizontal;)t=t.Next;if(t.Top.Y!==t.Prev.Bot.Y){i.Prev.Bot.X<t.Bot.X&&(t=i);break}}return t},e.ClipperBase.prototype.ProcessBound=function(t,i){var n,o,r=t;if(r.OutIdx===e.ClipperBase.Skip){if(t=r,i){for(;t.Top.Y===t.Next.Bot.Y;)t=t.Next;for(;t!==r&&t.Dx===e.ClipperBase.horizontal;)t=t.Prev;}else {for(;t.Top.Y===t.Prev.Bot.Y;)t=t.Prev;for(;t!==r&&t.Dx===e.ClipperBase.horizontal;)t=t.Next;}if(t===r)r=i?t.Next:t.Prev;else {t=i?r.Next:r.Prev;var s=new e.LocalMinima;s.Next=null,s.Y=t.Bot.Y,s.LeftBound=null,s.RightBound=t,t.WindDelta=0,r=this.ProcessBound(t,i),this.InsertLocalMinima(s);}return r}if(t.Dx===e.ClipperBase.horizontal&&((n=i?t.Prev:t.Next).Dx===e.ClipperBase.horizontal?n.Bot.X!==t.Bot.X&&n.Top.X!==t.Bot.X&&this.ReverseHorizontal(t):n.Bot.X!==t.Bot.X&&this.ReverseHorizontal(t)),n=t,i){for(;r.Top.Y===r.Next.Bot.Y&&r.Next.OutIdx!==e.ClipperBase.Skip;)r=r.Next;if(r.Dx===e.ClipperBase.horizontal&&r.Next.OutIdx!==e.ClipperBase.Skip){for(o=r;o.Prev.Dx===e.ClipperBase.horizontal;)o=o.Prev;o.Prev.Top.X>r.Next.Top.X&&(r=o.Prev);}for(;t!==r;)t.NextInLML=t.Next,t.Dx===e.ClipperBase.horizontal&&t!==n&&t.Bot.X!==t.Prev.Top.X&&this.ReverseHorizontal(t),t=t.Next;t.Dx===e.ClipperBase.horizontal&&t!==n&&t.Bot.X!==t.Prev.Top.X&&this.ReverseHorizontal(t),r=r.Next;}else {for(;r.Top.Y===r.Prev.Bot.Y&&r.Prev.OutIdx!==e.ClipperBase.Skip;)r=r.Prev;if(r.Dx===e.ClipperBase.horizontal&&r.Prev.OutIdx!==e.ClipperBase.Skip){for(o=r;o.Next.Dx===e.ClipperBase.horizontal;)o=o.Next;(o.Next.Top.X===r.Prev.Top.X||o.Next.Top.X>r.Prev.Top.X)&&(r=o.Next);}for(;t!==r;)t.NextInLML=t.Prev,t.Dx===e.ClipperBase.horizontal&&t!==n&&t.Bot.X!==t.Next.Top.X&&this.ReverseHorizontal(t),t=t.Prev;t.Dx===e.ClipperBase.horizontal&&t!==n&&t.Bot.X!==t.Next.Top.X&&this.ReverseHorizontal(t),r=r.Prev;}return r},e.ClipperBase.prototype.AddPath=function(t,i,n){e.use_lines?n||i!==e.PolyType.ptClip||e.Error("AddPath: Open paths must be subject."):n||e.Error("AddPath: Open paths have been disabled.");var o=t.length-1;if(n)for(;o>0&&e.IntPoint.op_Equality(t[o],t[0]);)--o;for(;o>0&&e.IntPoint.op_Equality(t[o],t[o-1]);)--o;if(n&&o<2||!n&&o<1)return !1;for(var r=new Array,s=0;s<=o;s++)r.push(new e.TEdge);var l=!0;r[1].Curr.X=t[1].X,r[1].Curr.Y=t[1].Y,e.use_xyz&&(r[1].Curr.Z=t[1].Z);var p={Value:this.m_UseFullRange};this.RangeTest(t[0],p),this.m_UseFullRange=p.Value,p.Value=this.m_UseFullRange,this.RangeTest(t[o],p),this.m_UseFullRange=p.Value,this.InitEdge(r[0],r[1],r[o],t[0]),this.InitEdge(r[o],r[0],r[o-1],t[o]);for(s=o-1;s>=1;--s)p.Value=this.m_UseFullRange,this.RangeTest(t[s],p),this.m_UseFullRange=p.Value,this.InitEdge(r[s],r[s+1],r[s-1],t[s]);for(var u,h=r[0],a=h,f=h;;)if(a.Curr!==a.Next.Curr||!n&&a.Next===h){if(a.Prev===a.Next)break;if(!n||!e.ClipperBase.SlopesEqual4(a.Prev.Curr,a.Curr,a.Next.Curr,this.m_UseFullRange)||this.PreserveCollinear&&this.Pt2IsBetweenPt1AndPt3(a.Prev.Curr,a.Curr,a.Next.Curr)){if((a=a.Next)===f||!n&&a.Next===h)break}else a===h&&(h=a.Next),f=a=(a=this.RemoveEdge(a)).Prev;}else {if(a===a.Next)break;a===h&&(h=a.Next),f=a=this.RemoveEdge(a);}if(!n&&a===a.Next||n&&a.Prev===a.Next)return !1;n||(this.m_HasOpenPaths=!0,h.Prev.OutIdx=e.ClipperBase.Skip),a=h;do{this.InitEdge2(a,i),a=a.Next,l&&a.Curr.Y!==h.Curr.Y&&(l=!1);}while(a!==h);if(l){if(n)return !1;for(a.Prev.OutIdx=e.ClipperBase.Skip,(P=new e.LocalMinima).Next=null,P.Y=a.Bot.Y,P.LeftBound=null,P.RightBound=a,P.RightBound.Side=e.EdgeSide.esRight,P.RightBound.WindDelta=0;a.Bot.X!==a.Prev.Top.X&&this.ReverseHorizontal(a),a.Next.OutIdx!==e.ClipperBase.Skip;)a.NextInLML=a.Next,a=a.Next;return this.InsertLocalMinima(P),this.m_edges.push(r),!0}this.m_edges.push(r);var d=null;for(e.IntPoint.op_Equality(a.Prev.Bot,a.Prev.Top)&&(a=a.Next);(a=this.FindNextLocMin(a))!==d;){var P;null===d&&(d=a),(P=new e.LocalMinima).Next=null,P.Y=a.Bot.Y,a.Dx<a.Prev.Dx?(P.LeftBound=a.Prev,P.RightBound=a,u=!1):(P.LeftBound=a,P.RightBound=a.Prev,u=!0),P.LeftBound.Side=e.EdgeSide.esLeft,P.RightBound.Side=e.EdgeSide.esRight,n?P.LeftBound.Next===P.RightBound?P.LeftBound.WindDelta=-1:P.LeftBound.WindDelta=1:P.LeftBound.WindDelta=0,P.RightBound.WindDelta=-P.LeftBound.WindDelta,(a=this.ProcessBound(P.LeftBound,u)).OutIdx===e.ClipperBase.Skip&&(a=this.ProcessBound(a,u));var m=this.ProcessBound(P.RightBound,!u);m.OutIdx===e.ClipperBase.Skip&&(m=this.ProcessBound(m,!u)),P.LeftBound.OutIdx===e.ClipperBase.Skip?P.LeftBound=null:P.RightBound.OutIdx===e.ClipperBase.Skip&&(P.RightBound=null),this.InsertLocalMinima(P),u||(a=m);}return !0},e.ClipperBase.prototype.AddPaths=function(t,e,i){for(var n=!1,o=0,r=t.length;o<r;++o)this.AddPath(t[o],e,i)&&(n=!0);return n},e.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(t,i,n){return !(e.IntPoint.op_Equality(t,n)||e.IntPoint.op_Equality(t,i)||e.IntPoint.op_Equality(n,i))&&(t.X!==n.X?i.X>t.X==i.X<n.X:i.Y>t.Y==i.Y<n.Y)},e.ClipperBase.prototype.RemoveEdge=function(t){t.Prev.Next=t.Next,t.Next.Prev=t.Prev;var e=t.Next;return t.Prev=null,e},e.ClipperBase.prototype.SetDx=function(t){t.Delta.X=t.Top.X-t.Bot.X,t.Delta.Y=t.Top.Y-t.Bot.Y,0===t.Delta.Y?t.Dx=e.ClipperBase.horizontal:t.Dx=t.Delta.X/t.Delta.Y;},e.ClipperBase.prototype.InsertLocalMinima=function(t){if(null===this.m_MinimaList)this.m_MinimaList=t;else if(t.Y>=this.m_MinimaList.Y)t.Next=this.m_MinimaList,this.m_MinimaList=t;else {for(var e=this.m_MinimaList;null!==e.Next&&t.Y<e.Next.Y;)e=e.Next;t.Next=e.Next,e.Next=t;}},e.ClipperBase.prototype.PopLocalMinima=function(t,e){return e.v=this.m_CurrentLM,null!==this.m_CurrentLM&&this.m_CurrentLM.Y===t&&(this.m_CurrentLM=this.m_CurrentLM.Next,!0)},e.ClipperBase.prototype.ReverseHorizontal=function(t){var i=t.Top.X;t.Top.X=t.Bot.X,t.Bot.X=i,e.use_xyz&&(i=t.Top.Z,t.Top.Z=t.Bot.Z,t.Bot.Z=i);},e.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,null!==this.m_CurrentLM){this.m_Scanbeam=null;for(var t=this.m_MinimaList;null!==t;){this.InsertScanbeam(t.Y);var i=t.LeftBound;null!==i&&(i.Curr.X=i.Bot.X,i.Curr.Y=i.Bot.Y,e.use_xyz&&(i.Curr.Z=i.Bot.Z),i.OutIdx=e.ClipperBase.Unassigned),null!==(i=t.RightBound)&&(i.Curr.X=i.Bot.X,i.Curr.Y=i.Bot.Y,e.use_xyz&&(i.Curr.Z=i.Bot.Z),i.OutIdx=e.ClipperBase.Unassigned),t=t.Next;}this.m_ActiveEdges=null;}},e.ClipperBase.prototype.InsertScanbeam=function(t){if(null===this.m_Scanbeam)this.m_Scanbeam=new e.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=t;else if(t>this.m_Scanbeam.Y){var i=new e.Scanbeam;i.Y=t,i.Next=this.m_Scanbeam,this.m_Scanbeam=i;}else {for(var n=this.m_Scanbeam;null!==n.Next&&t<=n.Next.Y;)n=n.Next;if(t===n.Y)return;var o=new e.Scanbeam;o.Y=t,o.Next=n.Next,n.Next=o;}},e.ClipperBase.prototype.PopScanbeam=function(t){return null===this.m_Scanbeam?(t.v=0,!1):(t.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},e.ClipperBase.prototype.LocalMinimaPending=function(){return null!==this.m_CurrentLM},e.ClipperBase.prototype.CreateOutRec=function(){var t=new e.OutRec;return t.Idx=e.ClipperBase.Unassigned,t.IsHole=!1,t.IsOpen=!1,t.FirstLeft=null,t.Pts=null,t.BottomPt=null,t.PolyNode=null,this.m_PolyOuts.push(t),t.Idx=this.m_PolyOuts.length-1,t},e.ClipperBase.prototype.DisposeOutRec=function(t){var e=this.m_PolyOuts[t];e.Pts=null,e=null,this.m_PolyOuts[t]=null;},e.ClipperBase.prototype.UpdateEdgeIntoAEL=function(t){null===t.NextInLML&&e.Error("UpdateEdgeIntoAEL: invalid call");var i=t.PrevInAEL,n=t.NextInAEL;return t.NextInLML.OutIdx=t.OutIdx,null!==i?i.NextInAEL=t.NextInLML:this.m_ActiveEdges=t.NextInLML,null!==n&&(n.PrevInAEL=t.NextInLML),t.NextInLML.Side=t.Side,t.NextInLML.WindDelta=t.WindDelta,t.NextInLML.WindCnt=t.WindCnt,t.NextInLML.WindCnt2=t.WindCnt2,(t=t.NextInLML).Curr.X=t.Bot.X,t.Curr.Y=t.Bot.Y,t.PrevInAEL=i,t.NextInAEL=n,e.ClipperBase.IsHorizontal(t)||this.InsertScanbeam(t.Top.Y),t},e.ClipperBase.prototype.SwapPositionsInAEL=function(t,e){if(t.NextInAEL!==t.PrevInAEL&&e.NextInAEL!==e.PrevInAEL){if(t.NextInAEL===e){var i=e.NextInAEL;null!==i&&(i.PrevInAEL=t);var n=t.PrevInAEL;null!==n&&(n.NextInAEL=e),e.PrevInAEL=n,e.NextInAEL=t,t.PrevInAEL=e,t.NextInAEL=i;}else if(e.NextInAEL===t){var o=t.NextInAEL;null!==o&&(o.PrevInAEL=e);var r=e.PrevInAEL;null!==r&&(r.NextInAEL=t),t.PrevInAEL=r,t.NextInAEL=e,e.PrevInAEL=t,e.NextInAEL=o;}else {var s=t.NextInAEL,l=t.PrevInAEL;t.NextInAEL=e.NextInAEL,null!==t.NextInAEL&&(t.NextInAEL.PrevInAEL=t),t.PrevInAEL=e.PrevInAEL,null!==t.PrevInAEL&&(t.PrevInAEL.NextInAEL=t),e.NextInAEL=s,null!==e.NextInAEL&&(e.NextInAEL.PrevInAEL=e),e.PrevInAEL=l,null!==e.PrevInAEL&&(e.PrevInAEL.NextInAEL=e);}null===t.PrevInAEL?this.m_ActiveEdges=t:null===e.PrevInAEL&&(this.m_ActiveEdges=e);}},e.ClipperBase.prototype.DeleteFromAEL=function(t){var e=t.PrevInAEL,i=t.NextInAEL;null===e&&null===i&&t!==this.m_ActiveEdges||(null!==e?e.NextInAEL=i:this.m_ActiveEdges=i,null!==i&&(i.PrevInAEL=e),t.NextInAEL=null,t.PrevInAEL=null);},e.Clipper=function(t){void 0===t&&(t=0),this.m_PolyOuts=null,this.m_ClipType=e.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=e.PolyFillType.pftEvenOdd,this.m_SubjFillType=e.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,e.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=e.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=!!(1&t),this.StrictlySimple=!!(2&t),this.PreserveCollinear=!!(4&t),e.use_xyz&&(this.ZFillFunction=null);},e.Clipper.ioReverseSolution=1,e.Clipper.ioStrictlySimple=2,e.Clipper.ioPreserveCollinear=4,e.Clipper.prototype.Clear=function(){0!==this.m_edges.length&&(this.DisposeAllPolyPts(),e.ClipperBase.prototype.Clear.call(this));},e.Clipper.prototype.InsertMaxima=function(t){var i=new e.Maxima;if(i.X=t,null===this.m_Maxima)this.m_Maxima=i,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(t<this.m_Maxima.X)i.Next=this.m_Maxima,i.Prev=null,this.m_Maxima=i;else {for(var n=this.m_Maxima;null!==n.Next&&t>=n.Next.X;)n=n.Next;if(t===n.X)return;i.Next=n.Next,i.Prev=n,null!==n.Next&&(n.Next.Prev=i),n.Next=i;}},e.Clipper.prototype.Execute=function(){var t=arguments,i=t.length,n=t[1]instanceof e.PolyTree;if(4===i&&!n){var o=t[0],r=t[1],s=t[2],l=t[3];if(this.m_ExecuteLocked)return !1;this.m_HasOpenPaths&&e.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,e.Clear(r),this.m_SubjFillType=s,this.m_ClipFillType=l,this.m_ClipType=o,this.m_UsingPolyTree=!1;try{(u=this.ExecuteInternal())&&this.BuildResult(r);}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1;}return u}if(4===i&&n){o=t[0];var p=t[1];s=t[2],l=t[3];if(this.m_ExecuteLocked)return !1;this.m_ExecuteLocked=!0,this.m_SubjFillType=s,this.m_ClipFillType=l,this.m_ClipType=o,this.m_UsingPolyTree=!0;try{var u;(u=this.ExecuteInternal())&&this.BuildResult2(p);}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1;}return u}if(2===i&&!n){o=t[0],r=t[1];return this.Execute(o,r,e.PolyFillType.pftEvenOdd,e.PolyFillType.pftEvenOdd)}if(2===i&&n){o=t[0],p=t[1];return this.Execute(o,p,e.PolyFillType.pftEvenOdd,e.PolyFillType.pftEvenOdd)}},e.Clipper.prototype.FixHoleLinkage=function(t){if(null!==t.FirstLeft&&(t.IsHole===t.FirstLeft.IsHole||null===t.FirstLeft.Pts)){for(var e=t.FirstLeft;null!==e&&(e.IsHole===t.IsHole||null===e.Pts);)e=e.FirstLeft;t.FirstLeft=e;}},e.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var t,e,i,n={},o={};if(!this.PopScanbeam(n))return !1;for(this.InsertLocalMinimaIntoAEL(n.v);this.PopScanbeam(o)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(o.v))return !1;this.ProcessEdgesAtTopOfScanbeam(o.v),n.v=o.v,this.InsertLocalMinimaIntoAEL(n.v);}for(e=0,i=this.m_PolyOuts.length;e<i;e++)null===(t=this.m_PolyOuts[e]).Pts||t.IsOpen||(t.IsHole^this.ReverseSolution)==this.Area$1(t)>0&&this.ReversePolyPtLinks(t.Pts);for(this.JoinCommonEdges(),e=0,i=this.m_PolyOuts.length;e<i;e++)null!==(t=this.m_PolyOuts[e]).Pts&&(t.IsOpen?this.FixupOutPolyline(t):this.FixupOutPolygon(t));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0;}},e.Clipper.prototype.DisposeAllPolyPts=function(){for(var t=0,i=this.m_PolyOuts.length;t<i;++t)this.DisposeOutRec(t);e.Clear(this.m_PolyOuts);},e.Clipper.prototype.AddJoin=function(t,i,n){var o=new e.Join;o.OutPt1=t,o.OutPt2=i,o.OffPt.X=n.X,o.OffPt.Y=n.Y,e.use_xyz&&(o.OffPt.Z=n.Z),this.m_Joins.push(o);},e.Clipper.prototype.AddGhostJoin=function(t,i){var n=new e.Join;n.OutPt1=t,n.OffPt.X=i.X,n.OffPt.Y=i.Y,e.use_xyz&&(n.OffPt.Z=i.Z),this.m_GhostJoins.push(n);},e.Clipper.prototype.SetZ=function(t,i,n){if(null!==this.ZFillFunction){if(0!==t.Z||null===this.ZFillFunction)return;e.IntPoint.op_Equality(t,i.Bot)?t.Z=i.Bot.Z:e.IntPoint.op_Equality(t,i.Top)?t.Z=i.Top.Z:e.IntPoint.op_Equality(t,n.Bot)?t.Z=n.Bot.Z:e.IntPoint.op_Equality(t,n.Top)?t.Z=n.Top.Z:this.ZFillFunction(i.Bot,i.Top,n.Bot,n.Top,t);}},e.Clipper.prototype.InsertLocalMinimaIntoAEL=function(t){for(var i,n,o={};this.PopLocalMinima(t,o);){i=o.v.LeftBound,n=o.v.RightBound;var r=null;if(null===i?(this.InsertEdgeIntoAEL(n,null),this.SetWindingCount(n),this.IsContributing(n)&&(r=this.AddOutPt(n,n.Bot))):null===n?(this.InsertEdgeIntoAEL(i,null),this.SetWindingCount(i),this.IsContributing(i)&&(r=this.AddOutPt(i,i.Bot)),this.InsertScanbeam(i.Top.Y)):(this.InsertEdgeIntoAEL(i,null),this.InsertEdgeIntoAEL(n,i),this.SetWindingCount(i),n.WindCnt=i.WindCnt,n.WindCnt2=i.WindCnt2,this.IsContributing(i)&&(r=this.AddLocalMinPoly(i,n,i.Bot)),this.InsertScanbeam(i.Top.Y)),null!==n&&(e.ClipperBase.IsHorizontal(n)?(null!==n.NextInLML&&this.InsertScanbeam(n.NextInLML.Top.Y),this.AddEdgeToSEL(n)):this.InsertScanbeam(n.Top.Y)),null!==i&&null!==n){if(null!==r&&e.ClipperBase.IsHorizontal(n)&&this.m_GhostJoins.length>0&&0!==n.WindDelta)for(var s=0,l=this.m_GhostJoins.length;s<l;s++){var p=this.m_GhostJoins[s];this.HorzSegmentsOverlap(p.OutPt1.Pt.X,p.OffPt.X,n.Bot.X,n.Top.X)&&this.AddJoin(p.OutPt1,r,p.OffPt);}if(i.OutIdx>=0&&null!==i.PrevInAEL&&i.PrevInAEL.Curr.X===i.Bot.X&&i.PrevInAEL.OutIdx>=0&&e.ClipperBase.SlopesEqual5(i.PrevInAEL.Curr,i.PrevInAEL.Top,i.Curr,i.Top,this.m_UseFullRange)&&0!==i.WindDelta&&0!==i.PrevInAEL.WindDelta){var u=this.AddOutPt(i.PrevInAEL,i.Bot);this.AddJoin(r,u,i.Top);}if(i.NextInAEL!==n){if(n.OutIdx>=0&&n.PrevInAEL.OutIdx>=0&&e.ClipperBase.SlopesEqual5(n.PrevInAEL.Curr,n.PrevInAEL.Top,n.Curr,n.Top,this.m_UseFullRange)&&0!==n.WindDelta&&0!==n.PrevInAEL.WindDelta){u=this.AddOutPt(n.PrevInAEL,n.Bot);this.AddJoin(r,u,n.Top);}var h=i.NextInAEL;if(null!==h)for(;h!==n;)this.IntersectEdges(n,h,i.Curr),h=h.NextInAEL;}}}},e.Clipper.prototype.InsertEdgeIntoAEL=function(t,e){if(null===this.m_ActiveEdges)t.PrevInAEL=null,t.NextInAEL=null,this.m_ActiveEdges=t;else if(null===e&&this.E2InsertsBeforeE1(this.m_ActiveEdges,t))t.PrevInAEL=null,t.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=t,this.m_ActiveEdges=t;else {for(null===e&&(e=this.m_ActiveEdges);null!==e.NextInAEL&&!this.E2InsertsBeforeE1(e.NextInAEL,t);)e=e.NextInAEL;t.NextInAEL=e.NextInAEL,null!==e.NextInAEL&&(e.NextInAEL.PrevInAEL=t),t.PrevInAEL=e,e.NextInAEL=t;}},e.Clipper.prototype.E2InsertsBeforeE1=function(t,i){return i.Curr.X===t.Curr.X?i.Top.Y>t.Top.Y?i.Top.X<e.Clipper.TopX(t,i.Top.Y):t.Top.X>e.Clipper.TopX(i,t.Top.Y):i.Curr.X<t.Curr.X},e.Clipper.prototype.IsEvenOddFillType=function(t){return t.PolyTyp===e.PolyType.ptSubject?this.m_SubjFillType===e.PolyFillType.pftEvenOdd:this.m_ClipFillType===e.PolyFillType.pftEvenOdd},e.Clipper.prototype.IsEvenOddAltFillType=function(t){return t.PolyTyp===e.PolyType.ptSubject?this.m_ClipFillType===e.PolyFillType.pftEvenOdd:this.m_SubjFillType===e.PolyFillType.pftEvenOdd},e.Clipper.prototype.IsContributing=function(t){var i,n;switch(t.PolyTyp===e.PolyType.ptSubject?(i=this.m_SubjFillType,n=this.m_ClipFillType):(i=this.m_ClipFillType,n=this.m_SubjFillType),i){case e.PolyFillType.pftEvenOdd:if(0===t.WindDelta&&1!==t.WindCnt)return !1;break;case e.PolyFillType.pftNonZero:if(1!==Math.abs(t.WindCnt))return !1;break;case e.PolyFillType.pftPositive:if(1!==t.WindCnt)return !1;break;default:if(-1!==t.WindCnt)return !1}switch(this.m_ClipType){case e.ClipType.ctIntersection:switch(n){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return 0!==t.WindCnt2;case e.PolyFillType.pftPositive:return t.WindCnt2>0;default:return t.WindCnt2<0}case e.ClipType.ctUnion:switch(n){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return 0===t.WindCnt2;case e.PolyFillType.pftPositive:return t.WindCnt2<=0;default:return t.WindCnt2>=0}case e.ClipType.ctDifference:if(t.PolyTyp===e.PolyType.ptSubject)switch(n){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return 0===t.WindCnt2;case e.PolyFillType.pftPositive:return t.WindCnt2<=0;default:return t.WindCnt2>=0}else switch(n){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return 0!==t.WindCnt2;case e.PolyFillType.pftPositive:return t.WindCnt2>0;default:return t.WindCnt2<0}case e.ClipType.ctXor:if(0!==t.WindDelta)return !0;switch(n){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return 0===t.WindCnt2;case e.PolyFillType.pftPositive:return t.WindCnt2<=0;default:return t.WindCnt2>=0}}return !0},e.Clipper.prototype.SetWindingCount=function(t){for(var i=t.PrevInAEL;null!==i&&(i.PolyTyp!==t.PolyTyp||0===i.WindDelta);)i=i.PrevInAEL;if(null===i){var n=t.PolyTyp===e.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;0===t.WindDelta?t.WindCnt=n===e.PolyFillType.pftNegative?-1:1:t.WindCnt=t.WindDelta,t.WindCnt2=0,i=this.m_ActiveEdges;}else if(0===t.WindDelta&&this.m_ClipType!==e.ClipType.ctUnion)t.WindCnt=1,t.WindCnt2=i.WindCnt2,i=i.NextInAEL;else if(this.IsEvenOddFillType(t)){if(0===t.WindDelta){for(var o=!0,r=i.PrevInAEL;null!==r;)r.PolyTyp===i.PolyTyp&&0!==r.WindDelta&&(o=!o),r=r.PrevInAEL;t.WindCnt=o?0:1;}else t.WindCnt=t.WindDelta;t.WindCnt2=i.WindCnt2,i=i.NextInAEL;}else i.WindCnt*i.WindDelta<0?Math.abs(i.WindCnt)>1?i.WindDelta*t.WindDelta<0?t.WindCnt=i.WindCnt:t.WindCnt=i.WindCnt+t.WindDelta:t.WindCnt=0===t.WindDelta?1:t.WindDelta:0===t.WindDelta?t.WindCnt=i.WindCnt<0?i.WindCnt-1:i.WindCnt+1:i.WindDelta*t.WindDelta<0?t.WindCnt=i.WindCnt:t.WindCnt=i.WindCnt+t.WindDelta,t.WindCnt2=i.WindCnt2,i=i.NextInAEL;if(this.IsEvenOddAltFillType(t))for(;i!==t;)0!==i.WindDelta&&(t.WindCnt2=0===t.WindCnt2?1:0),i=i.NextInAEL;else for(;i!==t;)t.WindCnt2+=i.WindDelta,i=i.NextInAEL;},e.Clipper.prototype.AddEdgeToSEL=function(t){null===this.m_SortedEdges?(this.m_SortedEdges=t,t.PrevInSEL=null,t.NextInSEL=null):(t.NextInSEL=this.m_SortedEdges,t.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=t,this.m_SortedEdges=t);},e.Clipper.prototype.PopEdgeFromSEL=function(t){if(t.v=this.m_SortedEdges,null===t.v)return !1;var e=t.v;return this.m_SortedEdges=t.v.NextInSEL,null!==this.m_SortedEdges&&(this.m_SortedEdges.PrevInSEL=null),e.NextInSEL=null,e.PrevInSEL=null,!0},e.Clipper.prototype.CopyAELToSEL=function(){var t=this.m_ActiveEdges;for(this.m_SortedEdges=t;null!==t;)t.PrevInSEL=t.PrevInAEL,t.NextInSEL=t.NextInAEL,t=t.NextInAEL;},e.Clipper.prototype.SwapPositionsInSEL=function(t,e){if(!(null===t.NextInSEL&&null===t.PrevInSEL||null===e.NextInSEL&&null===e.PrevInSEL)){if(t.NextInSEL===e)null!==(i=e.NextInSEL)&&(i.PrevInSEL=t),null!==(n=t.PrevInSEL)&&(n.NextInSEL=e),e.PrevInSEL=n,e.NextInSEL=t,t.PrevInSEL=e,t.NextInSEL=i;else if(e.NextInSEL===t){null!==(i=t.NextInSEL)&&(i.PrevInSEL=e),null!==(n=e.PrevInSEL)&&(n.NextInSEL=t),t.PrevInSEL=n,t.NextInSEL=e,e.PrevInSEL=t,e.NextInSEL=i;}else {var i=t.NextInSEL,n=t.PrevInSEL;t.NextInSEL=e.NextInSEL,null!==t.NextInSEL&&(t.NextInSEL.PrevInSEL=t),t.PrevInSEL=e.PrevInSEL,null!==t.PrevInSEL&&(t.PrevInSEL.NextInSEL=t),e.NextInSEL=i,null!==e.NextInSEL&&(e.NextInSEL.PrevInSEL=e),e.PrevInSEL=n,null!==e.PrevInSEL&&(e.PrevInSEL.NextInSEL=e);}null===t.PrevInSEL?this.m_SortedEdges=t:null===e.PrevInSEL&&(this.m_SortedEdges=e);}},e.Clipper.prototype.AddLocalMaxPoly=function(t,e,i){this.AddOutPt(t,i),0===e.WindDelta&&this.AddOutPt(e,i),t.OutIdx===e.OutIdx?(t.OutIdx=-1,e.OutIdx=-1):t.OutIdx<e.OutIdx?this.AppendPolygon(t,e):this.AppendPolygon(e,t);},e.Clipper.prototype.AddLocalMinPoly=function(t,i,n){var o,r,s;if(e.ClipperBase.IsHorizontal(i)||t.Dx>i.Dx?(o=this.AddOutPt(t,n),i.OutIdx=t.OutIdx,t.Side=e.EdgeSide.esLeft,i.Side=e.EdgeSide.esRight,s=(r=t).PrevInAEL===i?i.PrevInAEL:r.PrevInAEL):(o=this.AddOutPt(i,n),t.OutIdx=i.OutIdx,t.Side=e.EdgeSide.esRight,i.Side=e.EdgeSide.esLeft,s=(r=i).PrevInAEL===t?t.PrevInAEL:r.PrevInAEL),null!==s&&s.OutIdx>=0&&s.Top.Y<n.Y&&r.Top.Y<n.Y){var l=e.Clipper.TopX(s,n.Y),p=e.Clipper.TopX(r,n.Y);if(l===p&&0!==r.WindDelta&&0!==s.WindDelta&&e.ClipperBase.SlopesEqual5(new e.IntPoint2(l,n.Y),s.Top,new e.IntPoint2(p,n.Y),r.Top,this.m_UseFullRange)){var u=this.AddOutPt(s,n);this.AddJoin(o,u,r.Top);}}return o},e.Clipper.prototype.AddOutPt=function(t,i){if(t.OutIdx<0){(o=this.CreateOutRec()).IsOpen=0===t.WindDelta;var n=new e.OutPt;return o.Pts=n,n.Idx=o.Idx,n.Pt.X=i.X,n.Pt.Y=i.Y,e.use_xyz&&(n.Pt.Z=i.Z),n.Next=n,n.Prev=n,o.IsOpen||this.SetHoleState(t,o),t.OutIdx=o.Idx,n}var o,r=(o=this.m_PolyOuts[t.OutIdx]).Pts,s=t.Side===e.EdgeSide.esLeft;return s&&e.IntPoint.op_Equality(i,r.Pt)?r:!s&&e.IntPoint.op_Equality(i,r.Prev.Pt)?r.Prev:((n=new e.OutPt).Idx=o.Idx,n.Pt.X=i.X,n.Pt.Y=i.Y,e.use_xyz&&(n.Pt.Z=i.Z),n.Next=r,n.Prev=r.Prev,n.Prev.Next=n,r.Prev=n,s&&(o.Pts=n),n)},e.Clipper.prototype.GetLastOutPt=function(t){var i=this.m_PolyOuts[t.OutIdx];return t.Side===e.EdgeSide.esLeft?i.Pts:i.Pts.Prev},e.Clipper.prototype.SwapPoints=function(t,i){var n=new e.IntPoint1(t.Value);t.Value.X=i.Value.X,t.Value.Y=i.Value.Y,e.use_xyz&&(t.Value.Z=i.Value.Z),i.Value.X=n.X,i.Value.Y=n.Y,e.use_xyz&&(i.Value.Z=n.Z);},e.Clipper.prototype.HorzSegmentsOverlap=function(t,e,i,n){var o;return t>e&&(o=t,t=e,e=o),i>n&&(o=i,i=n,n=o),t<n&&i<e},e.Clipper.prototype.SetHoleState=function(t,e){for(var i=t.PrevInAEL,n=null;null!==i;)i.OutIdx>=0&&0!==i.WindDelta&&(null===n?n=i:n.OutIdx===i.OutIdx&&(n=null)),i=i.PrevInAEL;null===n?(e.FirstLeft=null,e.IsHole=!1):(e.FirstLeft=this.m_PolyOuts[n.OutIdx],e.IsHole=!e.FirstLeft.IsHole);},e.Clipper.prototype.GetDx=function(t,i){return t.Y===i.Y?e.ClipperBase.horizontal:(i.X-t.X)/(i.Y-t.Y)},e.Clipper.prototype.FirstIsBottomPt=function(t,i){for(var n=t.Prev;e.IntPoint.op_Equality(n.Pt,t.Pt)&&n!==t;)n=n.Prev;var o=Math.abs(this.GetDx(t.Pt,n.Pt));for(n=t.Next;e.IntPoint.op_Equality(n.Pt,t.Pt)&&n!==t;)n=n.Next;var r=Math.abs(this.GetDx(t.Pt,n.Pt));for(n=i.Prev;e.IntPoint.op_Equality(n.Pt,i.Pt)&&n!==i;)n=n.Prev;var s=Math.abs(this.GetDx(i.Pt,n.Pt));for(n=i.Next;e.IntPoint.op_Equality(n.Pt,i.Pt)&&n!==i;)n=n.Next;var l=Math.abs(this.GetDx(i.Pt,n.Pt));return Math.max(o,r)===Math.max(s,l)&&Math.min(o,r)===Math.min(s,l)?this.Area(t)>0:o>=s&&o>=l||r>=s&&r>=l},e.Clipper.prototype.GetBottomPt=function(t){for(var i=null,n=t.Next;n!==t;)n.Pt.Y>t.Pt.Y?(t=n,i=null):n.Pt.Y===t.Pt.Y&&n.Pt.X<=t.Pt.X&&(n.Pt.X<t.Pt.X?(i=null,t=n):n.Next!==t&&n.Prev!==t&&(i=n)),n=n.Next;if(null!==i)for(;i!==n;)for(this.FirstIsBottomPt(n,i)||(t=i),i=i.Next;e.IntPoint.op_Inequality(i.Pt,t.Pt);)i=i.Next;return t},e.Clipper.prototype.GetLowermostRec=function(t,e){null===t.BottomPt&&(t.BottomPt=this.GetBottomPt(t.Pts)),null===e.BottomPt&&(e.BottomPt=this.GetBottomPt(e.Pts));var i=t.BottomPt,n=e.BottomPt;return i.Pt.Y>n.Pt.Y?t:i.Pt.Y<n.Pt.Y?e:i.Pt.X<n.Pt.X?t:i.Pt.X>n.Pt.X||i.Next===i?e:n.Next===n||this.FirstIsBottomPt(i,n)?t:e},e.Clipper.prototype.OutRec1RightOfOutRec2=function(t,e){do{if((t=t.FirstLeft)===e)return !0}while(null!==t);return !1},e.Clipper.prototype.GetOutRec=function(t){for(var e=this.m_PolyOuts[t];e!==this.m_PolyOuts[e.Idx];)e=this.m_PolyOuts[e.Idx];return e},e.Clipper.prototype.AppendPolygon=function(t,i){var n,o=this.m_PolyOuts[t.OutIdx],r=this.m_PolyOuts[i.OutIdx];n=this.OutRec1RightOfOutRec2(o,r)?r:this.OutRec1RightOfOutRec2(r,o)?o:this.GetLowermostRec(o,r);var s=o.Pts,l=s.Prev,p=r.Pts,u=p.Prev;t.Side===e.EdgeSide.esLeft?i.Side===e.EdgeSide.esLeft?(this.ReversePolyPtLinks(p),p.Next=s,s.Prev=p,l.Next=u,u.Prev=l,o.Pts=u):(u.Next=s,s.Prev=u,p.Prev=l,l.Next=p,o.Pts=p):i.Side===e.EdgeSide.esRight?(this.ReversePolyPtLinks(p),l.Next=u,u.Prev=l,p.Next=s,s.Prev=p):(l.Next=p,p.Prev=l,s.Prev=u,u.Next=s),o.BottomPt=null,n===r&&(r.FirstLeft!==o&&(o.FirstLeft=r.FirstLeft),o.IsHole=r.IsHole),r.Pts=null,r.BottomPt=null,r.FirstLeft=o;var h=t.OutIdx,a=i.OutIdx;t.OutIdx=-1,i.OutIdx=-1;for(var f=this.m_ActiveEdges;null!==f;){if(f.OutIdx===a){f.OutIdx=h,f.Side=t.Side;break}f=f.NextInAEL;}r.Idx=o.Idx;},e.Clipper.prototype.ReversePolyPtLinks=function(t){if(null!==t){var e,i;e=t;do{i=e.Next,e.Next=e.Prev,e.Prev=i,e=i;}while(e!==t)}},e.Clipper.SwapSides=function(t,e){var i=t.Side;t.Side=e.Side,e.Side=i;},e.Clipper.SwapPolyIndexes=function(t,e){var i=t.OutIdx;t.OutIdx=e.OutIdx,e.OutIdx=i;},e.Clipper.prototype.IntersectEdges=function(t,i,n){var o=t.OutIdx>=0,r=i.OutIdx>=0;if(e.use_xyz&&this.SetZ(n,t,i),!e.use_lines||0!==t.WindDelta&&0!==i.WindDelta){if(t.PolyTyp===i.PolyTyp)if(this.IsEvenOddFillType(t)){var s=t.WindCnt;t.WindCnt=i.WindCnt,i.WindCnt=s;}else t.WindCnt+i.WindDelta===0?t.WindCnt=-t.WindCnt:t.WindCnt+=i.WindDelta,i.WindCnt-t.WindDelta===0?i.WindCnt=-i.WindCnt:i.WindCnt-=t.WindDelta;else this.IsEvenOddFillType(i)?t.WindCnt2=0===t.WindCnt2?1:0:t.WindCnt2+=i.WindDelta,this.IsEvenOddFillType(t)?i.WindCnt2=0===i.WindCnt2?1:0:i.WindCnt2-=t.WindDelta;var l,p,u,h,a,f;switch(t.PolyTyp===e.PolyType.ptSubject?(l=this.m_SubjFillType,u=this.m_ClipFillType):(l=this.m_ClipFillType,u=this.m_SubjFillType),i.PolyTyp===e.PolyType.ptSubject?(p=this.m_SubjFillType,h=this.m_ClipFillType):(p=this.m_ClipFillType,h=this.m_SubjFillType),l){case e.PolyFillType.pftPositive:a=t.WindCnt;break;case e.PolyFillType.pftNegative:a=-t.WindCnt;break;default:a=Math.abs(t.WindCnt);}switch(p){case e.PolyFillType.pftPositive:f=i.WindCnt;break;case e.PolyFillType.pftNegative:f=-i.WindCnt;break;default:f=Math.abs(i.WindCnt);}if(o&&r)0!==a&&1!==a||0!==f&&1!==f||t.PolyTyp!==i.PolyTyp&&this.m_ClipType!==e.ClipType.ctXor?this.AddLocalMaxPoly(t,i,n):(this.AddOutPt(t,n),this.AddOutPt(i,n),e.Clipper.SwapSides(t,i),e.Clipper.SwapPolyIndexes(t,i));else if(o)0!==f&&1!==f||(this.AddOutPt(t,n),e.Clipper.SwapSides(t,i),e.Clipper.SwapPolyIndexes(t,i));else if(r)0!==a&&1!==a||(this.AddOutPt(i,n),e.Clipper.SwapSides(t,i),e.Clipper.SwapPolyIndexes(t,i));else if(!(0!==a&&1!==a||0!==f&&1!==f)){var d,P;switch(u){case e.PolyFillType.pftPositive:d=t.WindCnt2;break;case e.PolyFillType.pftNegative:d=-t.WindCnt2;break;default:d=Math.abs(t.WindCnt2);}switch(h){case e.PolyFillType.pftPositive:P=i.WindCnt2;break;case e.PolyFillType.pftNegative:P=-i.WindCnt2;break;default:P=Math.abs(i.WindCnt2);}if(t.PolyTyp!==i.PolyTyp)this.AddLocalMinPoly(t,i,n);else if(1===a&&1===f)switch(this.m_ClipType){case e.ClipType.ctIntersection:d>0&&P>0&&this.AddLocalMinPoly(t,i,n);break;case e.ClipType.ctUnion:d<=0&&P<=0&&this.AddLocalMinPoly(t,i,n);break;case e.ClipType.ctDifference:(t.PolyTyp===e.PolyType.ptClip&&d>0&&P>0||t.PolyTyp===e.PolyType.ptSubject&&d<=0&&P<=0)&&this.AddLocalMinPoly(t,i,n);break;case e.ClipType.ctXor:this.AddLocalMinPoly(t,i,n);}else e.Clipper.SwapSides(t,i);}}else {if(0===t.WindDelta&&0===i.WindDelta)return;t.PolyTyp===i.PolyTyp&&t.WindDelta!==i.WindDelta&&this.m_ClipType===e.ClipType.ctUnion?0===t.WindDelta?r&&(this.AddOutPt(t,n),o&&(t.OutIdx=-1)):o&&(this.AddOutPt(i,n),r&&(i.OutIdx=-1)):t.PolyTyp!==i.PolyTyp&&(0!==t.WindDelta||1!==Math.abs(i.WindCnt)||this.m_ClipType===e.ClipType.ctUnion&&0!==i.WindCnt2?0!==i.WindDelta||1!==Math.abs(t.WindCnt)||this.m_ClipType===e.ClipType.ctUnion&&0!==t.WindCnt2||(this.AddOutPt(i,n),r&&(i.OutIdx=-1)):(this.AddOutPt(t,n),o&&(t.OutIdx=-1)));}},e.Clipper.prototype.DeleteFromSEL=function(t){var e=t.PrevInSEL,i=t.NextInSEL;null===e&&null===i&&t!==this.m_SortedEdges||(null!==e?e.NextInSEL=i:this.m_SortedEdges=i,null!==i&&(i.PrevInSEL=e),t.NextInSEL=null,t.PrevInSEL=null);},e.Clipper.prototype.ProcessHorizontals=function(){for(var t={};this.PopEdgeFromSEL(t);)this.ProcessHorizontal(t.v);},e.Clipper.prototype.GetHorzDirection=function(t,i){t.Bot.X<t.Top.X?(i.Left=t.Bot.X,i.Right=t.Top.X,i.Dir=e.Direction.dLeftToRight):(i.Left=t.Top.X,i.Right=t.Bot.X,i.Dir=e.Direction.dRightToLeft);},e.Clipper.prototype.ProcessHorizontal=function(t){var i={Dir:null,Left:null,Right:null};this.GetHorzDirection(t,i);for(var n=i.Dir,o=i.Left,r=i.Right,s=0===t.WindDelta,l=t,p=null;null!==l.NextInLML&&e.ClipperBase.IsHorizontal(l.NextInLML);)l=l.NextInLML;null===l.NextInLML&&(p=this.GetMaximaPair(l));var u=this.m_Maxima;if(null!==u)if(n===e.Direction.dLeftToRight){for(;null!==u&&u.X<=t.Bot.X;)u=u.Next;null!==u&&u.X>=l.Top.X&&(u=null);}else {for(;null!==u.Next&&u.Next.X<t.Bot.X;)u=u.Next;u.X<=l.Top.X&&(u=null);}for(var h=null;;){for(var a=t===l,f=this.GetNextInAEL(t,n);null!==f;){if(null!==u)if(n===e.Direction.dLeftToRight)for(;null!==u&&u.X<f.Curr.X;)t.OutIdx>=0&&!s&&this.AddOutPt(t,new e.IntPoint2(u.X,t.Bot.Y)),u=u.Next;else for(;null!==u&&u.X>f.Curr.X;)t.OutIdx>=0&&!s&&this.AddOutPt(t,new e.IntPoint2(u.X,t.Bot.Y)),u=u.Prev;if(n===e.Direction.dLeftToRight&&f.Curr.X>r||n===e.Direction.dRightToLeft&&f.Curr.X<o)break;if(f.Curr.X===t.Top.X&&null!==t.NextInLML&&f.Dx<t.NextInLML.Dx)break;if(t.OutIdx>=0&&!s){e.use_xyz&&(n===e.Direction.dLeftToRight?this.SetZ(f.Curr,t,f):this.SetZ(f.Curr,f,t)),h=this.AddOutPt(t,f.Curr);for(var d=this.m_SortedEdges;null!==d;){if(d.OutIdx>=0&&this.HorzSegmentsOverlap(t.Bot.X,t.Top.X,d.Bot.X,d.Top.X)){var P=this.GetLastOutPt(d);this.AddJoin(P,h,d.Top);}d=d.NextInSEL;}this.AddGhostJoin(h,t.Bot);}if(f===p&&a)return t.OutIdx>=0&&this.AddLocalMaxPoly(t,p,t.Top),this.DeleteFromAEL(t),void this.DeleteFromAEL(p);if(n===e.Direction.dLeftToRight){var m=new e.IntPoint2(f.Curr.X,t.Curr.Y);this.IntersectEdges(t,f,m);}else {m=new e.IntPoint2(f.Curr.X,t.Curr.Y);this.IntersectEdges(f,t,m);}var y=this.GetNextInAEL(f,n);this.SwapPositionsInAEL(t,f),f=y;}if(null===t.NextInLML||!e.ClipperBase.IsHorizontal(t.NextInLML))break;(t=this.UpdateEdgeIntoAEL(t)).OutIdx>=0&&this.AddOutPt(t,t.Bot),i={Dir:n,Left:o,Right:r},this.GetHorzDirection(t,i),n=i.Dir,o=i.Left,r=i.Right;}if(t.OutIdx>=0&&null===h){h=this.GetLastOutPt(t);for(d=this.m_SortedEdges;null!==d;){if(d.OutIdx>=0&&this.HorzSegmentsOverlap(t.Bot.X,t.Top.X,d.Bot.X,d.Top.X)){P=this.GetLastOutPt(d);this.AddJoin(P,h,d.Top);}d=d.NextInSEL;}this.AddGhostJoin(h,t.Top);}if(null!==t.NextInLML)if(t.OutIdx>=0){if(h=this.AddOutPt(t,t.Top),0===(t=this.UpdateEdgeIntoAEL(t)).WindDelta)return;var c=t.PrevInAEL;y=t.NextInAEL;if(null!==c&&c.Curr.X===t.Bot.X&&c.Curr.Y===t.Bot.Y&&0===c.WindDelta&&c.OutIdx>=0&&c.Curr.Y>c.Top.Y&&e.ClipperBase.SlopesEqual3(t,c,this.m_UseFullRange)){P=this.AddOutPt(c,t.Bot);this.AddJoin(h,P,t.Top);}else if(null!==y&&y.Curr.X===t.Bot.X&&y.Curr.Y===t.Bot.Y&&0!==y.WindDelta&&y.OutIdx>=0&&y.Curr.Y>y.Top.Y&&e.ClipperBase.SlopesEqual3(t,y,this.m_UseFullRange)){P=this.AddOutPt(y,t.Bot);this.AddJoin(h,P,t.Top);}}else t=this.UpdateEdgeIntoAEL(t);else t.OutIdx>=0&&this.AddOutPt(t,t.Top),this.DeleteFromAEL(t);},e.Clipper.prototype.GetNextInAEL=function(t,i){return i===e.Direction.dLeftToRight?t.NextInAEL:t.PrevInAEL},e.Clipper.prototype.IsMinima=function(t){return null!==t&&t.Prev.NextInLML!==t&&t.Next.NextInLML!==t},e.Clipper.prototype.IsMaxima=function(t,e){return null!==t&&t.Top.Y===e&&null===t.NextInLML},e.Clipper.prototype.IsIntermediate=function(t,e){return t.Top.Y===e&&null!==t.NextInLML},e.Clipper.prototype.GetMaximaPair=function(t){return e.IntPoint.op_Equality(t.Next.Top,t.Top)&&null===t.Next.NextInLML?t.Next:e.IntPoint.op_Equality(t.Prev.Top,t.Top)&&null===t.Prev.NextInLML?t.Prev:null},e.Clipper.prototype.GetMaximaPairEx=function(t){var i=this.GetMaximaPair(t);return null===i||i.OutIdx===e.ClipperBase.Skip||i.NextInAEL===i.PrevInAEL&&!e.ClipperBase.IsHorizontal(i)?null:i},e.Clipper.prototype.ProcessIntersections=function(t){if(null===this.m_ActiveEdges)return !0;try{if(this.BuildIntersectList(t),0===this.m_IntersectList.length)return !0;if(1!==this.m_IntersectList.length&&!this.FixupIntersectionOrder())return !1;this.ProcessIntersectList();}catch(t){this.m_SortedEdges=null,this.m_IntersectList.length=0,e.Error("ProcessIntersections error");}return this.m_SortedEdges=null,!0},e.Clipper.prototype.BuildIntersectList=function(t){if(null!==this.m_ActiveEdges){var i=this.m_ActiveEdges;for(this.m_SortedEdges=i;null!==i;)i.PrevInSEL=i.PrevInAEL,i.NextInSEL=i.NextInAEL,i.Curr.X=e.Clipper.TopX(i,t),i=i.NextInAEL;for(var n=!0;n&&null!==this.m_SortedEdges;){for(n=!1,i=this.m_SortedEdges;null!==i.NextInSEL;){var o=i.NextInSEL,r=new e.IntPoint0;if(i.Curr.X>o.Curr.X){this.IntersectPoint(i,o,r),r.Y<t&&(r=new e.IntPoint2(e.Clipper.TopX(i,t),t));var s=new e.IntersectNode;s.Edge1=i,s.Edge2=o,s.Pt.X=r.X,s.Pt.Y=r.Y,e.use_xyz&&(s.Pt.Z=r.Z),this.m_IntersectList.push(s),this.SwapPositionsInSEL(i,o),n=!0;}else i=o;}if(null===i.PrevInSEL)break;i.PrevInSEL.NextInSEL=null;}this.m_SortedEdges=null;}},e.Clipper.prototype.EdgesAdjacent=function(t){return t.Edge1.NextInSEL===t.Edge2||t.Edge1.PrevInSEL===t.Edge2},e.Clipper.IntersectNodeSort=function(t,e){return e.Pt.Y-t.Pt.Y},e.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var t=this.m_IntersectList.length,e=0;e<t;e++){if(!this.EdgesAdjacent(this.m_IntersectList[e])){for(var i=e+1;i<t&&!this.EdgesAdjacent(this.m_IntersectList[i]);)i++;if(i===t)return !1;var n=this.m_IntersectList[e];this.m_IntersectList[e]=this.m_IntersectList[i],this.m_IntersectList[i]=n;}this.SwapPositionsInSEL(this.m_IntersectList[e].Edge1,this.m_IntersectList[e].Edge2);}return !0},e.Clipper.prototype.ProcessIntersectList=function(){for(var t=0,e=this.m_IntersectList.length;t<e;t++){var i=this.m_IntersectList[t];this.IntersectEdges(i.Edge1,i.Edge2,i.Pt),this.SwapPositionsInAEL(i.Edge1,i.Edge2);}this.m_IntersectList.length=0;};r.msie?e.Clipper.Round=function(t){return t<0?Math.ceil(t-.5):Math.round(t)}:r.chromium?e.Clipper.Round=function(t){return t<0?-Math.round(Math.abs(t)):Math.round(t)}:r.safari?e.Clipper.Round=function(t){return t<0?(t-=.5)<-2147483648?Math.ceil(t):0|t:(t+=.5)>2147483647?Math.floor(t):0|t}:e.Clipper.Round=function(t){return t<0?Math.ceil(t-.5):Math.floor(t+.5)},e.Clipper.TopX=function(t,i){return i===t.Top.Y?t.Top.X:t.Bot.X+e.Clipper.Round(t.Dx*(i-t.Bot.Y))},e.Clipper.prototype.IntersectPoint=function(t,i,n){var o,r;if(n.X=0,n.Y=0,t.Dx===i.Dx)return n.Y=t.Curr.Y,void(n.X=e.Clipper.TopX(t,n.Y));if(0===t.Delta.X)n.X=t.Bot.X,e.ClipperBase.IsHorizontal(i)?n.Y=i.Bot.Y:(r=i.Bot.Y-i.Bot.X/i.Dx,n.Y=e.Clipper.Round(n.X/i.Dx+r));else if(0===i.Delta.X)n.X=i.Bot.X,e.ClipperBase.IsHorizontal(t)?n.Y=t.Bot.Y:(o=t.Bot.Y-t.Bot.X/t.Dx,n.Y=e.Clipper.Round(n.X/t.Dx+o));else {o=t.Bot.X-t.Bot.Y*t.Dx;var s=((r=i.Bot.X-i.Bot.Y*i.Dx)-o)/(t.Dx-i.Dx);n.Y=e.Clipper.Round(s),Math.abs(t.Dx)<Math.abs(i.Dx)?n.X=e.Clipper.Round(t.Dx*s+o):n.X=e.Clipper.Round(i.Dx*s+r);}if(n.Y<t.Top.Y||n.Y<i.Top.Y){if(t.Top.Y>i.Top.Y)return n.Y=t.Top.Y,n.X=e.Clipper.TopX(i,t.Top.Y),n.X<t.Top.X;n.Y=i.Top.Y,Math.abs(t.Dx)<Math.abs(i.Dx)?n.X=e.Clipper.TopX(t,n.Y):n.X=e.Clipper.TopX(i,n.Y);}n.Y>t.Curr.Y&&(n.Y=t.Curr.Y,Math.abs(t.Dx)>Math.abs(i.Dx)?n.X=e.Clipper.TopX(i,n.Y):n.X=e.Clipper.TopX(t,n.Y));},e.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(t){for(var i=this.m_ActiveEdges;null!==i;){var n=this.IsMaxima(i,t);if(n){var o=this.GetMaximaPairEx(i);n=null===o||!e.ClipperBase.IsHorizontal(o);}if(n){this.StrictlySimple&&this.InsertMaxima(i.Top.X);var r=i.PrevInAEL;this.DoMaxima(i),i=null===r?this.m_ActiveEdges:r.NextInAEL;}else {if(this.IsIntermediate(i,t)&&e.ClipperBase.IsHorizontal(i.NextInLML)?((i=this.UpdateEdgeIntoAEL(i)).OutIdx>=0&&this.AddOutPt(i,i.Bot),this.AddEdgeToSEL(i)):(i.Curr.X=e.Clipper.TopX(i,t),i.Curr.Y=t),e.use_xyz&&(i.Top.Y===t?i.Curr.Z=i.Top.Z:i.Bot.Y===t?i.Curr.Z=i.Bot.Z:i.Curr.Z=0),this.StrictlySimple){r=i.PrevInAEL;if(i.OutIdx>=0&&0!==i.WindDelta&&null!==r&&r.OutIdx>=0&&r.Curr.X===i.Curr.X&&0!==r.WindDelta){var s=new e.IntPoint1(i.Curr);e.use_xyz&&this.SetZ(s,r,i);var l=this.AddOutPt(r,s),p=this.AddOutPt(i,s);this.AddJoin(l,p,s);}}i=i.NextInAEL;}}for(this.ProcessHorizontals(),this.m_Maxima=null,i=this.m_ActiveEdges;null!==i;){if(this.IsIntermediate(i,t)){l=null;i.OutIdx>=0&&(l=this.AddOutPt(i,i.Top));r=(i=this.UpdateEdgeIntoAEL(i)).PrevInAEL;var u=i.NextInAEL;if(null!==r&&r.Curr.X===i.Bot.X&&r.Curr.Y===i.Bot.Y&&null!==l&&r.OutIdx>=0&&r.Curr.Y===r.Top.Y&&e.ClipperBase.SlopesEqual5(i.Curr,i.Top,r.Curr,r.Top,this.m_UseFullRange)&&0!==i.WindDelta&&0!==r.WindDelta){p=this.AddOutPt(ePrev2,i.Bot);this.AddJoin(l,p,i.Top);}else if(null!==u&&u.Curr.X===i.Bot.X&&u.Curr.Y===i.Bot.Y&&null!==l&&u.OutIdx>=0&&u.Curr.Y===u.Top.Y&&e.ClipperBase.SlopesEqual5(i.Curr,i.Top,u.Curr,u.Top,this.m_UseFullRange)&&0!==i.WindDelta&&0!==u.WindDelta){p=this.AddOutPt(u,i.Bot);this.AddJoin(l,p,i.Top);}}i=i.NextInAEL;}},e.Clipper.prototype.DoMaxima=function(t){var i=this.GetMaximaPairEx(t);if(null===i)return t.OutIdx>=0&&this.AddOutPt(t,t.Top),void this.DeleteFromAEL(t);for(var n=t.NextInAEL;null!==n&&n!==i;)this.IntersectEdges(t,n,t.Top),this.SwapPositionsInAEL(t,n),n=t.NextInAEL;-1===t.OutIdx&&-1===i.OutIdx?(this.DeleteFromAEL(t),this.DeleteFromAEL(i)):t.OutIdx>=0&&i.OutIdx>=0?(t.OutIdx>=0&&this.AddLocalMaxPoly(t,i,t.Top),this.DeleteFromAEL(t),this.DeleteFromAEL(i)):e.use_lines&&0===t.WindDelta?(t.OutIdx>=0&&(this.AddOutPt(t,t.Top),t.OutIdx=e.ClipperBase.Unassigned),this.DeleteFromAEL(t),i.OutIdx>=0&&(this.AddOutPt(i,t.Top),i.OutIdx=e.ClipperBase.Unassigned),this.DeleteFromAEL(i)):e.Error("DoMaxima error");},e.Clipper.ReversePaths=function(t){for(var e=0,i=t.length;e<i;e++)t[e].reverse();},e.Clipper.Orientation=function(t){return e.Clipper.Area(t)>=0},e.Clipper.prototype.PointCount=function(t){if(null===t)return 0;var e=0,i=t;do{e++,i=i.Next;}while(i!==t);return e},e.Clipper.prototype.BuildResult=function(t){e.Clear(t);for(var i=0,n=this.m_PolyOuts.length;i<n;i++){var o=this.m_PolyOuts[i];if(null!==o.Pts){var r=o.Pts.Prev,s=this.PointCount(r);if(!(s<2)){for(var l=new Array(s),p=0;p<s;p++)l[p]=r.Pt,r=r.Prev;t.push(l);}}}},e.Clipper.prototype.BuildResult2=function(t){t.Clear();for(var i=0,n=this.m_PolyOuts.length;i<n;i++){var o=this.m_PolyOuts[i],r=this.PointCount(o.Pts);if(!(o.IsOpen&&r<2||!o.IsOpen&&r<3)){this.FixHoleLinkage(o);var s=new e.PolyNode;t.m_AllPolys.push(s),o.PolyNode=s,s.m_polygon.length=r;for(var l=o.Pts.Prev,p=0;p<r;p++)s.m_polygon[p]=l.Pt,l=l.Prev;}}for(i=0,n=this.m_PolyOuts.length;i<n;i++){null!==(o=this.m_PolyOuts[i]).PolyNode&&(o.IsOpen?(o.PolyNode.IsOpen=!0,t.AddChild(o.PolyNode)):null!==o.FirstLeft&&null!==o.FirstLeft.PolyNode?o.FirstLeft.PolyNode.AddChild(o.PolyNode):t.AddChild(o.PolyNode));}},e.Clipper.prototype.FixupOutPolyline=function(t){for(var i=t.Pts,n=i.Prev;i!==n;)if(i=i.Next,e.IntPoint.op_Equality(i.Pt,i.Prev.Pt)){i===n&&(n=i.Prev);var o=i.Prev;o.Next=i.Next,i.Next.Prev=o,i=o;}i===i.Prev&&(t.Pts=null);},e.Clipper.prototype.FixupOutPolygon=function(t){var i=null;t.BottomPt=null;for(var n=t.Pts,o=this.PreserveCollinear||this.StrictlySimple;;){if(n.Prev===n||n.Prev===n.Next)return void(t.Pts=null);if(e.IntPoint.op_Equality(n.Pt,n.Next.Pt)||e.IntPoint.op_Equality(n.Pt,n.Prev.Pt)||e.ClipperBase.SlopesEqual4(n.Prev.Pt,n.Pt,n.Next.Pt,this.m_UseFullRange)&&(!o||!this.Pt2IsBetweenPt1AndPt3(n.Prev.Pt,n.Pt,n.Next.Pt)))i=null,n.Prev.Next=n.Next,n.Next.Prev=n.Prev,n=n.Prev;else {if(n===i)break;null===i&&(i=n),n=n.Next;}}t.Pts=n;},e.Clipper.prototype.DupOutPt=function(t,i){var n=new e.OutPt;return n.Pt.X=t.Pt.X,n.Pt.Y=t.Pt.Y,e.use_xyz&&(n.Pt.Z=t.Pt.Z),n.Idx=t.Idx,i?(n.Next=t.Next,n.Prev=t,t.Next.Prev=n,t.Next=n):(n.Prev=t.Prev,n.Next=t,t.Prev.Next=n,t.Prev=n),n},e.Clipper.prototype.GetOverlap=function(t,e,i,n,o){return t<e?i<n?(o.Left=Math.max(t,i),o.Right=Math.min(e,n)):(o.Left=Math.max(t,n),o.Right=Math.min(e,i)):i<n?(o.Left=Math.max(e,i),o.Right=Math.min(t,n)):(o.Left=Math.max(e,n),o.Right=Math.min(t,i)),o.Left<o.Right},e.Clipper.prototype.JoinHorz=function(t,i,n,o,r,s){var l=t.Pt.X>i.Pt.X?e.Direction.dRightToLeft:e.Direction.dLeftToRight,p=n.Pt.X>o.Pt.X?e.Direction.dRightToLeft:e.Direction.dLeftToRight;if(l===p)return !1;if(l===e.Direction.dLeftToRight){for(;t.Next.Pt.X<=r.X&&t.Next.Pt.X>=t.Pt.X&&t.Next.Pt.Y===r.Y;)t=t.Next;s&&t.Pt.X!==r.X&&(t=t.Next),i=this.DupOutPt(t,!s),e.IntPoint.op_Inequality(i.Pt,r)&&((t=i).Pt.X=r.X,t.Pt.Y=r.Y,e.use_xyz&&(t.Pt.Z=r.Z),i=this.DupOutPt(t,!s));}else {for(;t.Next.Pt.X>=r.X&&t.Next.Pt.X<=t.Pt.X&&t.Next.Pt.Y===r.Y;)t=t.Next;s||t.Pt.X===r.X||(t=t.Next),i=this.DupOutPt(t,s),e.IntPoint.op_Inequality(i.Pt,r)&&((t=i).Pt.X=r.X,t.Pt.Y=r.Y,e.use_xyz&&(t.Pt.Z=r.Z),i=this.DupOutPt(t,s));}if(p===e.Direction.dLeftToRight){for(;n.Next.Pt.X<=r.X&&n.Next.Pt.X>=n.Pt.X&&n.Next.Pt.Y===r.Y;)n=n.Next;s&&n.Pt.X!==r.X&&(n=n.Next),o=this.DupOutPt(n,!s),e.IntPoint.op_Inequality(o.Pt,r)&&((n=o).Pt.X=r.X,n.Pt.Y=r.Y,e.use_xyz&&(n.Pt.Z=r.Z),o=this.DupOutPt(n,!s));}else {for(;n.Next.Pt.X>=r.X&&n.Next.Pt.X<=n.Pt.X&&n.Next.Pt.Y===r.Y;)n=n.Next;s||n.Pt.X===r.X||(n=n.Next),o=this.DupOutPt(n,s),e.IntPoint.op_Inequality(o.Pt,r)&&((n=o).Pt.X=r.X,n.Pt.Y=r.Y,e.use_xyz&&(n.Pt.Z=r.Z),o=this.DupOutPt(n,s));}return l===e.Direction.dLeftToRight===s?(t.Prev=n,n.Next=t,i.Next=o,o.Prev=i):(t.Next=n,n.Prev=t,i.Prev=o,o.Next=i),!0},e.Clipper.prototype.JoinPoints=function(t,i,n){var o=t.OutPt1,r=new e.OutPt,s=t.OutPt2,l=new e.OutPt,p=t.OutPt1.Pt.Y===t.OffPt.Y;if(p&&e.IntPoint.op_Equality(t.OffPt,t.OutPt1.Pt)&&e.IntPoint.op_Equality(t.OffPt,t.OutPt2.Pt)){if(i!==n)return !1;for(r=t.OutPt1.Next;r!==o&&e.IntPoint.op_Equality(r.Pt,t.OffPt);)r=r.Next;var u=r.Pt.Y>t.OffPt.Y;for(l=t.OutPt2.Next;l!==s&&e.IntPoint.op_Equality(l.Pt,t.OffPt);)l=l.Next;return u!==l.Pt.Y>t.OffPt.Y&&(u?(r=this.DupOutPt(o,!1),l=this.DupOutPt(s,!0),o.Prev=s,s.Next=o,r.Next=l,l.Prev=r,t.OutPt1=o,t.OutPt2=r,!0):(r=this.DupOutPt(o,!0),l=this.DupOutPt(s,!1),o.Next=s,s.Prev=o,r.Prev=l,l.Next=r,t.OutPt1=o,t.OutPt2=r,!0))}if(p){for(r=o;o.Prev.Pt.Y===o.Pt.Y&&o.Prev!==r&&o.Prev!==s;)o=o.Prev;for(;r.Next.Pt.Y===r.Pt.Y&&r.Next!==o&&r.Next!==s;)r=r.Next;if(r.Next===o||r.Next===s)return !1;for(l=s;s.Prev.Pt.Y===s.Pt.Y&&s.Prev!==l&&s.Prev!==r;)s=s.Prev;for(;l.Next.Pt.Y===l.Pt.Y&&l.Next!==s&&l.Next!==o;)l=l.Next;if(l.Next===s||l.Next===o)return !1;var h={Left:null,Right:null};if(!this.GetOverlap(o.Pt.X,r.Pt.X,s.Pt.X,l.Pt.X,h))return !1;var a,f=h.Left,d=h.Right,P=new e.IntPoint0;return o.Pt.X>=f&&o.Pt.X<=d?(P.X=o.Pt.X,P.Y=o.Pt.Y,e.use_xyz&&(P.Z=o.Pt.Z),a=o.Pt.X>r.Pt.X):s.Pt.X>=f&&s.Pt.X<=d?(P.X=s.Pt.X,P.Y=s.Pt.Y,e.use_xyz&&(P.Z=s.Pt.Z),a=s.Pt.X>l.Pt.X):r.Pt.X>=f&&r.Pt.X<=d?(P.X=r.Pt.X,P.Y=r.Pt.Y,e.use_xyz&&(P.Z=r.Pt.Z),a=r.Pt.X>o.Pt.X):(P.X=l.Pt.X,P.Y=l.Pt.Y,e.use_xyz&&(P.Z=l.Pt.Z),a=l.Pt.X>s.Pt.X),t.OutPt1=o,t.OutPt2=s,this.JoinHorz(o,r,s,l,P,a)}for(r=o.Next;e.IntPoint.op_Equality(r.Pt,o.Pt)&&r!==o;)r=r.Next;var m=r.Pt.Y>o.Pt.Y||!e.ClipperBase.SlopesEqual4(o.Pt,r.Pt,t.OffPt,this.m_UseFullRange);if(m){for(r=o.Prev;e.IntPoint.op_Equality(r.Pt,o.Pt)&&r!==o;)r=r.Prev;if(r.Pt.Y>o.Pt.Y||!e.ClipperBase.SlopesEqual4(o.Pt,r.Pt,t.OffPt,this.m_UseFullRange))return !1}for(l=s.Next;e.IntPoint.op_Equality(l.Pt,s.Pt)&&l!==s;)l=l.Next;var y=l.Pt.Y>s.Pt.Y||!e.ClipperBase.SlopesEqual4(s.Pt,l.Pt,t.OffPt,this.m_UseFullRange);if(y){for(l=s.Prev;e.IntPoint.op_Equality(l.Pt,s.Pt)&&l!==s;)l=l.Prev;if(l.Pt.Y>s.Pt.Y||!e.ClipperBase.SlopesEqual4(s.Pt,l.Pt,t.OffPt,this.m_UseFullRange))return !1}return r!==o&&l!==s&&r!==l&&(i!==n||m!==y)&&(m?(r=this.DupOutPt(o,!1),l=this.DupOutPt(s,!0),o.Prev=s,s.Next=o,r.Next=l,l.Prev=r,t.OutPt1=o,t.OutPt2=r,!0):(r=this.DupOutPt(o,!0),l=this.DupOutPt(s,!1),o.Next=s,s.Prev=o,r.Prev=l,l.Next=r,t.OutPt1=o,t.OutPt2=r,!0))},e.Clipper.GetBounds=function(t){for(var i=0,n=t.length;i<n&&0===t[i].length;)i++;if(i===n)return new e.IntRect(0,0,0,0);var o=new e.IntRect;for(o.left=t[i][0].X,o.right=o.left,o.top=t[i][0].Y,o.bottom=o.top;i<n;i++)for(var r=0,s=t[i].length;r<s;r++)t[i][r].X<o.left?o.left=t[i][r].X:t[i][r].X>o.right&&(o.right=t[i][r].X),t[i][r].Y<o.top?o.top=t[i][r].Y:t[i][r].Y>o.bottom&&(o.bottom=t[i][r].Y);return o},e.Clipper.prototype.GetBounds2=function(t){var i=t,n=new e.IntRect;for(n.left=t.Pt.X,n.right=t.Pt.X,n.top=t.Pt.Y,n.bottom=t.Pt.Y,t=t.Next;t!==i;)t.Pt.X<n.left&&(n.left=t.Pt.X),t.Pt.X>n.right&&(n.right=t.Pt.X),t.Pt.Y<n.top&&(n.top=t.Pt.Y),t.Pt.Y>n.bottom&&(n.bottom=t.Pt.Y),t=t.Next;return n},e.Clipper.PointInPolygon=function(t,e){var i=0,n=e.length;if(n<3)return 0;for(var o=e[0],r=1;r<=n;++r){var s=r===n?e[0]:e[r];if(s.Y===t.Y&&(s.X===t.X||o.Y===t.Y&&s.X>t.X==o.X<t.X))return -1;if(o.Y<t.Y!=s.Y<t.Y)if(o.X>=t.X)if(s.X>t.X)i=1-i;else {if(0===(l=(o.X-t.X)*(s.Y-t.Y)-(s.X-t.X)*(o.Y-t.Y)))return -1;l>0==s.Y>o.Y&&(i=1-i);}else if(s.X>t.X){var l;if(0===(l=(o.X-t.X)*(s.Y-t.Y)-(s.X-t.X)*(o.Y-t.Y)))return -1;l>0==s.Y>o.Y&&(i=1-i);}o=s;}return i},e.Clipper.prototype.PointInPolygon=function(t,e){var i=0,n=e,o=t.X,r=t.Y,s=e.Pt.X,l=e.Pt.Y;do{var p=(e=e.Next).Pt.X,u=e.Pt.Y;if(u===r&&(p===o||l===r&&p>o==s<o))return -1;if(l<r!=u<r)if(s>=o)if(p>o)i=1-i;else {if(0===(h=(s-o)*(u-r)-(p-o)*(l-r)))return -1;h>0==u>l&&(i=1-i);}else if(p>o){var h;if(0===(h=(s-o)*(u-r)-(p-o)*(l-r)))return -1;h>0==u>l&&(i=1-i);}s=p,l=u;}while(n!==e);return i},e.Clipper.prototype.Poly2ContainsPoly1=function(t,e){var i=t;do{var n=this.PointInPolygon(i.Pt,e);if(n>=0)return n>0;i=i.Next;}while(i!==t);return !0},e.Clipper.prototype.FixupFirstLefts1=function(t,i){for(var n,o,r=0,s=this.m_PolyOuts.length;r<s;r++)n=this.m_PolyOuts[r],o=e.Clipper.ParseFirstLeft(n.FirstLeft),null!==n.Pts&&o===t&&this.Poly2ContainsPoly1(n.Pts,i.Pts)&&(n.FirstLeft=i);},e.Clipper.prototype.FixupFirstLefts2=function(t,i){for(var n,o,r=i.FirstLeft,s=0,l=this.m_PolyOuts.length;s<l;s++)null!==(n=this.m_PolyOuts[s]).Pts&&n!==i&&n!==t&&((o=e.Clipper.ParseFirstLeft(n.FirstLeft))!==r&&o!==t&&o!==i||(this.Poly2ContainsPoly1(n.Pts,t.Pts)?n.FirstLeft=t:this.Poly2ContainsPoly1(n.Pts,i.Pts)?n.FirstLeft=i:n.FirstLeft!==t&&n.FirstLeft!==i||(n.FirstLeft=r)));},e.Clipper.prototype.FixupFirstLefts3=function(t,i){for(var n,o,r=0,s=this.m_PolyOuts.length;r<s;r++)n=this.m_PolyOuts[r],o=e.Clipper.ParseFirstLeft(n.FirstLeft),null!==n.Pts&&o===t&&(n.FirstLeft=i);},e.Clipper.ParseFirstLeft=function(t){for(;null!==t&&null===t.Pts;)t=t.FirstLeft;return t},e.Clipper.prototype.JoinCommonEdges=function(){for(var t=0,e=this.m_Joins.length;t<e;t++){var i,n=this.m_Joins[t],o=this.GetOutRec(n.OutPt1.Idx),r=this.GetOutRec(n.OutPt2.Idx);if(null!==o.Pts&&null!==r.Pts)if(!o.IsOpen&&!r.IsOpen)i=o===r?o:this.OutRec1RightOfOutRec2(o,r)?r:this.OutRec1RightOfOutRec2(r,o)?o:this.GetLowermostRec(o,r),this.JoinPoints(n,o,r)&&(o===r?(o.Pts=n.OutPt1,o.BottomPt=null,(r=this.CreateOutRec()).Pts=n.OutPt2,this.UpdateOutPtIdxs(r),this.Poly2ContainsPoly1(r.Pts,o.Pts)?(r.IsHole=!o.IsHole,r.FirstLeft=o,this.m_UsingPolyTree&&this.FixupFirstLefts2(r,o),(r.IsHole^this.ReverseSolution)==this.Area$1(r)>0&&this.ReversePolyPtLinks(r.Pts)):this.Poly2ContainsPoly1(o.Pts,r.Pts)?(r.IsHole=o.IsHole,o.IsHole=!r.IsHole,r.FirstLeft=o.FirstLeft,o.FirstLeft=r,this.m_UsingPolyTree&&this.FixupFirstLefts2(o,r),(o.IsHole^this.ReverseSolution)==this.Area$1(o)>0&&this.ReversePolyPtLinks(o.Pts)):(r.IsHole=o.IsHole,r.FirstLeft=o.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(o,r))):(r.Pts=null,r.BottomPt=null,r.Idx=o.Idx,o.IsHole=i.IsHole,i===r&&(o.FirstLeft=r.FirstLeft),r.FirstLeft=o,this.m_UsingPolyTree&&this.FixupFirstLefts3(r,o)));}},e.Clipper.prototype.UpdateOutPtIdxs=function(t){var e=t.Pts;do{e.Idx=t.Idx,e=e.Prev;}while(e!==t.Pts)},e.Clipper.prototype.DoSimplePolygons=function(){for(var t=0;t<this.m_PolyOuts.length;){var i=this.m_PolyOuts[t++],n=i.Pts;if(null!==n&&!i.IsOpen)do{for(var o=n.Next;o!==i.Pts;){if(e.IntPoint.op_Equality(n.Pt,o.Pt)&&o.Next!==n&&o.Prev!==n){var r=n.Prev,s=o.Prev;n.Prev=s,s.Next=n,o.Prev=r,r.Next=o,i.Pts=n;var l=this.CreateOutRec();l.Pts=o,this.UpdateOutPtIdxs(l),this.Poly2ContainsPoly1(l.Pts,i.Pts)?(l.IsHole=!i.IsHole,l.FirstLeft=i,this.m_UsingPolyTree&&this.FixupFirstLefts2(l,i)):this.Poly2ContainsPoly1(i.Pts,l.Pts)?(l.IsHole=i.IsHole,i.IsHole=!l.IsHole,l.FirstLeft=i.FirstLeft,i.FirstLeft=l,this.m_UsingPolyTree&&this.FixupFirstLefts2(i,l)):(l.IsHole=i.IsHole,l.FirstLeft=i.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(i,l)),o=n;}o=o.Next;}n=n.Next;}while(n!==i.Pts)}},e.Clipper.Area=function(t){if(!Array.isArray(t))return 0;var e=t.length;if(e<3)return 0;for(var i=0,n=0,o=e-1;n<e;++n)i+=(t[o].X+t[n].X)*(t[o].Y-t[n].Y),o=n;return .5*-i},e.Clipper.prototype.Area=function(t){var e=t;if(null===t)return 0;var i=0;do{i+=(t.Prev.Pt.X+t.Pt.X)*(t.Prev.Pt.Y-t.Pt.Y),t=t.Next;}while(t!==e);return .5*i},e.Clipper.prototype.Area$1=function(t){return this.Area(t.Pts)},e.Clipper.SimplifyPolygon=function(t,i){var n=new Array,o=new e.Clipper(0);return o.StrictlySimple=!0,o.AddPath(t,e.PolyType.ptSubject,!0),o.Execute(e.ClipType.ctUnion,n,i,i),n},e.Clipper.SimplifyPolygons=function(t,i){void 0===i&&(i=e.PolyFillType.pftEvenOdd);var n=new Array,o=new e.Clipper(0);return o.StrictlySimple=!0,o.AddPaths(t,e.PolyType.ptSubject,!0),o.Execute(e.ClipType.ctUnion,n,i,i),n},e.Clipper.DistanceSqrd=function(t,e){var i=t.X-e.X,n=t.Y-e.Y;return i*i+n*n},e.Clipper.DistanceFromLineSqrd=function(t,e,i){var n=e.Y-i.Y,o=i.X-e.X,r=n*e.X+o*e.Y;return (r=n*t.X+o*t.Y-r)*r/(n*n+o*o)},e.Clipper.SlopesNearCollinear=function(t,i,n,o){return Math.abs(t.X-i.X)>Math.abs(t.Y-i.Y)?t.X>i.X==t.X<n.X?e.Clipper.DistanceFromLineSqrd(t,i,n)<o:i.X>t.X==i.X<n.X?e.Clipper.DistanceFromLineSqrd(i,t,n)<o:e.Clipper.DistanceFromLineSqrd(n,t,i)<o:t.Y>i.Y==t.Y<n.Y?e.Clipper.DistanceFromLineSqrd(t,i,n)<o:i.Y>t.Y==i.Y<n.Y?e.Clipper.DistanceFromLineSqrd(i,t,n)<o:e.Clipper.DistanceFromLineSqrd(n,t,i)<o},e.Clipper.PointsAreClose=function(t,e,i){var n=t.X-e.X,o=t.Y-e.Y;return n*n+o*o<=i},e.Clipper.ExcludeOp=function(t){var e=t.Prev;return e.Next=t.Next,t.Next.Prev=e,e.Idx=0,e},e.Clipper.CleanPolygon=function(t,i){void 0===i&&(i=1.415);var n=t.length;if(0===n)return new Array;for(var o=new Array(n),r=0;r<n;++r)o[r]=new e.OutPt;for(r=0;r<n;++r)o[r].Pt=t[r],o[r].Next=o[(r+1)%n],o[r].Next.Prev=o[r],o[r].Idx=0;for(var s=i*i,l=o[0];0===l.Idx&&l.Next!==l.Prev;)e.Clipper.PointsAreClose(l.Pt,l.Prev.Pt,s)?(l=e.Clipper.ExcludeOp(l),n--):e.Clipper.PointsAreClose(l.Prev.Pt,l.Next.Pt,s)?(e.Clipper.ExcludeOp(l.Next),l=e.Clipper.ExcludeOp(l),n-=2):e.Clipper.SlopesNearCollinear(l.Prev.Pt,l.Pt,l.Next.Pt,s)?(l=e.Clipper.ExcludeOp(l),n--):(l.Idx=1,l=l.Next);n<3&&(n=0);var p=new Array(n);for(r=0;r<n;++r)p[r]=new e.IntPoint1(l.Pt),l=l.Next;return o=null,p},e.Clipper.CleanPolygons=function(t,i){for(var n=new Array(t.length),o=0,r=t.length;o<r;o++)n[o]=e.Clipper.CleanPolygon(t[o],i);return n},e.Clipper.Minkowski=function(t,i,n,o){var r=o?1:0,s=t.length,l=i.length,p=new Array;if(n)for(var u=0;u<l;u++){for(var h=new Array(s),a=0,f=t.length,d=t[a];a<f;d=t[++a])h[a]=new e.IntPoint2(i[u].X+d.X,i[u].Y+d.Y);p.push(h);}else for(u=0;u<l;u++){for(h=new Array(s),a=0,f=t.length,d=t[a];a<f;d=t[++a])h[a]=new e.IntPoint2(i[u].X-d.X,i[u].Y-d.Y);p.push(h);}var P=new Array;for(u=0;u<l-1+r;u++)for(a=0;a<s;a++){var m=new Array;m.push(p[u%l][a%s]),m.push(p[(u+1)%l][a%s]),m.push(p[(u+1)%l][(a+1)%s]),m.push(p[u%l][(a+1)%s]),e.Clipper.Orientation(m)||m.reverse(),P.push(m);}return P},e.Clipper.MinkowskiSum=function(t,i,n){if(i[0]instanceof Array){u=i;for(var o=new e.Paths,r=(l=new e.Clipper,0);r<u.length;++r){var s=e.Clipper.Minkowski(t,u[r],!0,n);if(l.AddPaths(s,e.PolyType.ptSubject,!0),n){p=e.Clipper.TranslatePath(u[r],t[0]);l.AddPath(p,e.PolyType.ptClip,!0);}}return l.Execute(e.ClipType.ctUnion,o,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),o}var l,p=i,u=e.Clipper.Minkowski(t,p,!0,n);return (l=new e.Clipper).AddPaths(u,e.PolyType.ptSubject,!0),l.Execute(e.ClipType.ctUnion,u,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),u},e.Clipper.TranslatePath=function(t,i){for(var n=new e.Path,o=0;o<t.length;o++)n.push(new e.IntPoint2(t[o].X+i.X,t[o].Y+i.Y));return n},e.Clipper.MinkowskiDiff=function(t,i){var n=e.Clipper.Minkowski(t,i,!1,!0),o=new e.Clipper;return o.AddPaths(n,e.PolyType.ptSubject,!0),o.Execute(e.ClipType.ctUnion,n,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),n},e.Clipper.PolyTreeToPaths=function(t){var i=new Array;return e.Clipper.AddPolyNodeToPaths(t,e.Clipper.NodeType.ntAny,i),i},e.Clipper.AddPolyNodeToPaths=function(t,i,n){var o=!0;switch(i){case e.Clipper.NodeType.ntOpen:return;case e.Clipper.NodeType.ntClosed:o=!t.IsOpen;}t.m_polygon.length>0&&o&&n.push(t.m_polygon);for(var r=0,s=t.Childs(),l=s.length,p=s[r];r<l;p=s[++r])e.Clipper.AddPolyNodeToPaths(p,i,n);},e.Clipper.OpenPathsFromPolyTree=function(t){for(var i=new e.Paths,n=0,o=t.ChildCount();n<o;n++)t.Childs()[n].IsOpen&&i.push(t.Childs()[n].m_polygon);return i},e.Clipper.ClosedPathsFromPolyTree=function(t){var i=new e.Paths;return e.Clipper.AddPolyNodeToPaths(t,e.Clipper.NodeType.ntClosed,i),i},N(e.Clipper,e.ClipperBase),e.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},e.ClipperOffset=function(t,i){void 0===t&&(t=2),void 0===i&&(i=e.ClipperOffset.def_arc_tolerance),this.m_destPolys=new e.Paths,this.m_srcPoly=new e.Path,this.m_destPoly=new e.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new e.IntPoint0,this.m_polyNodes=new e.PolyNode,this.MiterLimit=t,this.ArcTolerance=i,this.m_lowest.X=-1;},e.ClipperOffset.two_pi=6.28318530717959,e.ClipperOffset.def_arc_tolerance=.25,e.ClipperOffset.prototype.Clear=function(){e.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1;},e.ClipperOffset.Round=e.Clipper.Round,e.ClipperOffset.prototype.AddPath=function(t,i,n){var o=t.length-1;if(!(o<0)){var r=new e.PolyNode;if(r.m_jointype=i,r.m_endtype=n,n===e.EndType.etClosedLine||n===e.EndType.etClosedPolygon)for(;o>0&&e.IntPoint.op_Equality(t[0],t[o]);)o--;r.m_polygon.push(t[0]);for(var s=0,l=0,p=1;p<=o;p++)e.IntPoint.op_Inequality(r.m_polygon[s],t[p])&&(s++,r.m_polygon.push(t[p]),(t[p].Y>r.m_polygon[l].Y||t[p].Y===r.m_polygon[l].Y&&t[p].X<r.m_polygon[l].X)&&(l=s));if(!(n===e.EndType.etClosedPolygon&&s<2)&&(this.m_polyNodes.AddChild(r),n===e.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new e.IntPoint2(this.m_polyNodes.ChildCount()-1,l);else {var u=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(r.m_polygon[l].Y>u.Y||r.m_polygon[l].Y===u.Y&&r.m_polygon[l].X<u.X)&&(this.m_lowest=new e.IntPoint2(this.m_polyNodes.ChildCount()-1,l));}}},e.ClipperOffset.prototype.AddPaths=function(t,e,i){for(var n=0,o=t.length;n<o;n++)this.AddPath(t[n],e,i);},e.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!e.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var t=0;t<this.m_polyNodes.ChildCount();t++){((i=this.m_polyNodes.Childs()[t]).m_endtype===e.EndType.etClosedPolygon||i.m_endtype===e.EndType.etClosedLine&&e.Clipper.Orientation(i.m_polygon))&&i.m_polygon.reverse();}else for(t=0;t<this.m_polyNodes.ChildCount();t++){var i;(i=this.m_polyNodes.Childs()[t]).m_endtype!==e.EndType.etClosedLine||e.Clipper.Orientation(i.m_polygon)||i.m_polygon.reverse();}},e.ClipperOffset.GetUnitNormal=function(t,i){var n=i.X-t.X,o=i.Y-t.Y;if(0===n&&0===o)return new e.DoublePoint2(0,0);var r=1/Math.sqrt(n*n+o*o);return n*=r,o*=r,new e.DoublePoint2(o,-n)},e.ClipperOffset.prototype.DoOffset=function(t){if(this.m_destPolys=new Array,this.m_delta=t,e.ClipperBase.near_zero(t))for(var i=0;i<this.m_polyNodes.ChildCount();i++){(r=this.m_polyNodes.Childs()[i]).m_endtype===e.EndType.etClosedPolygon&&this.m_destPolys.push(r.m_polygon);}else {var n;this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5,n=this.ArcTolerance<=0?e.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(t)*e.ClipperOffset.def_arc_tolerance?Math.abs(t)*e.ClipperOffset.def_arc_tolerance:this.ArcTolerance;var o=3.14159265358979/Math.acos(1-n/Math.abs(t));this.m_sin=Math.sin(e.ClipperOffset.two_pi/o),this.m_cos=Math.cos(e.ClipperOffset.two_pi/o),this.m_StepsPerRad=o/e.ClipperOffset.two_pi,t<0&&(this.m_sin=-this.m_sin);for(i=0;i<this.m_polyNodes.ChildCount();i++){var r=this.m_polyNodes.Childs()[i];this.m_srcPoly=r.m_polygon;var s=this.m_srcPoly.length;if(!(0===s||t<=0&&(s<3||r.m_endtype!==e.EndType.etClosedPolygon)))if(this.m_destPoly=new Array,1!==s){this.m_normals.length=0;for(f=0;f<s-1;f++)this.m_normals.push(e.ClipperOffset.GetUnitNormal(this.m_srcPoly[f],this.m_srcPoly[f+1]));if(r.m_endtype===e.EndType.etClosedLine||r.m_endtype===e.EndType.etClosedPolygon?this.m_normals.push(e.ClipperOffset.GetUnitNormal(this.m_srcPoly[s-1],this.m_srcPoly[0])):this.m_normals.push(new e.DoublePoint1(this.m_normals[s-2])),r.m_endtype===e.EndType.etClosedPolygon){var l=s-1;for(f=0;f<s;f++)l=this.OffsetPoint(f,l,r.m_jointype);this.m_destPolys.push(this.m_destPoly);}else if(r.m_endtype===e.EndType.etClosedLine){for(l=s-1,f=0;f<s;f++)l=this.OffsetPoint(f,l,r.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;var p=this.m_normals[s-1];for(f=s-1;f>0;f--)this.m_normals[f]=new e.DoublePoint2(-this.m_normals[f-1].X,-this.m_normals[f-1].Y);this.m_normals[0]=new e.DoublePoint2(-p.X,-p.Y),l=0;for(f=s-1;f>=0;f--)l=this.OffsetPoint(f,l,r.m_jointype);this.m_destPolys.push(this.m_destPoly);}else {var u;for(l=0,f=1;f<s-1;++f)l=this.OffsetPoint(f,l,r.m_jointype);if(r.m_endtype===e.EndType.etOpenButt){f=s-1;u=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[f].X+this.m_normals[f].X*t),e.ClipperOffset.Round(this.m_srcPoly[f].Y+this.m_normals[f].Y*t)),this.m_destPoly.push(u),u=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[f].X-this.m_normals[f].X*t),e.ClipperOffset.Round(this.m_srcPoly[f].Y-this.m_normals[f].Y*t)),this.m_destPoly.push(u);}else {f=s-1;l=s-2,this.m_sinA=0,this.m_normals[f]=new e.DoublePoint2(-this.m_normals[f].X,-this.m_normals[f].Y),r.m_endtype===e.EndType.etOpenSquare?this.DoSquare(f,l):this.DoRound(f,l);}for(f=s-1;f>0;f--)this.m_normals[f]=new e.DoublePoint2(-this.m_normals[f-1].X,-this.m_normals[f-1].Y);this.m_normals[0]=new e.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y);for(f=(l=s-1)-1;f>0;--f)l=this.OffsetPoint(f,l,r.m_jointype);r.m_endtype===e.EndType.etOpenButt?(u=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*t),e.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*t)),this.m_destPoly.push(u),u=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*t),e.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*t)),this.m_destPoly.push(u)):(l=1,this.m_sinA=0,r.m_endtype===e.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly);}}else {if(r.m_jointype===e.JoinType.jtRound)for(var h=1,a=0,f=1;f<=o;f++){this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+h*t),e.ClipperOffset.Round(this.m_srcPoly[0].Y+a*t)));var d=h;h=h*this.m_cos-this.m_sin*a,a=d*this.m_sin+a*this.m_cos;}else {h=-1,a=-1;for(var f=0;f<4;++f)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+h*t),e.ClipperOffset.Round(this.m_srcPoly[0].Y+a*t))),h<0?h=1:a<0?a=1:h=-1;}this.m_destPolys.push(this.m_destPoly);}}}},e.ClipperOffset.prototype.Execute=function(){var t=arguments;if(t[0]instanceof e.PolyTree){s=t[1];if((r=t[0]).Clear(),this.FixOrientations(),this.DoOffset(s),(o=new e.Clipper(0)).AddPaths(this.m_destPolys,e.PolyType.ptSubject,!0),s>0)o.Execute(e.ClipType.ctUnion,r,e.PolyFillType.pftPositive,e.PolyFillType.pftPositive);else {p=e.Clipper.GetBounds(this.m_destPolys);if((l=new e.Path).push(new e.IntPoint2(p.left-10,p.bottom+10)),l.push(new e.IntPoint2(p.right+10,p.bottom+10)),l.push(new e.IntPoint2(p.right+10,p.top-10)),l.push(new e.IntPoint2(p.left-10,p.top-10)),o.AddPath(l,e.PolyType.ptSubject,!0),o.ReverseSolution=!0,o.Execute(e.ClipType.ctUnion,r,e.PolyFillType.pftNegative,e.PolyFillType.pftNegative),1===r.ChildCount()&&r.Childs()[0].ChildCount()>0){var i=r.Childs()[0];r.Childs()[0]=i.Childs()[0],r.Childs()[0].m_Parent=r;for(var n=1;n<i.ChildCount();n++)r.AddChild(i.Childs()[n]);}else r.Clear();}}else {var o,r=t[0],s=t[1];if(e.Clear(r),this.FixOrientations(),this.DoOffset(s),(o=new e.Clipper(0)).AddPaths(this.m_destPolys,e.PolyType.ptSubject,!0),s>0)o.Execute(e.ClipType.ctUnion,r,e.PolyFillType.pftPositive,e.PolyFillType.pftPositive);else {var l,p=e.Clipper.GetBounds(this.m_destPolys);(l=new e.Path).push(new e.IntPoint2(p.left-10,p.bottom+10)),l.push(new e.IntPoint2(p.right+10,p.bottom+10)),l.push(new e.IntPoint2(p.right+10,p.top-10)),l.push(new e.IntPoint2(p.left-10,p.top-10)),o.AddPath(l,e.PolyType.ptSubject,!0),o.ReverseSolution=!0,o.Execute(e.ClipType.ctUnion,r,e.PolyFillType.pftNegative,e.PolyFillType.pftNegative),r.length>0&&r.splice(0,1);}}},e.ClipperOffset.prototype.OffsetPoint=function(t,i,n){if(this.m_sinA=this.m_normals[i].X*this.m_normals[t].Y-this.m_normals[t].X*this.m_normals[i].Y,Math.abs(this.m_sinA*this.m_delta)<1){if(this.m_normals[i].X*this.m_normals[t].X+this.m_normals[t].Y*this.m_normals[i].Y>0)return this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_normals[i].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_normals[i].Y*this.m_delta))),i}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_normals[i].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_normals[i].Y*this.m_delta))),this.m_destPoly.push(new e.IntPoint1(this.m_srcPoly[t])),this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_normals[t].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_normals[t].Y*this.m_delta)));else switch(n){case e.JoinType.jtMiter:var o=this.m_normals[t].X*this.m_normals[i].X+this.m_normals[t].Y*this.m_normals[i].Y+1;o>=this.m_miterLim?this.DoMiter(t,i,o):this.DoSquare(t,i);break;case e.JoinType.jtSquare:this.DoSquare(t,i);break;case e.JoinType.jtRound:this.DoRound(t,i);}return i=t},e.ClipperOffset.prototype.DoSquare=function(t,i){var n=Math.tan(Math.atan2(this.m_sinA,this.m_normals[i].X*this.m_normals[t].X+this.m_normals[i].Y*this.m_normals[t].Y)/4);this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_delta*(this.m_normals[i].X-this.m_normals[i].Y*n)),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_delta*(this.m_normals[i].Y+this.m_normals[i].X*n)))),this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_delta*(this.m_normals[t].X+this.m_normals[t].Y*n)),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_delta*(this.m_normals[t].Y-this.m_normals[t].X*n))));},e.ClipperOffset.prototype.DoMiter=function(t,i,n){var o=this.m_delta/n;this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+(this.m_normals[i].X+this.m_normals[t].X)*o),e.ClipperOffset.Round(this.m_srcPoly[t].Y+(this.m_normals[i].Y+this.m_normals[t].Y)*o)));},e.ClipperOffset.prototype.DoRound=function(t,i){for(var n,o=Math.atan2(this.m_sinA,this.m_normals[i].X*this.m_normals[t].X+this.m_normals[i].Y*this.m_normals[t].Y),r=Math.max(e.Cast_Int32(e.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(o))),1),s=this.m_normals[i].X,l=this.m_normals[i].Y,p=0;p<r;++p)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+s*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+l*this.m_delta))),n=s,s=s*this.m_cos-this.m_sin*l,l=n*this.m_sin+l*this.m_cos;this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_normals[t].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_normals[t].Y*this.m_delta)));},e.Error=function(t){try{throw new Error(t)}catch(t){alert(t.message);}},e.JS={},e.JS.AreaOfPolygon=function(t,i){return i||(i=1),e.Clipper.Area(t)/(i*i)},e.JS.AreaOfPolygons=function(t,i){i||(i=1);for(var n=0,o=0;o<t.length;o++)n+=e.Clipper.Area(t[o]);return n/(i*i)},e.JS.BoundsOfPath=function(t,i){return e.JS.BoundsOfPaths([t],i)},e.JS.BoundsOfPaths=function(t,i){i||(i=1);var n=e.Clipper.GetBounds(t);return n.left/=i,n.bottom/=i,n.right/=i,n.top/=i,n},e.JS.Clean=function(t,i){if(!(t instanceof Array))return [];var n=t[0]instanceof Array;t=e.JS.Clone(t);if("number"!=typeof i||null===i)return e.Error("Delta is not a number in Clean()."),t;if(0===t.length||1===t.length&&0===t[0].length||i<0)return t;n||(t=[t]);for(var o,r,s,l,p,u,h,a=t.length,f=[],d=0;d<a;d++)if(0!==(o=(r=t[d]).length))if(o<3)s=r,f.push(s);else {for(s=r,l=i*i,p=r[0],u=1,h=1;h<o;h++)(r[h].X-p.X)*(r[h].X-p.X)+(r[h].Y-p.Y)*(r[h].Y-p.Y)<=l||(s[u]=r[h],p=r[h],u++);p=r[u-1],(r[0].X-p.X)*(r[0].X-p.X)+(r[0].Y-p.Y)*(r[0].Y-p.Y)<=l&&u--,u<o&&s.splice(u,o-u),s.length&&f.push(s);}return !n&&f.length?f=f[0]:n||0!==f.length?n&&0===f.length&&(f=[[]]):f=[],f},e.JS.Clone=function(t){if(!(t instanceof Array))return [];if(0===t.length)return [];if(1===t.length&&0===t[0].length)return [[]];var e=t[0]instanceof Array;e||(t=[t]);var i,n,o,r,s=t.length,l=new Array(s);for(n=0;n<s;n++){for(i=t[n].length,r=new Array(i),o=0;o<i;o++)r[o]={X:t[n][o].X,Y:t[n][o].Y};l[n]=r;}return e||(l=l[0]),l},e.JS.Lighten=function(t,i){if(!(t instanceof Array))return [];if("number"!=typeof i||null===i)return e.Error("Tolerance is not a number in Lighten()."),e.JS.Clone(t);if(0===t.length||1===t.length&&0===t[0].length||i<0)return e.JS.Clone(t);var n,o,r,s,l,p,u,h,a,f,d,P,m,y,c,v,C=t[0]instanceof Array;C||(t=[t]);var I=t.length,x=i*i,_=[];for(n=0;n<I;n++)if(0!==(p=(r=t[n]).length)){for(s=0;s<1e6;s++){for(l=[],r[(p=r.length)-1].X!==r[0].X||r[p-1].Y!==r[0].Y?(d=1,r.push({X:r[0].X,Y:r[0].Y}),p=r.length):d=0,f=[],o=0;o<p-2;o++)u=r[o],a=r[o+1],h=r[o+2],c=u.X,v=u.Y,P=h.X-c,m=h.Y-v,0===P&&0===m||((y=((a.X-c)*P+(a.Y-v)*m)/(P*P+m*m))>1?(c=h.X,v=h.Y):y>0&&(c+=P*y,v+=m*y)),(P=a.X-c)*P+(m=a.Y-v)*m<=x&&(f[o+1]=1,o++);for(l.push({X:r[0].X,Y:r[0].Y}),o=1;o<p-1;o++)f[o]||l.push({X:r[o].X,Y:r[o].Y});if(l.push({X:r[p-1].X,Y:r[p-1].Y}),d&&r.pop(),!f.length)break;r=l;}l[(p=l.length)-1].X===l[0].X&&l[p-1].Y===l[0].Y&&l.pop(),l.length>2&&_.push(l);}return C||(_=_[0]),void 0===_&&(_=[]),_},e.JS.PerimeterOfPath=function(t,e,i){if(void 0===t)return 0;var n,o,r=Math.sqrt,s=0,l=0,p=0,u=0,h=0,a=t.length;if(a<2)return 0;for(e&&(t[a]=t[0],a++);--a;)l=(n=t[a]).X,p=n.Y,s+=r((l-(u=(o=t[a-1]).X))*(l-u)+(p-(h=o.Y))*(p-h));return e&&t.pop(),s/i},e.JS.PerimeterOfPaths=function(t,i,n){n||(n=1);for(var o=0,r=0;r<t.length;r++)o+=e.JS.PerimeterOfPath(t[r],i,n);return o},e.JS.ScaleDownPath=function(t,e){var i,n;for(e||(e=1),i=t.length;i--;)(n=t[i]).X=n.X/e,n.Y=n.Y/e;},e.JS.ScaleDownPaths=function(t,e){var i,n,o;for(e||(e=1),i=t.length;i--;)for(n=t[i].length;n--;)(o=t[i][n]).X=o.X/e,o.Y=o.Y/e;},e.JS.ScaleUpPath=function(t,e){var i,n,o=Math.round;for(e||(e=1),i=t.length;i--;)(n=t[i]).X=o(n.X*e),n.Y=o(n.Y*e);},e.JS.ScaleUpPaths=function(t,e){var i,n,o,r=Math.round;for(e||(e=1),i=t.length;i--;)for(n=t[i].length;n--;)(o=t[i][n]).X=r(o.X*e),o.Y=r(o.Y*e);},e.ExPolygons=function(){return []},e.ExPolygon=function(){this.outer=null,this.holes=null;},e.JS.AddOuterPolyNodeToExPolygons=function(t,i){var n=new e.ExPolygon;n.outer=t.Contour();var o,r,s,l,p,u,h=t.Childs(),a=h.length;for(n.holes=new Array(a),s=0;s<a;s++)for(o=h[s],n.holes[s]=o.Contour(),l=0,u=(p=o.Childs()).length;l<u;l++)r=p[l],e.JS.AddOuterPolyNodeToExPolygons(r,i);i.push(n);},e.JS.ExPolygonsToPaths=function(t){var i,n,o,r,s=new e.Paths;for(i=0,o=t.length;i<o;i++)for(s.push(t[i].outer),n=0,r=t[i].holes.length;n<r;n++)s.push(t[i].holes[n]);return s},e.JS.PolyTreeToExPolygons=function(t){var i,n,o,r,s=new e.ExPolygons;for(n=0,r=(o=t.Childs()).length;n<r;n++)i=o[n],e.JS.AddOuterPolyNodeToExPolygons(i,s);return s};}();
;const C$2=module$1.exports&&module$1.exports.Clipper?module$1.exports:self.ClipperLib;

const BL$2 = '#f1ead9', ALU = '#aeb3b5', MAT = '#5d666b', clamp$5 = (v, a, b) => Math.min(b, Math.max(a, v)), droite$1 = (dx, dz) => [-dz, dx];
const disque$1 = (g, w, f, c) => { g.fillStyle = c; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - f, 0, 7); g.fill(); }, poly = (g, P, c) => { g.fillStyle = c; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
const OCTO = Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return [0.5 + 0.54 * Math.cos(a), 0.5 + 0.54 * Math.sin(a)]; }), ROND = Array.from({ length: 28 }, (_, i) => [0.5 + 0.5 * Math.cos(i * Math.PI / 14), 0.5 + 0.5 * Math.sin(i * Math.PI / 14)]), CARRE = [[0, 0], [1, 0], [1, 1], [0, 1]], TRI = [[0.5, 0], [1, 0.88], [0, 0.88]];
const pieton = (g, w, c) => { const s = w / 128; g.save(); g.translate(w / 2, w / 2); g.scale(s, s); g.fillStyle = g.strokeStyle = c; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.arc(4, -30, 7, 0, 7); g.fill(); g.lineWidth = 8; g.beginPath(); g.moveTo(2, -18); g.lineTo(-1, 3); g.lineTo(11, 15); g.lineTo(15, 30); g.moveTo(-1, 3); g.lineTo(-9, 17); g.lineTo(-19, 27); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(1, -15); g.lineTo(14, -4); g.lineTo(21, -7); g.moveTo(1, -15); g.lineTo(-12, -8); g.lineTo(-17, 4); g.stroke(); g.restore(); };
const PAN = {
  stop: { P: OCTO, h: 0.8, d: (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); poly(g, OCTO.map(([x, y]) => [w / 2 + (x - 0.5) * w * 0.93, w / 2 + (y - 0.5) * w * 0.93]), '#c3201b'); text(g, 'STOP', w / 2, w / 2 + 3, w * 0.4, '#fff', 800, w * 0.84); } },
  cedez: { P: TRI, h: 0.84, d: (g, w) => { g.fillStyle = '#c3201b'; g.fillRect(0, 0, w, w); poly(g, [[w * 0.17, w * 0.22], [w * 0.83, w * 0.22], [w * 0.5, w * 0.8]], '#fbfaf4'); } },
  passage: { P: CARRE, h: 0.7, d: (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.fillStyle = '#1d57a6'; g.fillRect(w * 0.035, w * 0.035, w * 0.93, w * 0.93); poly(g, [[w * 0.5, w * 0.12], [w * 0.9, w * 0.84], [w * 0.1, w * 0.84]], '#fff'); g.save(); g.translate(0, w * 0.1); g.translate(w * 0.19, w * 0.19); g.scale(0.62, 0.62); pieton(g, w, '#111'); g.restore(); } },
  parking: { P: CARRE, h: 0.7, d: (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.fillStyle = '#1d57a6'; g.fillRect(w * 0.035, w * 0.035, w * 0.93, w * 0.93); text(g, 'P', w / 2, w * 0.54, w * 0.86, '#fff', 800); } }
};
for (const v of [30, 50, 70, 80, 90]) PAN['v' + v] = { P: ROND, h: 0.78, d: (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); disque$1(g, w, 0, '#c3201b'); disque$1(g, w, w * 0.14, '#fff'); text(g, String(v), w / 2, w * 0.54, w * 0.5, '#111', 800, w * 0.62); } };
const forme = (P, w, h) => { const g = new THREE.ShapeGeometry(new THREE.Shape(P.map(p => new THREE.Vector2(...p)))); g.translate(-0.5, -0.5, 0); g.scale(w, h, 1); return g; };

function plaque(k, id, P, w, h, y, z, px, draw, dos = '#8b9194') {
  const s = slot('pan-' + id, ...px, draw), e = new THREE.ExtrudeGeometry(new THREE.Shape(P.map(p => new THREE.Vector2((p[0] - 0.5) * w, (p[1] - 0.5) * h))), { depth: 0.012, bevelEnabled: false }); k.geo('metal', e, dos, { y, z: z - 0.004 }); k.geo('atlas', forme(P, w, h), '#fff', { slot: s, y, z: z + 0.014 });
}
const mat = (k, x, z, h, r = 0.034) => { k.cyl('metal', x, 0, z, r, r, h, 10, ALU); k.cyl('concrete', x, 0, z, r * 3.2, r * 2.6, 0.05, 10, '#b9ad99'); for (const y of [h - 0.12]) k.cyl('metal', x, y + 0.12, z, r * 1.12, r * 0.6, 0.02, 10, MAT); };

function panneau(k, x, y0, z, dx, dz, L) {
  const ry = Math.atan2(-dx, -dz); k.at(x, y0, z, ry, () => { let y = 2.2 + L.reduce((s, n) => s + PAN[n].h + 0.06, 0), H = y - 0.02; mat(k, 0, 0, H); k.solid(0, 0, 0, 0.12, H, 0.12, { ray: false }); for (const n of L) { const p = PAN[n]; y -= p.h; plaque(k, n, p.P, p.h, p.h, y + p.h / 2, 0.045, [128, 128], p.d); for (const e of [-0.12, 0.12]) k.box('metal', 0, y + p.h / 2 + e - 0.015, 0.02, 0.1, 0.03, 0.05, MAT); y -= 0.06; } });
}
function direction(k, x, y0, z, dx, dz, id, L, o = {}) {
  const w = o.w || 1.9, h = 0.4, n = L.length, H = 2.15 + n * (h + 0.05); k.at(x, y0, z, Math.atan2(-dx, -dz), () => { for (const s of [-1, 1]) { mat(k, s * w * 0.36, 0, H + 0.05, 0.04); k.solid(s * w * 0.36, 0, 0, 0.12, H, 0.12, { ray: false }); }
    L.forEach(([t, f, bg = '#f7f5ec', fg = '#15181a'], i) => plaque(k, 'dir-' + id + i, CARRE, w, h, H - (i + 0.5) * (h + 0.05), 0.055, [300, 62], (g, W, Hh) => { g.fillStyle = fg; g.fillRect(0, 0, W, Hh); g.fillStyle = bg; g.beginPath(); g.roundRect(3, 3, W - 6, Hh - 6, 6); g.fill(); g.textAlign = f === 'g' ? 'right' : f ? 'left' : 'center'; text(g, t, f === 'g' ? W - 16 : f ? 16 : W / 2, Hh / 2 + 2, 38, fg, 700, f ? W - 78 : W - 28); if (f) { g.save(); g.translate(f === 'g' ? 32 : W - 32, Hh / 2); g.rotate(f === 'g' ? Math.PI : f === 'h' ? -Math.PI / 2 : 0); poly(g, [[20, 0], [2, -17], [2, -7], [-18, -7], [-18, 7], [2, 7], [2, 17]], fg); g.restore(); } })); });
}

function signaux(game, scene, { feux, lampes }) {
  const T = 170, K0 = new Map(), kit = (x, z) => { const i = Math.floor(x / T) + ',' + Math.floor(z / T); if (!K0.has(i)) K0.set(i, new Kit()); return K0.get(i); }; let k;
  const G = [], d3 = new THREE.Object3D(), P = [];
  for (const f of feux) { const cle = f.n; let g = G.find(e => e.k === cle); if (!g) G.push(g = { k: cle, dec: G.length * 7, et: '' }); f.G = g; }
  const tete = (y, z, s, f, x = 0) => { k.box('laque', x, y, z, 0.32 * s, 0.98 * s, 0.2 * s, '#1b1e20', { b: 0.03 * s }); k.box('metal', x, y - 0.02, z - 0.11 * s, 0.42 * s, 1.08 * s, 0.012, '#15181a', { b: 0.004 }); [0, 1, 2].forEach(i => { const yy = y + (0.17 + i * 0.32) * s; k.geo('laque', new THREE.CylinderGeometry(0.135 * s, 0.135 * s, 0.17 * s, 14, 1, true, Math.PI * 0.5, Math.PI).rotateX(Math.PI / 2).rotateZ(0), '#121415', { x, y: yy, z: z + 0.17 * s }); const v = k.pt(x, yy, z + 0.105 * s); P.push({ v, s: 0.118 * s, i, f, ry: Math.atan2(-f.d[0], -f.d[1]) }); }); };
  for (const f of feux) (k = kit(...f.p)).at(f.p[0], f.y, f.p[1], Math.atan2(-f.d[0], -f.d[1]), () => {
    const H = f.large ? 5.9 : 3.6; k.cyl('metal', 0, 0, 0, 0.075, f.large ? 0.055 : 0.06, H, 12, MAT); k.cyl('metal', 0, 0, 0, 0.14, 0.12, 0.28, 12, '#474f53'); k.solid(0, 0, 0, 0.2, H, 0.2, { ray: false }); tete(2.45, 0.2, 1, f); tete(1.42, 0.15, 0.42, f); for (const y of [2.62, 3.2]) k.box('metal', 0, y, 0.08, 0.06, 0.04, 0.12, MAT);
    if (f.large) { const L = 3.3; k.cyl('metal', 0, 0, 0, 0.05, 0.04, L, 10, MAT, { x: -L / 2, y: H - 0.18, z: 0, rz: Math.PI / 2 }); k.cyl('metal', 0, 0, 0, 0.028, 0.028, 1.35, 8, MAT, { x: -0.52, y: H - 0.62, z: 0, rz: 0.86 }); tete(H - 0.72, 0.16, 1.05, f, -L + 0.25); k.box('metal', -L + 0.25, H - 0.32, 0.06, 0.06, 0.2, 0.08, MAT); }
    k.box('laque', 0.15, 1.95, -0.02, 0.2, 0.36, 0.14, '#1b1e20', { b: 0.02 });
  });
  const mesh = (geo, m, L, f) => { const I = new THREE.InstancedMesh(geo, m, L.length); L.forEach((e, i) => { f(d3, e); d3.updateMatrix(); I.setMatrixAt(i, d3.matrix); }); I.computeBoundingSphere(); return I; };
  if (P.length) {
    const N = mesh(new THREE.CircleGeometry(1, 16), new THREE.MeshBasicMaterial({ toneMapped: false }), P, (d, e) => { d.position.copy(e.v); d.rotation.set(0, e.ry, 0); d.scale.setScalar(e.s); }); N.name = 'feux'; scene.add(N); const K = new THREE.Color(), ON = ['#22ff7a', '#ffb021', '#ff2c1c'], OFF = ['#0b3a20', '#41300c', '#440f0b'], V = 9, A = 2.4, T = 1.2, CY = 2 * (V + A + T);
    const couleur = (t, g) => { let u = (t + (g ? V + A + T : 0)) % CY; return u < V ? 0 : u < V + A ? 1 : 2; }; let el = 0; game.feux = { groupes: G, etat: (g, axe) => couleur(el + G[g].dec, axe ? 1 : 0), tick(dt) { el += dt; for (const g of G) { const a = couleur(el + g.dec, 0), b = couleur(el + g.dec, 1), s = a + '' + b; if (s === g.et) continue; g.et = s; P.forEach((e, i) => { if (e.f.G !== g) return; const on = (e.f.g ? b : a) === e.i; K.set(on ? ON[e.i] : OFF[e.i]); N.setColorAt(i, K); }); N.instanceColor.needsUpdate = true; } } }; game.feux.tick(0);
  }
  if (lampes.length) {
    const L = new Kit(); L.cyl('metal', 0, 0, 0, 0.09, 0.05, 7.2, 10, MAT); L.cyl('metal', 0, 0, 0, 0.15, 0.13, 0.5, 12, '#474f53'); L.cyl('metal', 0, 7.18, 0, 0.052, 0.02, 0.06, 10, MAT); L.cyl('metal', 0, 0, 0, 0.034, 0.03, 1.75, 8, MAT, { y: 7.2, z: 0.85, rx: Math.PI / 2 - 0.12 }); L.box('laque', 0, 7.24, 1.85, 0.26, 0.09, 0.62, '#3b4245', { b: 0.03, rx: -0.12 }); L.box('gloss', 0, 7.215, 1.88, 0.2, 0.03, 0.46, '#f3efe0', { b: 0.008, rx: -0.12 }); L.box('metal', 0.0, 1.0, 0.075, 0.09, 0.3, 0.03, '#6b7478', { b: 0.006 });
    const A = new Map(); for (const e of lampes) { const i = Math.floor((e.x + 168) / 230) + ',' + Math.floor((e.z + 448) / 230); A.has(i) ? A.get(i).push(e) : A.set(i, [e]); } for (const m of L.meshes()) for (const l of A.values()) { const I = mesh(m.geometry, m.material, l, (d, e) => { d.position.set(e.x, e.y ?? game.cfg.road.curb, e.z); d.rotation.set(0, e.ry, 0); d.scale.setScalar(e.s); }); I.castShadow = m.name === 'metal'; I.receiveShadow = true; I.name = 'lampadaires'; scene.add(I); game.reseau.voir(I, m.name === 'metal' ? 270 : 120); } for (const e of lampes) kit(e.x, e.z).solid(e.x, 0, e.z, 0.24, 7, 0.24, { ray: false });
  }
  const col = []; for (const q of K0.values()) { for (const e of q.meshes()) { scene.add(e); game.reseau.voir(e, e.name === 'laque' ? 210 : 170); } col.push(...q.col); } return col;
}

const FIN = new Set(['ao', 'drift', 'atlas', 'atlasGlow', 'paint', 'steel', 'glow', 'verre']), S$1 = 1000, H2$1 = Math.hypot, clamp$4 = (v, a, b) => Math.min(b, Math.max(a, v)), droite = (dx, dz) => [-dz, dx], RANG = { n10: 0, av: 1, rue: 2, res: 3, acc: 4, bret: 9 }, BL$1 = '#f1ead9', Y = 0.02, YT = 0.155, YH = 0.045, YA = 0.075, PONT = { h: 4.35, plat: 11.5, rampe: 50 };
const I = P => P.map(([x, z]) => ({ X: Math.round(x * S$1), Y: Math.round(z * S$1) })), D$1 = P => P.map(p => [p.X / S$1, p.Y / S$1]);
const oper = (type, A, B) => { const c = new C$2.Clipper(), r = new C$2.Paths(); c.AddPaths(A, C$2.PolyType.ptSubject, true); if (B?.length) c.AddPaths(B, C$2.PolyType.ptClip, true); c.Execute(type, r, C$2.PolyFillType.pftNonZero, C$2.PolyFillType.pftNonZero); return r; };
const union = A => oper(C$2.ClipType.ctUnion, A), moins = (A, B) => oper(C$2.ClipType.ctDifference, A, B), inter = (A, B) => oper(C$2.ClipType.ctIntersection, A, B), dec = (A, d) => { const o = new C$2.ClipperOffset(2, 0.03 * S$1), r = new C$2.Paths(); o.AddPaths(A, C$2.JoinType.jtRound, C$2.EndType.etClosedPolygon); o.Execute(r, d * S$1); return r; }, ferme = (A, r) => dec(dec(A, r), -r), ouvre = (A, r) => dec(dec(A, -r), r), net = (A, a) => C$2.Clipper.CleanPolygons(A, 0.012 * S$1).filter(p => Math.abs(C$2.Clipper.Area(p)) > a * S$1 * S$1);
const disque = (x, z, r, n = 22) => I(Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * Math.PI * 2), z + r * Math.sin(i / n * Math.PI * 2)]));
const expoly = A => { const c = new C$2.Clipper(), t = new C$2.PolyTree(); c.AddPaths(A, C$2.PolyType.ptSubject, true); c.Execute(C$2.ClipType.ctUnion, t, C$2.PolyFillType.pftEvenOdd, C$2.PolyFillType.pftEvenOdd); return C$2.JS.PolyTreeToExPolygons(t); };

class Route {
  constructor(o) {
    Object.assign(this, o); const Q = o.p.map(m); let P = [];
    if (o.c) P = new THREE.CatmullRomCurve3(Q.map(q => new THREE.Vector3(q[0], 0, q[1])), false, 'centripetal').getSpacedPoints(Math.max(8, Math.round(Q.reduce((s, q, i) => i ? s + H2$1(q[0] - Q[i - 1][0], q[1] - Q[i - 1][1]) : 0, 0) / 3))).map(v => [v.x, v.z]);
    else Q.forEach((q, i) => { const r = (q[2] || 0) * plan.echelle, a = Q[i - 1], b = Q[i + 1]; if (!r || !a || !b) return P.push([q[0], q[1]]); const u = [a[0] - q[0], a[1] - q[1]], v = [b[0] - q[0], b[1] - q[1]], lu = H2$1(...u), lv = H2$1(...v), t = Math.min(r, lu * 0.48, lv * 0.48), A = [q[0] + u[0] / lu * t, q[1] + u[1] / lu * t], B = [q[0] + v[0] / lv * t, q[1] + v[1] / lv * t]; for (let j = 0; j <= 6; j++) { const e = j / 6, f = 1 - e; P.push([f * f * A[0] + 2 * f * e * q[0] + e * e * B[0], f * f * A[1] + 2 * f * e * q[1] + e * e * B[1]]); } });
    this.P = P; this.S = [0]; for (let i = 1; i < P.length; i++) this.S.push(this.S[i - 1] + H2$1(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); this.L = this.S[P.length - 1]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } this.B = [x0, x1, z0, z1]; this.n = [];
  }
  at(s, o = 0) { const { P, S } = this; let a = 0, b = S.length - 1; if (s <= 0) b = 1; else if (s >= this.L) a = b - 1; else while (b - a > 1) { const c = a + b >> 1; S[c] <= s ? a = c : b = c; } const l = S[b] - S[a] || 1, t = (s - S[a]) / l, dx = (P[b][0] - P[a][0]) / l, dz = (P[b][1] - P[a][1]) / l; return { x: P[a][0] + dx * l * t - dz * o, z: P[a][1] + dz * l * t + dx * o, dx, dz }; }
  proj(x, z, max = 1e9) { const [a, b, c, d] = this.B; if (H2$1(Math.max(a - x, 0, x - b), Math.max(c - z, 0, z - d)) > max) return null; let r = null; const { P, S } = this; for (let i = 0; i + 1 < P.length; i++) { const ux = P[i + 1][0] - P[i][0], uz = P[i + 1][1] - P[i][1], l = ux * ux + uz * uz, t = clamp$4(((x - P[i][0]) * ux + (z - P[i][1]) * uz) / l, 0, 1), px = P[i][0] + ux * t, pz = P[i][1] + uz * t, e = H2$1(x - px, z - pz); if (!r || e < r.d) r = { d: e, t: S[i] + Math.sqrt(l) * t, p: [px, pz], o: Math.sign((x - px) * -uz + (z - pz) * ux) * e }; } return r; }
  haut(s) { const p = this.po; if (!p) return 0; const d = Math.abs(s - p) - PONT.plat; return d <= 0 ? PONT.h : d >= PONT.rampe ? 0 : PONT.h * (1 + Math.cos(d / PONT.rampe * Math.PI)) / 2; }
  bande(a, b, h) { const n = Math.max(1, Math.ceil((b - a) / 3)), G = [], R = []; for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n, p = this.at(s, h), q = this.at(s, -h); R.push([p.x, p.z]); G.push([q.x, q.z]); } const P = I([...R, ...G.reverse()]); return C$2.Clipper.Orientation(P) ? P : P.reverse(); }
  sous(a, b) { const R = [], c = Math.min(a, b), d = Math.max(a, b); let p = this.at(c); R.push([p.x, p.z]); this.S.forEach((s, i) => { if (s > c + 0.1 && s < d - 0.1) R.push(this.P[i]); }); p = this.at(d); R.push([p.x, p.z]); return a > b ? R.reverse() : R; }
}
const coupe = (L, a, b) => L.flatMap(([s, e]) => [[s, Math.min(e, a)], [Math.max(s, b), e]].filter(([u, v]) => v - u > 0.05));

class Reseau {
  constructor(game) {
    this.game = game; this.R = plan.routes.map(o => new Route(o)); this.id = Object.fromEntries(this.R.map(r => [r.id, r])); this.ponts = [];
    for (const r of this.R) if (r.pont) { const n = this.id[r.pont]; let b = null; for (let s = 0; s < r.L; s += 0.5) { const p = r.at(s), q = n.proj(p.x, p.z, 30); if (q && (!b || q.d < b.d)) b = { d: q.d, s }; } r.po = b.s; this.ponts.push(r); }
    this.noeuds(); this.surfaces(); this.grille(); for (const n of this.N) if (n.b.length > 2) for (const b of n.b) b.c = this.degage(b);
  }
  noeuds() {
    const N = this.N = [], G = this.R.filter(r => r.cl !== 'bret'), add = (x, z, r, s) => { let n = N.find(e => H2$1(e.x - x, e.z - z) < 5); if (!n) N.push(n = { x, z, i: N.length, a: [], b: [] }); if (!n.a.some(e => e.r === r)) { n.a.push({ r, s }); r.n.push({ s, n }); } };
    for (let i = 0; i < G.length; i++) for (let j = i + 1; j < G.length; j++) {
      const A = G[i], B = G[j]; if (A.pont === B.id || B.pont === A.id) continue; const vu = (x, z) => { const a = A.proj(x, z, 6), b = B.proj(x, z, 6); if (a && b && a.d < 4 && b.d < 4) { add(x, z, A, a.t); add(x, z, B, b.t); } };
      for (const [P, Q] of [[A, B], [B, A]]) for (const s of [0, P.L]) { const p = P.at(s), q = Q.proj(p.x, p.z, 4); if (q && q.d < 3) vu(q.p[0], q.p[1]); }
      if (A.B[0] > B.B[1] || A.B[1] < B.B[0] || A.B[2] > B.B[3] || A.B[3] < B.B[2]) continue; for (let a = 0; a + 1 < A.P.length; a++) for (let b = 0; b + 1 < B.P.length; b++) { const [x1, z1] = A.P[a], [x2, z2] = A.P[a + 1], [x3, z3] = B.P[b], [x4, z4] = B.P[b + 1], d = (x2 - x1) * (z4 - z3) - (z2 - z1) * (x4 - x3); if (Math.abs(d) < 1e-9) continue; const t = ((x3 - x1) * (z4 - z3) - (z3 - z1) * (x4 - x3)) / d, u = ((x3 - x1) * (z2 - z1) - (z3 - z1) * (x2 - x1)) / d; if (t >= 0 && t <= 1 && u >= 0 && u <= 1) vu(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t); }
    }
    for (const n of N) for (const { r, s } of n.a) for (const e of [-1, 1]) if (e > 0 ? r.L - s > 8 : s > 8) { const p = r.at(s + e * 4); n.b.push({ r, s, e, dx: p.dx * e, dz: p.dz * e, n, c: 0 }); } for (const r of this.R) r.n.sort((a, b) => a.s - b.s);
    const F = plan.feux.map(m); for (const n of N) n.feux = F.some(([x, z]) => H2$1(n.x - x, n.z - z) < 8);
  }
  surfaces() {
    const A = [], W = [], U = r => r.po ? [[0, r.po - PONT.plat - PONT.rampe], [r.po + PONT.plat + PONT.rampe, r.L]] : [[0, r.L]];
    for (const r of this.R) for (const [a, b] of U(r)) { A.push(r.bande(a, b, r.h)); if (r.t) W.push(r.bande(a, b, r.h + r.t)); }
    for (const n of this.N) for (const { r } of n.a) { if (n.a.every(e => e.r.cl === 'acc')) continue; A.push(disque(n.x, n.z, r.h)); if (r.t) W.push(disque(n.x, n.z, r.h + r.t)); }
    this.pk = plan.parkings.map(p => ({ ...p, Z: p.z.map(m) })); const PK = this.pk.map(p => { const Q = I(p.Z); return C$2.Clipper.Orientation(Q) ? Q : Q.reverse(); }), R = ferme(union(A), 5.5), W0 = ferme(union(W), 3.6);
    const [x0, x1, z0, z1] = [-150, 480, -430, 420], cadre = [I([[x0, z0], [x1, z0], [x1, z1], [x0, z1]])], ilots = expoly(moins(cadre, union([...R, ...W0]))), ilot = ([x, z]) => { const P = { X: x * S$1, Y: z * S$1 }, e = ilots.find(q => C$2.Clipper.PointInPolygon(P, q.outer) === 1 && !q.holes.some(h => C$2.Clipper.PointInPolygon(P, h) === 1)); return e ? [e.outer, ...e.holes] : []; };
    const pc = plan.parc, c = m(pc.centre), [ox, oz] = pc.ovale.map(v => v * plan.echelle), ov = (e, n = 56) => I(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [c[0] + (ox + e) * Math.cos(a), c[1] + (oz + e) * Math.sin(a)]; })), parc = ilot(m(pc.dans)), P = [ov(1.4)], trou = [ov(-1.4)]; let al = moins(P, trou); for (const q of pc.allees) al.push(new Route({ p: q, c: q.length > 2 ? 1 : 0 }).bande(0, new Route({ p: q, c: q.length > 2 ? 1 : 0 }).L, 1.3)); al = inter(ferme(union(al), 1.2), dec(parc, 0.1));
    this.place = ilot(m(plan.place.dans)); this.parc = parc; this.allees = al; this.pelouse = moins(parc, al); this.A = net(union([...R, ...PK]), 0.5); this.W = net(union([...ouvre(moins(W0, this.A), 0.35), ...this.place]), 3); this.PK = PK; this.chaussee = R;
  }
  grille() {
    const G = this.g = { x: -168, z: -448, c: 0.25, w: 2688, h: 3584, d: new Uint8Array(2688 * 3584) }, T = 896, cv = document.createElement('canvas'); cv.width = cv.height = T; const g = cv.getContext('2d', { willReadFrequently: true }), L = [[this.A, '#ff0000'], [this.W, '#00ff00'], [this.pelouse, '#0000ff'], [this.allees, '#00ffff']];
    for (let tz = 0; tz < G.h; tz += T) for (let tx = 0; tx < G.w; tx += T) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, T, T); g.globalCompositeOperation = 'lighter'; const k = 1 / G.c / S$1; g.setTransform(k, 0, 0, k, -tx - G.x / G.c, -tz - G.z / G.c); for (const [A, f] of L) { g.fillStyle = f; g.beginPath(); for (const p of A) { p.forEach((q, i) => i ? g.lineTo(q.X, q.Y) : g.moveTo(q.X, q.Y)); g.closePath(); } g.fill('evenodd'); }
      const d = g.getImageData(0, 0, T, T).data; for (let z = 0; z < T; z++) for (let x = 0, i = z * T * 4, o = tx + (tz + z) * G.w; x < T; x++, i += 4, o++) { const r = d[i], v = d[i + 1], b = d[i + 2]; if (r > 127) G.d[o] = 1; else if (v > 127) G.d[o] = b > 127 ? 4 : 2; else if (b > 127) G.d[o] = 3; }
    }
    cv.width = cv.height = 1; this.bp = []; for (const poly of this.PK) { const P = D$1(poly); P.forEach((a, i) => { const b = P[(i + 1) % P.length], l = H2$1(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 1.2), nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l; for (let j = 0; j < n; j++) { const f = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], c = f((j + 0.5) / n), q = f(j / n), r = f((j + 1) / n); if ([q, c, r].some(e => this.cl(e[0] + nx * 0.4, e[1] + nz * 0.4))) continue; if (this.pk.some(p => { if (!p.sans) return; return (Array.isArray(p.sans[0]) ? p.sans : [p.sans]).some(([a0, b0, a1, b1]) => { const u = m([a0, b0]), v = m([a1, b1]); return c[0] > u[0] && c[0] < v[0] && c[1] > u[1] && c[1] < v[1]; }); })) continue; this.bp.push([q, r]); } }); } for (const [q, r] of this.bp) { const l = H2$1(r[0] - q[0], r[1] - q[1]); for (let s = 0; s <= l; s += 0.12) { const x = q[0] + (r[0] - q[0]) * s / l, z = q[1] + (r[1] - q[1]) * s / l; G.d[Math.floor((x - G.x) / G.c) + Math.floor((z - G.z) / G.c) * G.w] = 5; } } this.dehors = [this.id.n10, this.id['nord-ext'], this.id['sud-ext']];
  }
  cl(x, z) { const G = this.g, a = Math.floor((x - G.x) / G.c), b = Math.floor((z - G.z) / G.c); if (a >= 0 && b >= 0 && a < G.w && b < G.h) return G.d[a + b * G.w]; for (const r of this.dehors) { const p = r.proj(x, z, r.h); if (p && p.d < r.h) return 1; } return 0; }
  libre(x, z, r) { for (const [a, b] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]]) if (this.cl(x + a, z + b)) return false; return !this.ponts.some(p => { const q = p.proj(x, z, 9 + r); return q && q.d < 8 + r && p.haut(q.t) > 0; }); }
  sol(x, z, y, terre) {
    const c = this.cl(x, z); let h = c ? [0, Y, YT, YH, YA, 0.14][c] : terre, k = c && c !== 3 ? 'dur' : 'sable'; for (const r of this.ponts) { const p = r.proj(x, z, 6); if (!p || p.d > r.h + 0.35) continue; const e = r.haut(p.t); if (e <= 0 || y < e - 1.2) continue; h = Math.max(h, e + Y); k = 'dur'; } this.k = k; return h;
  }
  degage(b) { const { r, s, e } = b, n = Math.min(46, e > 0 ? r.L - s : s); let ok = 0; for (let d = r.h; d < n; d += 0.5) { const p = r.at(s + e * d, r.h + 0.55), q = r.at(s + e * d, -r.h - 0.55); if (this.cl(p.x, p.z) !== 1 && this.cl(q.x, q.z) !== 1) { if (++ok > 2) return d - 1; } else ok = 0; } return Math.min(n, r.h + 6); }

  construire(r) {
    const g = this.game, T = 200, X0 = -168, Z0 = -448, tuiles = new Map(), feux = [], lampes = [], curb = g.cfg.road.curb, kit = (x, z) => { const a = Math.floor((x - X0) / T), b = Math.floor((z - Z0) / T), k = a + ',' + b; if (!tuiles.has(k)) tuiles.set(k, new Kit()); return tuiles.get(k); }, wt = TILE;
    const nappe = (A, mat, y, col, max = 1e9) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of A) for (const q of p) { x0 = Math.min(x0, q.X); x1 = Math.max(x1, q.X); z0 = Math.min(z0, q.Y); z1 = Math.max(z1, q.Y); } for (let a = Math.floor((x0 / S$1 - X0) / T); a <= (x1 / S$1 - X0) / T; a++) for (let b = Math.floor((z0 / S$1 - Z0) / T); b <= (z1 / S$1 - Z0) / T; b++) { const X = X0 + a * T, Z = Z0 + b * T, B = inter(A, [I([[X, Z], [X + T, Z], [X + T, Z + T], [X, Z + T]])]); if (!B.length) continue; const k = kit(X + 1, Z + 1); for (const e of expoly(B)) { const O = D$1(e.outer).map(p => new THREE.Vector2(...p)), H = e.holes.map(h => D$1(h).map(p => new THREE.Vector2(...p))), F = THREE.ShapeUtils.triangulateShape(O, H), V = [...O, ...H.flat()], P = [], N = [], UV = [], J = []; for (const v of V) { P.push(v.x, y, v.y); N.push(0, 1, 0); UV.push(v.x / (wt[mat] || 1), v.y / (wt[mat] || 1)); } for (const [i, j, l] of F) { const s = (V[j].y - V[i].y) * (V[l].x - V[i].x) - (V[j].x - V[i].x) * (V[l].y - V[i].y); s > 0 ? J.push(i, j, l) : J.push(i, l, j); } k.push(mat, P, N, UV, J, col); } } };
    nappe(this.A, 'bitume', Y, '#fff'); nappe(this.W, 'pave', YT, '#e8dcc6'); nappe(this.allees, 'pave', YA, '#ecd9b8'); nappe(this.pelouse, 'herbe', YH, '#fff');

    const ruban = (P, f, mat, col) => { for (let i = 0; i + 1 < P.length; i++) { const q = f(i); if (!q) continue; const [a, b, c, d] = q; kit(a[0], a[2]).quad(mat, [a, b, c, d], col, { abs: Math.abs(a[1] - d[1]) < 1e-6 ? 1 : 0 }); } };
    for (const poly of this.W) { const P = D$1(poly), n = P.length, s = 1, N = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]], lu = H2$1(...u) || 1, lv = H2$1(...v) || 1; let x = -(u[1] / lu + v[1] / lv), z = u[0] / lu + v[0] / lv; const l = H2$1(x, z) || 1, c = Math.max(0.5, l / 2); return [x / l / c * s, z / l / c * s]; });
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = P[i], b = P[j], dx = b[0] - a[0], dz = b[1] - a[1], l = H2$1(dx, dz); if (l < 0.03) continue; const ox = dz / l * s, oz = -dx / l * s, mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, route = this.cl(mx + ox * 0.35, mz + oz * 0.35) === 1, k = kit(mx, mz), hy = route ? YT + 0.01 : YT, col = route ? '#d3c6af' : '#d8c9ae', [p, q] = s > 0 ? [b, a] : [a, b]; k.quad('concrete', [[p[0], route ? Y - 0.02 : -0.02, p[1]], [q[0], route ? Y - 0.02 : -0.02, q[1]], [q[0], hy, q[1]], [p[0], hy, p[1]]], col); if (!route) continue; const w = 0.18, na = N[i], nb = N[j], A = [a[0], hy, a[1]], B = [b[0], hy, b[1]], E = [b[0] + nb[0] * w, hy, b[1] + nb[1] * w], F = [a[0] + na[0] * w, hy, a[1] + na[1] * w]; k.quad('concrete', s > 0 ? [B, A, F, E] : [A, B, E, F], '#dccfb8', { abs: 1 }); } }
    this.bordure = (A, h, w, col, sauf = () => 0) => { for (const poly of A) { const P = D$1(poly), n = P.length; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], l = H2$1(b[0] - a[0], b[1] - a[1]), c = Math.max(1, Math.round(l / 2.4)); if (l < 0.05) continue; for (let j = 0; j < c; j++) { const t = (j + 0.5) / c, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; if (!sauf(x, z)) kit(x, z).at(x, 0, z, -Math.atan2(b[1] - a[1], b[0] - a[0]), k => k.box('concrete', 0, 0, 0, l / c + 0.02, h, w, col, { b: Math.min(0.02, h * 0.2) })); } } } };

    const trait = (q, a, b, o0, o1, y = Y + 0.004, col = BL$1, al = 1.75) => { const n = Math.max(1, Math.ceil((b - a) / (q.c || q.po ? 3 : 24))); for (let i = 0; i < n; i++) { const u = a + (b - a) * i / n, v = a + (b - a) * (i + 1) / n, f = (s, o) => { const p = q.at(s, o); return [p.x, y + q.haut(s), p.z]; }, A = f(u, o1), B = f(v, o1), E = f(v, o0), F = f(u, o0); kit((A[0] + B[0]) / 2, (A[2] + B[2]) / 2).quad('paint', [A, B, E, F], col, { a: [al, al, al, al] }); } };
    const zebre = (q, s, l = 3) => { const n = Math.floor((q.h * 2 - 0.7) / 1.0); for (let i = 0; i < n; i++) { const e = -(n - 1) / 2 + i; trait(q, s - l / 2, s + l / 2, e - 0.27, e + 0.27, Y + 0.005); } }, fleche = (q, s, e, o, t) => { const p = q.at(s, o * e); kit(p.x, p.z).at(p.x, Y + 0.006, p.z, Math.atan2(p.dx * e, p.dz * e) + Math.PI, k => { const a = { a: [1.8, 1.8, 1.8, 1.8] }, b = { a: [1.8, 1.8, 1.8] }; k.quad('paint', [[-0.08, 0, 1.7], [0.08, 0, 1.7], [0.08, 0, -0.5], [-0.08, 0, -0.5]], BL$1, a); if (t !== 1) k.quad('paint', [[-0.34, 0, -0.5], [0.34, 0, -0.5], [0, 0, -1.7]], BL$1, b); if (t) { k.quad('paint', [[0.08, 0, 0.5], [0.7, 0, 0.1], [0.7, 0, -0.08], [0.08, 0, 0.3]], BL$1, a); k.quad('paint', [[0.62, 0, 0.42], [1.25, 0, 0], [0.62, 0, -0.42]], BL$1, b); } }); };

    const Zb = new Map(), zone = (q, a, b) => { if (!Zb.has(q)) Zb.set(q, []); Zb.get(q).push([Math.min(a, b), Math.max(a, b)]); };
    for (const n of this.N) {
      if (n.b.length < 3) continue; const rang = Math.min(...n.b.map(b => RANG[b.r.cl])), egal = n.b.every(b => RANG[b.r.cl] === rang), ref = n.b.reduce((a, b) => RANG[b.r.cl] < RANG[a.r.cl] ? b : a), arms = r => n.b.filter(b => b.r === r).length;
      for (const b of n.b) {
        const q = b.r, e = b.e, s = b.s + e * b.c, av = -e, [dx, dz] = [-b.dx, -b.dz]; zone(q, b.s, s); let f = b.c; const p0 = q.at(s + e * 2, 0), voie = av > 0 ? [0.12, q.h - 0.42] : [-q.h + 0.42, -0.12]; if (q.t && b.c < 26 && q.cl !== 'n10') { zebre(q, s + e * 1.6); f += 3.3; zone(q, s, s + e * 3.3); } const place = (d, o) => { const p = q.at(b.s + e * d, (q.h + o) * av); return [p, [p.dx * av, p.dz * av]]; };
        if (n.feux) { const V = q.cl === 'n10' ? (av > 0 ? [0.8, q.h - 0.6] : [-q.h + 0.6, -0.8]) : voie; trait(q, b.s + e * (f + 0.35), b.s + e * (f + 0.85), ...V, Y + 0.005); const [p, d] = place(f + 1.3, q.t ? 0.45 : 0.9); feux.push({ p: [p.x, p.z], d, g: Math.abs(dx * ref.dx + dz * ref.dz) > 0.72 ? 0 : 1, n: n.i, large: q.h > 4.8, y: q.t ? curb : 0 }); if (q.h > 4.3) for (const w of [11, 24]) { const u = b.s + e * (f + w); if (u > 3 && u < q.L - 3) { if (q.cl === 'n10') for (const o of [2.7, 6.2]) fleche(q, u, av, o, 0); else fleche(q, u, av, q.h / 2, w > 20 ? 0 : 2); } } }
        else if (RANG[q.cl] > rang || egal && arms(q) === 1 && n.b.length === 3) { trait(q, b.s + e * (f + 0.35), b.s + e * (f + 0.85), ...voie, Y + 0.005); const [p, d] = place(f + 1.4, q.t ? 0.45 : 0.8); const stop = RANG[q.cl] < 4 && !egal; if (q.cl !== 'acc' || rang < 3) panneau(kit(p.x, p.z), p.x, q.t ? curb : 0, p.z, ...d, [stop ? 'stop' : 'cedez']); }
      }
    }
    for (const [id, p] of plan.zebres) { const q = this.id[id], s = q.proj(...m(p)).t; zebre(q, s); zone(q, s - 2, s + 2); }
    for (const q of this.R) {
      let L = [[0, q.L]]; for (const [a, b] of Zb.get(q) || []) L = coupe(L, a - 0.2, b + 0.2); const pres = s => q.n.some(({ s: t, n }) => n.b.length > 2 && Math.abs(s - t) < 34) && q.cl !== 'acc';
      if (q.cl === 'n10') { for (const [a, b] of L) { for (const o of [-1, 1]) { trait(q, a, b, ...[o * 0.78, o * 0.94].sort((x, y) => x - y)); for (let s = Math.ceil(a / 9) * 9; s < b - 1; s += 9) trait(q, s, Math.min(b, s + 3), ...[o * 4.4, o * 4.54].sort((x, y) => x - y)); } } }
      else if (q.cl !== 'bret') for (const [a, b] of L) for (let s = Math.ceil(a / 6) * 6; s < b - 0.4; s += 6) trait(q, Math.max(a, s), Math.min(b, s + (pres(s + 1) || q.haut(s) > 0 ? 6 : 3)), -0.07, 0.07);
      else { for (let s = 26; s < q.L - 20; s += 36) fleche(q, s, 1, 0, 0); for (let s = q.L - 6; s > q.L * 0.6; s -= 1) { const a = q.at(s, q.h + 0.9), b = q.at(s, -q.h - 0.9); if (this.cl(a.x, a.z) !== 1 && this.cl(b.x, b.z) !== 1) { const v = q.at(s - 1, q.h + 0.9); panneau(kit(v.x, v.z), v.x, 0, v.z, v.dx, v.dz, ['cedez']); break; } } }
      for (const z of [-1, 1]) { let a = null; const o = q.h - (q.cl === 'n10' ? 0.45 : 0.29), fin = b => { if (a !== null && b - a > 1.2) trait(q, a, b, ...[z * (o - 0.07), z * (o + 0.07)].sort((x, y) => x - y)); a = null; }; for (let s = 0; s <= q.L; s += 1) { const p = q.at(s, z * (q.h + 0.6)), bon = q.haut(s) > 0 || this.cl(p.x, p.z) !== 1; if (bon && a === null) a = s; if (!bon) fin(s); } fin(q.L); }
      if (q.t || q.cl === 'av') { const pas = q.cl === 'res' ? 40 : q.id === 'principale' ? 26 : 32; let i = 0; for (let s = q.id === 'principale' ? 13.2 : 14; s < q.L - 4; s += pas, i++) { const z = q.id === 'principale' ? -1 : i % 2 ? 1 : -1, p = q.at(s, z * (q.h + 0.45)); if (q.haut(s) > 0 || (Zb.get(q) || []).some(([a, b]) => s > a - 2.4 && s < b + 2.4) || (q.t ? this.cl(p.x, p.z) !== 2 : this.cl(p.x, p.z) !== 0)) continue; lampes.push({ x: p.x, z: p.z, ry: Math.atan2(p.dz * z, -p.dx * z), s: q.h > 4.3 ? 1.1 : q.cl === 'res' ? 0.78 : 0.92, y: q.t ? curb : 0 }); } }
    }
    for (const [id, p, e, L] of plan.pan) { const q = this.id[id], s = q.proj(...m(p)).t, v = q.at(s, (q.h + (q.t ? 0.45 : 1.1)) * e); if (!q.t && this.cl(v.x, v.z) === 1) continue; panneau(kit(v.x, v.z), v.x, q.t ? curb : 0, v.z, v.dx * e, v.dz * e, L); }
    for (const [id, p, e, n, L, o] of plan.dir) { const q = this.id[id], s = q.proj(...m(p)).t, v = q.at(s, (q.h + q.t + (o?.e ?? 1.7)) * e); direction(kit(v.x, v.z), v.x, 0, v.z, v.dx * e, v.dz * e, n, L, o); }
    const arbres = plan.arbres.map(([t, x, z, s = 1]) => { const p = m([x, z]); return { t, x: p[0], z: p[1], s }; }).filter(a => this.libre(a.x, a.z, 0.7)); this.murs = []; this.stationnement(kit, lampes, arbres); this.ouvrages(kit); this.separateur(kit); for (const [a, b] of this.bp) { const l = H2$1(b[0] - a[0], b[1] - a[1]); kit(a[0], a[1]).at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, -Math.atan2(b[1] - a[1], b[0] - a[0]), k => k.box('concrete', 0, 0, 0, l + 0.01, 0.14, 0.2, '#d8cbb4')); } this.placette(kit, arbres, lampes); this.bordure(this.allees, YA + 0.02, 0.09, '#cfc4b0'); this.sable(kit);
    const G = new THREE.Group(); G.name = 'reseau'; const col = []; for (const k of tuiles.values()) { for (const e of k.meshes()) { G.add(e); this.voir(e, { bitume: 430, concrete: 330, pave: 300, herbe: 430, drift: 190, paint: 230, atlas: 130, metal: 150, sand: 160 }[e.name] || 300); } col.push(...k.col); } this.tuiles = tuiles.size; return { G, col, feux, lampes, arbres, touffes: [], petites: [] };
  }

  stationnement(kit, lampes, arbres) {
    this.places = []; this.iles = []; for (const p of this.pk) {
      const c = p.icone ? m(p.icone) : [p.Z.reduce((s, q) => s + q[0], 0) / p.Z.length, p.Z.reduce((s, q) => s + q[1], 0) / p.Z.length]; p.c = c; p.n = 0;
      if (p.lampe) { const [x, z, ry, s, y] = p.lampe; lampes.push({ x, z, ry, s, y }); }
      p.r.forEach(([x0, z0, x1, z1, cote = 2], i) => {
        const A = m([x0, z0]), B = m([x1, z1]), l = H2$1(B[0] - A[0], B[1] - A[1]), dx = (B[0] - A[0]) / l, dz = (B[1] - A[1]) / l, pmr = p.pmr?.[0] === i ? p.pmr[1] : 0, n = Math.floor(l / 2.7), w = l / n, pt = (s, o) => [A[0] + dx * s - dz * o, A[1] + dz * s + dx * o], q = (s0, s1, o0, o1, col = BL$1, y = Y + 0.005) => { const P = [[s0, o1], [s1, o1], [s1, o0], [s0, o0]].map(e => { const v = pt(...e); return [v[0], y, v[1]]; }); kit(P[0][0], P[0][2]).quad('paint', P, col, { a: [1.8, 1.8, 1.8, 1.8] }); };
        for (const o of cote === 2 || cote === 0 ? [-1, 1] : [cote]) { const D0 = cote === 2 || cote === 0 ? 0 : 0, f = (a, b) => o > 0 ? [a, b] : [-b, -a]; for (let j = 0; j <= n; j++) q(j * w - 0.055, j * w + 0.055, ...f(D0, 5)); q(0, l, ...f(-0.055, 0.055)); for (let j = 0; j < n; j++) { p.n++; const v = pt((j + 0.5) * w, o * 2.5); this.places.push({ x: v[0], z: v[1], a: Math.atan2(dz, dx), w }); if (j < pmr && (o < 0 || cote !== 2)) { const s = (j + 0.5) * w, u = w / 2 - 0.09; q(s - u, s + u, ...f(0.12, 1.7), '#2c62ad'); q(s - u, s + u, ...f(3.2, 4.95), '#2c62ad'); q(s - u, s - 0.75, ...f(1.7, 3.2), '#2c62ad'); q(s + 0.75, s + u, ...f(1.7, 3.2), '#2c62ad'); const c = pt(s, o * 2.45); kit(...c).at(c[0], Y + 0.006, c[1], -Math.atan2(dz, dx) + (o > 0 ? Math.PI : 0), k => k.quad('atlas', [[-0.75, 0, 0.75], [0.75, 0, 0.75], [0.75, 0, -0.75], [-0.75, 0, -0.75]], '#fff', { slot: PMR() })); } } }
        if (cote === 2) for (const s of [-1.1, l + 1.1]) { const c = pt(s, 0), k = kit(...c); k.at(c[0], 0, c[1], -Math.atan2(dz, dx), () => { k.box('concrete', 0, 0, 0, 1.7, 0.17, 9.4, '#d3c6af', { b: 0.05 }); k.box('sand', 0, 0.12, 0, 1.4, 0.06, 9.1, '#dcc39a'); }); this.iles.push(c); this.murs.push({ x: c[0], z: c[1], rot: -Math.atan2(dz, dx), col: [{ x0: -0.85, x1: 0.85, z0: -4.7, z1: 4.7, y0: 0, y1: 0.18 }] }); if ((i + (s < 0 ? 0 : 1)) % 2) arbres.push({ t: i % 3 ? 'olivier' : 'palmier', x: c[0], z: c[1], s: 0.8 }); else lampes.push({ x: c[0], z: c[1], ry: -Math.atan2(dz, dx) + (s < 0 ? Math.PI / 2 : -Math.PI / 2), s: 1, y: 0.16 }); if (p.neuf && arbres.length) { const a = arbres[arbres.length - 1]; if (a.x === c[0] && a.z === c[1]) { a.a = i + 1; a.v = 1; } } } for (const s of p.mats || []) { const c = pt(s * plan.echelle, 0); for (const e of [0, Math.PI]) lampes.push({ x: c[0], z: c[1], ry: -Math.atan2(dz, dx) + e, s: 1, y: 0.02 }); }
      });
    }
  }

  ouvrages(kit) {
    const Z = this.murs; for (const q of this.ponts) {
      const a = q.po - PONT.plat - PONT.rampe, b = q.po + PONT.plat + PONT.rampe, n = Math.ceil((b - a) / 2.5), w = q.h + 0.4, cul = PONT.plat - 0.6, f = (s, o, y) => { const p = q.at(s, o); return [p.x, y, p.z]; }, BT = '#c9bda8', B2 = '#d8ccb6';
      for (let i = 0; i < n; i++) {
        const s = a + (b - a) * i / n, t = a + (b - a) * (i + 1) / n, h = q.haut(s), k = q.haut(t), K = kit(q.at(s).x, q.at(s).z), M = (s + t) / 2, vide = Math.abs(M - q.po) < cul; K.quad('bitume', [f(s, w, Y + h), f(t, w, Y + k), f(t, -w, Y + k), f(s, -w, Y + h)], '#fff', { abs: 1 });
        for (const o of [-1, 1]) { const bas = y => vide ? y - 0.75 : -0.05, ho = Math.min(0.92, h * 1.6 + 0.02), kk = Math.min(0.92, k * 1.6 + 0.02), F = (P, c) => K.quad('concrete', o > 0 ? P : [P[1], P[0], P[3], P[2]], c); F([f(s, o * (w + 0.02), bas(h)), f(t, o * (w + 0.02), bas(k)), f(t, o * (w + 0.02), k + kk), f(s, o * (w + 0.02), h + ho)], BT); F([f(t, o * (w - 0.24), k), f(s, o * (w - 0.24), h), f(s, o * (w - 0.24), h + ho), f(t, o * (w - 0.24), k + kk)], B2); K.quad('concrete', o > 0 ? [f(s, w + 0.02, h + ho), f(t, w + 0.02, k + kk), f(t, w - 0.24, k + kk), f(s, w - 0.24, h + ho)] : [f(s, -w + 0.24, h + ho), f(t, -w + 0.24, k + kk), f(t, -w - 0.02, k + kk), f(s, -w - 0.02, h + ho)], B2);
          if (Math.min(h, k) > 0.6) { const u = f(s, o * (w - 0.11), h + ho), v = f(t, o * (w - 0.11), k + kk), l = H2$1(v[0] - u[0], v[2] - u[2]); K.at((u[0] + v[0]) / 2, 0, (u[2] + v[2]) / 2, -Math.atan2(v[2] - u[2], v[0] - u[0]), e => { e.box('metal', 0, (u[1] + v[1]) / 2 + 0.24, 0, l + 0.03, 0.05, 0.05, '#7d878b', { rz: Math.atan2(v[1] - u[1], l) }); e.box('metal', 0, (u[1] + v[1]) / 2 - 0.03, 0, 0.05, 0.3, 0.05, '#7d878b'); }); }
          if (Math.max(h, k) > 0.12) { const u = q.at(M, o * (w - 0.1)), hm = (h + k) / 2, l = (t - s) / 2 + 0.12, rot = -Math.atan2(u.dz, u.dx); Z.push({ x: u.x, z: u.z, rot, col: [{ x0: -l, x1: l, z0: -0.14, z1: 0.14, y0: vide ? hm - 0.75 : -0.2, y1: hm + 0.9, hard: true }] }); } }
        if (vide) { K.quad('concrete', [f(s, -w, h - 0.75), f(t, -w, k - 0.75), f(t, w, k - 0.75), f(s, w, h - 0.75)], '#a89d8b'); const u = q.at(M); Z.push({ x: u.x, z: u.z, rot: -Math.atan2(u.dz, u.dx), col: [{ x0: -(t - s) / 2, x1: (t - s) / 2, z0: -w, z1: w, y0: PONT.h - 0.75, y1: PONT.h - 0.1 }] }); }
      }
      for (const e of [-1, 1]) { const s = q.po + e * cul, K = kit(q.at(s).x, q.at(s).z), P = [f(s, -w, -0.05), f(s, w, -0.05), f(s, w, PONT.h - 0.4), f(s, -w, PONT.h - 0.4)]; K.quad('concrete', e > 0 ? [P[1], P[0], P[3], P[2]] : P, '#b9ad99'); for (let i = 0; i < 4; i++) { const v = q.at(s, -w + (i + 0.5) * w / 2); Z.push({ x: v.x, z: v.z, rot: -Math.atan2(v.dz, v.dx), col: [{ x0: -0.2, x1: 0.4, z0: -w / 4 - 0.05, z1: w / 4 + 0.05, y0: 0, y1: PONT.h - 0.4, hard: true }] }); } }
      const v = q.at(q.po), rn = this.id[q.pont], pj = rn.proj(v.x, v.z), rp = rn.at(pj.t), ry = -Math.atan2(rp.dz, rp.dx), K = kit(v.x, v.z); for (const o of [-3, 0, 3]) { const c = rn.at(pj.t + o); K.cyl('concrete', c.x, 0, c.z, 0.36, 0.36, PONT.h - 1.1, 16, '#c9bda8'); Z.push({ x: c.x, z: c.z, rot: ry, col: [{ x0: -0.36, x1: 0.36, z0: -0.36, z1: 0.36, y0: 0, y1: PONT.h - 1, hard: true }] }); } K.at(v.x, PONT.h - 1.12, v.z, ry, e => e.box('concrete', 0, 0, 0, 8, 0.4, 0.9, '#c4b8a2', { b: 0.04 }));
    }
  }
  separateur(kit) {
    const q = this.id.n10, L = coupe([[0, q.L]], ...(() => { const n = q.n.find(e => e.n.b.length > 2), c = Math.max(...n.n.b.filter(b => b.r === q).map(b => b.c)); return [n.s - c - 2, n.s + c + 2]; })()); for (const [a, b] of L) { const n = Math.round((b - a) / 4); for (let i = 0; i < n; i++) { const s = a + (b - a) * i / n, t = a + (b - a) * (i + 1) / n, f = (u, o, y) => { const p = q.at(u, o); return [p.x, y, p.z]; }, K = kit(q.at(s).x, q.at(s).z), pr = [[0.3, 0], [0.3, 0.08], [0.17, 0.3], [0.09, 0.8]]; for (const e of [-1, 1]) for (let j = 0; j < 3; j++) { const [o0, y0] = pr[j], [o1, y1] = pr[j + 1], P = [f(s, e * o0, y0), f(t, e * o0, y0), f(t, e * o1, y1), f(s, e * o1, y1)]; K.quad('concrete', e > 0 ? P : [P[1], P[0], P[3], P[2]], '#d2c6b1'); } K.quad('concrete', [f(s, 0.09, 0.8), f(t, 0.09, 0.8), f(t, -0.09, 0.8), f(s, -0.09, 0.8)], '#ddd2be'); } for (const e of [[a, 1], [b, -1]]) { const p = q.at(e[0]); kit(p.x, p.z).at(p.x, 0, p.z, -Math.atan2(p.dz, p.dx), k => k.box('concrete', 0, 0, 0, 0.12, 0.8, 0.5, '#e0a92c', { b: 0.04 })); } const c = Math.ceil((b - a) / 14); for (let i = 0; i < c; i++) { const s = a + (b - a) * (i + 0.5) / c, p = q.at(s), l = (b - a) / c / 2 + 0.2; this.murs.push({ x: p.x, z: p.z, rot: -Math.atan2(p.dz, p.dx), col: [{ x0: -l, x1: l, z0: -0.24, z1: 0.24, y0: 0, y1: 0.8, hard: true }] }); } }
  }
  placette(kit, arbres, lampes) {
    const c = m(plan.place.centre), K = kit(...c), bac = (x, z, a, t, s = 0.8) => { K.at(x, YT, z, 0, k => { k.cyl('concrete', 0, 0, 0, a, a * 1.04, 0.46, 20, '#d9ccb6'); k.cyl('concrete', 0, 0.46, 0, a * 1.1, a * 1.1, 0.07, 20, '#cdbfa7'); k.geo('sand', new THREE.CircleGeometry(a * 0.92, 20).rotateX(-Math.PI / 2), '#d9b98a', { y: 0.534 }); }); this.murs.push({ x, z, rot: 0, col: [{ x0: -a * 0.92, x1: a * 0.92, z0: -a * 0.92, z1: a * 0.92, y0: 0, y1: YT + 0.53, hard: true }] }); arbres.push({ t, x, z, s, y: YT + 0.45 }); };
    bac(c[0], c[1], 2.1, 'palmier', 1.1); for (const [a, b] of [[-23, -17], [23, -17], [-23, 17], [23, 17], [0, -17], [0, 17], [-23, 0], [23, 0]]) bac(c[0] + a, c[1] + b, 1.15, a && b ? 'olivier' : 'palmier', a && b ? 0.82 : 0.86); for (const [a, b, r] of [[-12, -8, 0], [12, -8, 0], [-12, 8, Math.PI], [12, 8, Math.PI]]) lampes.push({ x: c[0] + a, z: c[1] + b, ry: r, s: 0.72, y: YT });
    for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, w = Math.PI * 2 * 8.5 / 48; K.at(c[0] + Math.cos(a) * 8.5, YT, c[1] + Math.sin(a) * 8.5, -a, k => k.quad('concrete', [[-0.16, 0.006, w / 2], [0.16, 0.006, w / 2], [0.16, 0.006, -w / 2], [-0.16, 0.006, -w / 2]], '#b98a62')); }
  }
  sable(kit) {
    const b = (s, k) => 0.5 + 0.5 * Math.sin(s * 0.21 + k) * Math.sin(s * 0.083 + k * 2.3); this.A.forEach((poly, k) => { const P = D$1(poly), n = P.length; let s = 0; for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n], l = H2$1(q[0] - p[0], q[1] - p[1]); if (l < 0.02) continue; const c = Math.max(1, Math.ceil(l / 5)), nx = -(q[1] - p[1]) / l, nz = (q[0] - p[0]) / l; for (let j = 0; j < c; j++) { const f = t => { const u = b(s + l * t, k), x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t, w = 0.25 + 1.5 * u * u; return [[x, Y + 0.006, z], [x + nx * w, Y + 0.006, z + nz * w], Math.min(1, u * 1.35)]; }, A = f(j / c), B = f((j + 1) / c); if (A[2] + B[2] > 0.3) kit(A[0][0], A[0][2]).quad('drift', [A[0], B[0], B[1], A[1]], '#fff', { abs: 1, a: [A[2], B[2], 0, 0] }); } s += l; } });
  }
  voir(o, max) { if (!o.boundingSphere && !o.isInstancedMesh) o.geometry.computeBoundingSphere(); (this.lod ||= []).push([o, (o.isInstancedMesh ? o : o.geometry).boundingSphere, max]); }
  pres(o, d) { o.frustumCulled = false; o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); (this.inst ||= []).push([o, o.instanceMatrix.array.slice(), d * d]); }
  cadre(p) { if (this.inst && (!this.pi || H2$1(p.x - this.pi[0], p.z - this.pi[1]) > 12)) { this.pi = [p.x, p.z]; for (const [o, A, d] of this.inst) { const B = o.instanceMatrix.array; let n = 0; for (let i = 0; i < A.length; i += 16) { const x = A[i + 12] - p.x, z = A[i + 14] - p.z; if (x * x + z * z < d) { for (let j = 0; j < 16; j++) B[n + j] = A[i + j]; n += 16; } } o.count = n / 16; o.visible = n > 0; o.instanceMatrix.needsUpdate = true; } this.game.shadowDirty = true; } const g = this.game, dd = g.hyper?.dedans || g.ags?.dedans || g.logi?.dedans || g.mb?.dedans; for (const [o, s, m] of this.lod || []) o.visible = H2$1(s.center.x - p.x, s.center.z - p.z) - s.radius < (dd ? Math.min(m, 110) : m); for (const c of g.ctxs) { const d = H2$1(c.zone.x - p.x, c.zone.z - p.z) - c.zone.r, l = d > 105 ? 1 : 0; c.root.visible = d < (dd ? 120 : 380) && !(g.btq?.dedans ? c.lot.id !== 'mode' && c.lot.id !== 'custom' : c.cl); if (l === c.loin) continue; c.loin = l; for (const e of c.root.children) if (e.isMesh && FIN.has(e.material.name)) e.visible = !l; } for (const t of g.fleet) t.m.body.visible = t === g.veh || H2$1(t.x - p.x, t.z - p.z) < 250; }
  actifs(p) { if (this.pa && H2$1(p.x - this.pa[0], p.z - this.pa[1]) < 24) return; this.pa = [p.x, p.z]; const g = this.game; this.Z ||= this.zones(); g.zones = g.zones.filter(z => !z.mur); for (const z of this.Z) if (H2$1(z.x - p.x, z.z - p.z) < 78 + z.r) g.zones.push(z); }
  zones() { return this.murs.map((w, i) => ({ id: 'mur' + i, mur: 1, x: w.x, z: w.z, rot: w.rot, cos: Math.cos(w.rot), sin: Math.sin(w.rot), acts: [], r: Math.max(...w.col.map(c => H2$1(c.x1, c.z1))) + 1.2, col: w.col.map(c => ({ on: true, ray: false, kind: 'dur', ...c })) })); }
  nom(x, z) { let b = null; for (const r of this.R) { if (r.cl === 'acc' || r.cl === 'bret') continue; const p = r.proj(x, z, r.h + 3); if (p && p.d < r.h + 3 && (!b || p.d < b.d)) b = { d: p.d, n: r.nom }; } return b ? b.n : this.quartier(x, z); }
  quartier(x, z) { const [ox, oz] = plan.origine, X = x / plan.echelle + ox, Q = z / plan.echelle + oz; return plan.quartiers.find(([, a, c, d, e]) => X > a && X < d && Q > c && Q < e)?.[0]; }
}
const PMR = () => slot('pmr', 128, 128, (c, w) => { c.fillStyle = '#2c62ad'; c.fillRect(0, 0, w, w); c.strokeStyle = c.fillStyle = '#f4f1e6'; c.lineCap = c.lineJoin = 'round'; c.lineWidth = 9; c.beginPath(); c.arc(56, 82, 27, -1.9, 2.6); c.stroke(); c.beginPath(); c.arc(53, 22, 10, 0, 7); c.fill(); c.beginPath(); c.moveTo(54, 38); c.lineTo(57, 68); c.lineTo(84, 68); c.lineTo(97, 98); c.lineTo(107, 94); c.moveTo(55, 52); c.lineTo(78, 52); c.stroke(); });

const Q$1 = Math.PI / 2, WOOD = '#a97c52', INOX = '#b9b9b4';
const V$4 = new THREE.Vector3(), W$3 = new THREE.Vector3(), X = new THREE.Vector3();
const alive = (g, f) => g.reg.fx.push(f);

const caisson = (k, x, y, z, w, h, d, c, { m = 'wood', t = 0.02, sh = [], back = c, b = 0.004 } = {}) => { for (const s of [-1, 1]) k.box(m, x + s * (w / 2 - t / 2), y, z, t, h, d, c, { b }); k.box(m, x, y, z, w - t * 2, t, d - 0.004, c); k.box(m, x, y + h - t, z, w - t * 2, t, d - 0.004, c); k.box(m, x, y + t, z - d / 2 + 0.008, w - t * 2, h - t * 2, 0.008, back); for (const e of sh) k.box(m, x, y + e, z - 0.01, w - t * 2, 0.016, d - 0.04, c); };
const poignee = (k, x, y, z, len = 0.12, vert = false, c = INOX) => { const g = len / 2 - 0.012; for (const s of [-1, 1]) k.box('steel', x + (vert ? 0 : s * g), y + (vert ? s * g : 0) - 0.005, z + 0.012, 0.01, 0.01, 0.024, c); k.box('steel', x, y - (vert ? len / 2 : 0.006), z + 0.028, vert ? 0.013 : len, vert ? len : 0.012, 0.011, c, { b: 0.004 }); };
function tiroir(p, { x = 0, y, zf, w, h, d, c, m = 'wood', n = 'le tiroir', hd, metal, ferme }) {
  const S = p.store({ x0: x - w / 2 + 0.035, x1: x + w / 2 - 0.035, y0: y + 0.022, y1: y + h - 0.006, z0: zf - d + 0.03, z1: zf - 0.035 });
  return p.part({ l: n, slide: [0, 0, d * 0.74], store: S, sp: 2.8, snd: metal ? 'metal' : '', lock: ferme }, k => { k.box(m, x, y, zf - 0.009, w, h, 0.018, c, { b: 0.005 }); poignee(k, x, y + h * 0.62, zf, hd || Math.min(0.16, w * 0.4)); const iw = w - 0.05, ih = h * 0.68, u = metal ? '#8d9194' : '#c9a878', mm = metal ? 'metal' : 'wood'; k.box(mm, x, y + 0.012, zf - d / 2 - 0.01, iw, 0.008, d - 0.03, u); for (const s of [-1, 1]) k.box(mm, x + s * (iw / 2 - 0.006), y + 0.012, zf - d / 2 - 0.01, 0.012, ih, d - 0.03, u); k.box(mm, x, y + 0.012, zf - d + 0.018, iw - 0.024, ih, 0.012, u); });
}
function porte(p, { x, y, zf, w, h, side = -1, c, m = 'wood', store, glass, t = 0.02, n = 'la porte', max = 1.85, snd, cadre = true }) {
  const hx = x + side * w / 2, u = x - side * (w / 2 - 0.045);
  return p.part({ l: n, at: [hx, 0, zf], ax: 'y', max: side < 0 ? -max : max, store, snd }, k => { if (glass) { for (const e of [y, y + h - 0.045]) k.box(m, x, e, zf + t / 2, w, 0.045, t, c, { b: 0.004 }); for (const s of [-1, 1]) k.box(m, x + s * (w / 2 - 0.022), y + 0.045, zf + t / 2, 0.044, h - 0.09, t, c, { b: 0.004 }); k.box('verre', x, y + 0.045, zf + t / 2, w - 0.088, h - 0.09, 0.006, '#cfd9da'); } else { k.box(m, x, y, zf + t / 2, w, h, t, c, { b: 0.005 }); if (cadre && w > 0.2 && h > 0.25) { for (const e of [y + 0.012, y + h - 0.062]) k.box(m, x, e, zf + t + 0.003, w - 0.024, 0.05, 0.008, c, { b: 0.003 }); for (const s of [-1, 1]) k.box(m, x + s * (w / 2 - 0.037), y + 0.062, zf + t + 0.003, 0.05, h - 0.124, 0.008, c, { b: 0.003 }); } } poignee(k, u, y + (y > 1 ? 0.13 : h - 0.13), zf + t + 0.004, 0.13, true); for (const e of [0.12, h - 0.14]) k.cyl('steel', hx - side * 0.006, y + e, zf + t * 0.6, 0.007, 0.007, 0.035, 6, '#8f8b84'); });
}
function affiche(ctx, n, x, y, z, ry, w, h, slot, o = {}) { return ctx.meuble(n, x, y, z, ry, k => { const c = o.c || '#4a3a2c', b = o.b ?? 0.03; k.box('flat', 0, 0, 0.007, w, h, 0.012, '#2a2620'); if (b) { for (const e of [-b * 0.6, h - b * 0.4]) k.box('gloss', 0, e, 0.014, w + b * 1.2, b, 0.026, c, { b: 0.006 }); for (const s of [-1, 1]) k.box('gloss', s * (w / 2 + b * 0.1), b * 0.4, 0.014, b, h - b * 0.8, 0.026, c, { b: 0.006 }); } k.panel(o.m || (o.glow ? 'atlasGlow' : 'atlas'), 0, 0, 0.0142, w, h, 0, slot, o.tint || '#fff'); }, { wall: true }); }

const feuille = (k, m, c, x, y, z, yaw, len, wid, up, droop, fold = 0.35) => {
  const n = 5, P = [], I = [], U = [], cy = Math.cos(yaw), sy = Math.sin(yaw); let r = 0, h = 0, a = up;
  for (let i = 0; i <= n; i++) { const t = i / n, w = wid * Math.sin(Math.PI * Math.min(0.97, 0.12 + t * 0.88)) ** 0.75; for (const s of [-1, 0, 1]) { const e = s * w / 2, g = Math.abs(s) * w * fold * 0.5; P.push(x + cy * (r - Math.sin(a) * g) - sy * e, y + h + Math.cos(a) * g, z + sy * (r - Math.sin(a) * g) + cy * e); U.push(t, (s + 1) / 2); } r += Math.cos(a) * len / n; h += Math.sin(a) * len / n; a -= droop / n; }
  for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const q = i * 3 + j; I.push(q, q + 1, q + 3, q + 1, q + 4, q + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const N = g.attributes.normal.array, v = P.length / 3, f = N[4] < 0 ? -1 : 1, A = [...N].map(e => e * f), B = A.map(e => -e), J = f > 0 ? I : I.map((_, i) => I[i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i]);
  k.push(m, [...P, ...P], [...A, ...B], [...U, ...U], [...J, ...J.map((_, i) => J[i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i] + v)], c); g.dispose();
};
function pot(k, s, st) {
  const c = ['#c27850', '#e6ddcb', '#4d6b66'][st], m = st ? 'gloss' : 'concrete';
  k.cyl(m, 0, 0, 0, 0.19 * s, 0.215 * s, 0.022 * s, 20, c); k.cyl(m, 0, 0.018 * s, 0, 0.13 * s, 0.185 * s, 0.25 * s, 20, c); k.cyl(m, 0, 0.255 * s, 0, 0.2 * s, 0.212 * s, 0.062 * s, 20, c); k.geo(m, new THREE.TorusGeometry(0.205 * s, 0.012 * s, 6, 22), c, { y: 0.317 * s, rx: Q$1 }); k.geo(m, new THREE.TorusGeometry(0.17 * s, 0.005 * s, 5, 20), c, { y: 0.16 * s, rx: Q$1 });
  k.cyl('flat', 0, 0.29 * s, 0, 0.196 * s, 0.194 * s, 0.012 * s, 16, '#33241a'); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = (0.05 + (i % 4) * 0.036) * s; k.geo('flat', new THREE.IcosahedronGeometry(0.014 * s, 0), i % 3 ? '#4b3526' : '#8a7a66', { x: Math.cos(a) * r, y: 0.305 * s, z: Math.sin(a) * r }); }
}
function plant(ctx, x, y, z, s = 1, o = {}) {
  const i = (ctx.np = (ctx.np || 0) + 1) + ctx.lot.id.length, t = o.t ?? ['aloe', 'ficus', 'palme'][i % 3], st = o.pot ?? i % 3, nm = { aloe: 'Aloès en pot', ficus: 'Ficus en pot', palme: 'Palmier en pot' }[t];
  return ctx.objet(nm, x, y, z, i * 0.9, k => {
    pot(k, s, st); const g = (n, f) => { for (let j = 0; j < n; j++) f(j, j * 2.4); }, y0 = 0.3 * s;
    if (t === 'aloe') g(17, (j, a) => feuille(k, 'gloss', ['#6d8a4f', '#7d9a5c', '#5f7c48'][j % 3], Math.cos(a) * 0.03 * s, y0, Math.sin(a) * 0.03 * s, a, (0.34 + (j % 4) * 0.05) * s * (j < 6 ? 0.82 : 1), 0.062 * s, j < 6 ? 1.35 : 1.0 - (j % 3) * 0.16, 0.35 + (j % 3) * 0.2, 0.7));
    if (t === 'palme') { for (let q = 0; q < 3; q++) k.cyl('wood', (q - 1) * 0.035 * s, y0, (q % 2) * 0.04 * s, 0.017 * s, 0.012 * s, (0.2 + q * 0.07) * s, 7, '#8a6a45'); g(9, (j, a) => { const h = (0.2 + (j % 3) * 0.07) * s; for (const [e, l] of [[0, 0.62], [0.28, 0.5], [-0.28, 0.5]]) feuille(k, 'flat', ['#5c7d45', '#6f9151', '#4f6f3d'][(j + (e > 0)) % 3], ((j % 3) - 1) * 0.035 * s, y0 + h, ((j % 3) % 2) * 0.04 * s, a + e, l * s, 0.05 * s, 1.15 - (j % 3) * 0.16, 1.35, 0.5); }); }
    if (t === 'ficus') { k.cyl('wood', 0, y0, 0, 0.02 * s, 0.014 * s, 0.42 * s, 8, '#8f7350'); for (const [a, h, r] of [[0.4, 0.2, 0.5], [2.5, 0.27, -0.55], [4.5, 0.32, 0.45]]) k.cyl('wood', Math.cos(a) * 0.05 * s, 0, Math.sin(a) * 0.05 * s, 0.01 * s, 0.007 * s, 0.24 * s, 6, '#8f7350', { y: y0 + (h + 0.09) * s, rz: -Math.cos(a) * 0.6, rx: Math.sin(a) * 0.6 }); g(34, (j, a) => { const u = j / 34, h = (0.2 + u * 0.5) * s, r = (0.05 + 0.15 * Math.sin(Math.PI * (0.25 + u * 0.7))) * s; feuille(k, 'gloss', ['#3f6b3c', '#4d7c45', '#5b8a4d', '#376035'][j % 4], Math.cos(a) * r * 0.7, y0 + h, Math.sin(a) * r * 0.7, a, 0.17 * s, 0.078 * s, 0.55 - (j % 3) * 0.3, 0.8, 0.35); }); }
    k.solid(0, 0, 0, 0.38 * s, 0.5 * s, 0.38 * s, { ray: false });
  }, { pad: 0.02, core: [0.212 * s, 0.56 * s] });
}

const furn = {
  plant,
  table(ctx, x, y, z, ry, w = 1.4, c = WOOD) { return ctx.meuble('Table', x, y, z, ry, (k, p) => {
    for (let i = 0; i < 5; i++) k.box('wood', 0, 0.725, -0.32 + i * 0.16, w, 0.035, 0.157, c, { b: 0.006 }); for (const s of [-1, 1]) { k.box('wood', s * (w / 2 - 0.015), 0.722, 0, 0.03, 0.041, 0.8, c, { b: 0.006 }); k.box('wood', 0, 0.63, s * 0.32, w - 0.2, 0.09, 0.025, c, { b: 0.004 }); k.box('wood', s * (w / 2 - 0.09), 0.63, 0, 0.025, 0.09, 0.62, c, { b: 0.004 }); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) { k.box('wood', a * (w / 2 - 0.08), 0.36, b * 0.32, 0.075, 0.365, 0.075, c, { b: 0.01 }); k.cyl('wood', a * (w / 2 - 0.08), 0.02, b * 0.32, 0.02, 0.036, 0.35, 12, c); k.cyl('flat', a * (w / 2 - 0.08), 0, b * 0.32, 0.022, 0.022, 0.02, 10, '#2a2622'); }
    k.solid(0, 0, 0, w, 0.762, 0.8, { ray: false }); p.child('Coupe à fruits', q => { q.at(0.12, 0.762, 0.04, 0, () => { q.cyl('gloss', 0, 0, 0, 0.05, 0.045, 0.018, 16, '#c5684a'); q.cyl('gloss', 0, 0.018, 0, 0.05, 0.135, 0.065, 20, '#c5684a', { open: 1 }); q.cyl('gloss', 0, 0.02, 0, 0.049, 0.115, 0.042, 18, '#8f4630'); q.geo('gloss', new THREE.TorusGeometry(0.135, 0.005, 5, 22), '#d98a68', { y: 0.083, rx: Q$1 }); for (const [a, r, cc] of [[0, 0.055, '#d99a2b'], [2.1, 0.055, '#c8432b'], [4.2, 0.055, '#8fae4a'], [1, 0, '#d9772b']]) { q.geo('gloss', new THREE.SphereGeometry(0.037, 12, 9), cc, { x: Math.cos(a) * r, y: r ? 0.082 : 0.128, z: Math.sin(a) * r }); q.cyl('wood', Math.cos(a) * r, r ? 0.115 : 0.161, Math.sin(a) * r, 0.002, 0.002, 0.012, 5, '#4a3826'); } }); }); }); },
  chair(ctx, x, y, z, ry, c = '#8f6540') { return ctx.meuble('Chaise', x, y, z, ry, (k, p) => {
    k.box('wood', 0, 0.44, 0.005, 0.43, 0.028, 0.42, c, { b: 0.01 }); k.box('plaster', 0, 0.463, 0.01, 0.37, 0.03, 0.35, '#b98a6a', { b: 0.013 }); for (const a of [-1, 1]) { k.box('wood', a * 0.18, 0, 0.18, 0.038, 0.44, 0.038, c, { b: 0.006 }); k.box('wood', a * 0.18, 0, -0.18, 0.038, 0.46, 0.038, c, { b: 0.006 }); k.box('wood', a * 0.18, 0.44, -0.205, 0.036, 0.5, 0.03, c, { b: 0.007, rx: -0.12 }); k.box('wood', a * 0.18, 0.2, 0, 0.02, 0.028, 0.33, c); } for (const s of [0.18, -0.18]) k.box('wood', 0, s > 0 ? 0.24 : 0.16, s, 0.33, 0.028, 0.02, c); k.box('wood', 0, 0.86, -0.236, 0.4, 0.075, 0.024, c, { b: 0.01, rx: -0.12 }); for (let i = 0; i < 4; i++) k.box('wood', -0.105 + i * 0.07, 0.47, -0.213, 0.028, 0.41, 0.012, c, { b: 0.004, rx: -0.12 });
    k.solid(0, 0, 0, 0.42, 0.47, 0.42, { ray: false }); k.solid(0, 0.47, -0.2, 0.4, 0.45, 0.06, { ray: false }); p.seat(0, 0.47, 0.02, 0); }); },
  bed(ctx, x, y, z, ry, c = '#b7583c') { return ctx.meuble('Lit', x, y, z, ry, (k, p) => {
    const b = '#7d5a3b'; for (const s of [-1, 1]) { k.box('wood', s * 0.75, 0.16, 0, 0.04, 0.17, 2.0, b, { b: 0.008 }); k.box('wood', s * 0.73, 0, -1.03, 0.085, 1.12, 0.085, b, { b: 0.012 }); k.geo('wood', new THREE.SphereGeometry(0.05, 12, 8), b, { x: s * 0.73, y: 1.15, z: -1.03 }); k.box('wood', s * 0.73, 0, 1.02, 0.075, 0.52, 0.075, b, { b: 0.012 }); } k.box('wood', 0, 0.86, -1.03, 1.4, 0.12, 0.05, b, { b: 0.012 }); k.box('wood', 0, 0.46, -1.03, 1.4, 0.07, 0.045, b, { b: 0.01 }); for (let i = 0; i < 9; i++) k.box('wood', -0.6 + i * 0.15, 0.5, -1.03, 0.09, 0.37, 0.022, '#8d6846', { b: 0.005 }); k.box('wood', 0, 0.16, 1.02, 1.4, 0.24, 0.035, b, { b: 0.01 }); for (let i = 0; i < 7; i++) k.box('wood', 0, 0.24, -0.84 + i * 0.28, 1.44, 0.02, 0.08, '#a98458');
    k.box('plaster', 0, 0.27, 0, 1.42, 0.22, 1.98, '#f1ebdf', { b: 0.06 }); k.box('plaster', 0, 0.3, 0.32, 1.5, 0.215, 1.36, c, { b: 0.07 }); k.box('plaster', 0, 0.455, -0.3, 1.49, 0.075, 0.24, '#f4eee2', { b: 0.03 }); for (let i = 0; i < 3; i++) k.box('plaster', 0, 0.505, 0.12 + i * 0.36, 1.44, 0.018, 0.03, c, { b: 0.008 }); k.solid(0, 0, 0, 1.55, 0.5, 2.1, { ray: false }); k.solid(0, 0.5, -1.03, 1.55, 0.6, 0.08, { ray: false });
    for (const q of [-0.36, 0.36]) p.child('Oreiller', e => { e.box('plaster', q, 0.49, -0.74, 0.6, 0.13, 0.38, '#fbf7ee', { b: 0.06 }); e.box('plaster', q, 0.55, -0.74, 0.5, 0.045, 0.28, '#fffdf6', { b: 0.02 }); }); p.seat(0, 0.5, -0.5, 0, { w: 1.4, d: 1.45, up: 0.12, eye: 0.46, pitch: 0.28, label: 'S’allonger' }); }); },
  sofa(ctx, x, y, z, ry, c = '#6d7f73') { return ctx.meuble('Canapé', x, y, z, ry, (k, p) => {
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.cyl('wood', a * 0.88, 0, b * 0.33, 0.018, 0.028, 0.1, 10, '#5a3f2a'); k.box('plaster', 0, 0.1, 0, 1.94, 0.18, 0.82, c, { b: 0.04 }); k.box('plaster', 0, 0.26, -0.34, 1.9, 0.46, 0.15, c, { b: 0.06, rx: -0.08 }); for (const q of [-1, 1]) { k.box('plaster', q * 0.94, 0.12, 0, 0.17, 0.44, 0.84, c, { b: 0.07 }); k.box('plaster', q * 0.42, 0.27, 0.05, 0.83, 0.15, 0.66, c, { b: 0.05 }); k.box('plaster', q * 0.42, 0.4, -0.22, 0.81, 0.4, 0.17, c, { b: 0.065, rx: -0.17 }); k.box('flat', q * 0.42, 0.34, 0.383, 0.76, 0.006, 0.006, '#4a554d'); for (const e of [-0.2, 0.2]) k.geo('flat', new THREE.SphereGeometry(0.012, 8, 6), '#4a554d', { x: q * 0.42 + e, y: 0.64, z: -0.155 }); }
    k.solid(0, 0, 0.06, 1.7, 0.42, 0.72, { ray: false }); k.solid(0, 0, -0.33, 2.05, 0.78, 0.2, { ray: false }); for (const q of [-1, 1]) { k.solid(q * 0.94, 0, 0, 0.18, 0.57, 0.85, { ray: false }); p.seat(q * 0.42, 0.42, 0.06, 0, { w: 0.7 }); } p.child('Coussin', e => { e.box('plaster', 0.68, 0.43, -0.05, 0.4, 0.4, 0.13, '#d9a441', { b: 0.06, rx: -0.28, rz: 0.12 }); }); p.child('Coussin', e => { e.box('plaster', -0.7, 0.43, -0.05, 0.38, 0.38, 0.13, '#e9dcc4', { b: 0.06, rx: -0.28, rz: -0.14 }); }); }); },
  kitchen(ctx, x, y, z, ry, w = 2.6, c = '#8aa39b') { return ctx.meuble('Cuisine', x, y, z, ry, (k, p) => {
    const n = Math.round(w / 0.62), u = w / n, X0 = i => -w / 2 + (i + 0.5) * u, sx = w * 0.22, hx = -w * 0.24, g = p.game; k.box('flat', 0, 0, -0.03, w - 0.04, 0.09, 0.5, '#2f2a26');
    for (let i = 0; i < n; i++) { caisson(k, X0(i), 0.09, 0, u, 0.765, 0.56, c, { sh: i === 1 ? [] : [0.37], back: '#d8ccb8' }); caisson(k, X0(i), 1.48, -0.12, u, 0.64, 0.32, c, { sh: [0.3], back: '#d8ccb8' }); }
    k.box('concrete', 0, 0.856, 0.012, w + 0.04, 0.042, 0.625, '#e9dfcc', { b: 0.012 }); k.box('gloss', 0, 0.898, -0.292, w, 0.13, 0.014, '#f2ead8', { b: 0.004 }); for (let i = 0; i < Math.round(w / 0.13); i++) k.box('flat', -w / 2 + 0.065 + i * 0.13, 0.9, -0.2845, 0.003, 0.126, 0.002, '#cbbfa8');
    k.box('steel', sx, 0.896, 0.02, 0.54, 0.008, 0.42, '#c4c4c0', { b: 0.003 }); k.box('flat', sx - 0.05, 0.9005, 0.03, 0.38, 0.003, 0.32, '#6d6d6a'); k.box('steel', sx - 0.05, 0.9025, 0.03, 0.34, 0.002, 0.28, '#8b8b87'); k.cyl('steel', sx - 0.05, 0.9045, 0.03, 0.024, 0.024, 0.002, 14, '#444'); k.cyl('steel', sx, 0.9, -0.17, 0.022, 0.018, 0.035, 14, '#ccc'); k.cyl('steel', sx, 0.93, -0.17, 0.011, 0.011, 0.2, 10, '#ccc'); k.geo('steel', new THREE.TorusGeometry(0.06, 0.011, 8, 14, Math.PI), '#ccc', { x: sx, y: 1.13, z: -0.11, ry: Q$1 }); k.cyl('steel', sx, 1.085, -0.05, 0.012, 0.011, 0.05, 10, '#ccc'); k.box('steel', sx + 0.04, 0.955, -0.17, 0.06, 0.012, 0.014, '#ccc', { b: 0.004 });
    k.box('gloss', hx, 0.897, 0.02, 0.54, 0.012, 0.44, '#17181a', { b: 0.004 }); for (const a of [-0.13, 0.13]) for (const b of [-0.1, 0.1]) k.geo('flat', new THREE.RingGeometry(0.062, 0.072, 22), '#55585c', { x: hx + a, y: 0.9102, z: 0.01 + b, rx: -Q$1 }); for (let i = 0; i < 4; i++) { k.cyl('gloss', hx - 0.15 + i * 0.1, 0.825, 0.3, 0.017, 0.015, 0.02, 12, '#e9e3d6', { rx: Q$1, y: 0.835, z: 0.33 }); }
    k.solid(0, 0, 0, w, 0.898, 0.6, { ray: false }); k.solid(0, 1.48, -0.12, w, 0.64, 0.33, { ray: false });
    for (let i = 0; i < n; i++) { const xx = X0(i), iw = u / 2 - 0.03; if (i === 1) { for (const [j, h, e] of [[0, 0.3, 0.11], [1, 0.22, 0.42], [2, 0.165, 0.65]]) tiroir(p, { x: xx, y: e, zf: 0.3, w: u - 0.012, h, d: 0.5, c }); } else porte(p, { x: xx, y: 0.112, zf: 0.28, w: u - 0.012, h: 0.7, side: i % 2 ? 1 : -1, c, store: p.store({ x0: xx - iw, x1: xx + iw, y0: 0.112, y1: 0.44, z0: -0.24, z1: 0.24 }) }); porte(p, { x: xx, y: 1.49, zf: 0.04, w: u - 0.012, h: 0.62, side: i % 2 ? 1 : -1, c, store: p.store({ x0: xx - iw, x1: xx + iw, y0: 1.502, y1: 1.77, z0: -0.25, z1: 0.02 }) }); }
    const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.178, 8), new THREE.MeshBasicMaterial({ color: '#cfe6ee', transparent: true, opacity: 0.6 })); jet.position.set(sx, 0.995, -0.05); let on = false, ts = 0; p.act({ boxes: [{ x0: sx - 0.12, x1: sx + 0.12, y0: 0.92, y1: 1.24, z0: -0.22, z1: 0.02 }], range: 2.3, label: () => on ? 'Fermer le robinet' : 'Ouvrir le robinet', use: () => { on = !on; g.audio.latch(on); if (on) { p.dyn.add(jet); ts = 0; alive(g, dt => { if (!on) { jet.removeFromParent(); return false; } if ((ts -= dt) < 0) { ts = 1; const d = jet.getWorldPosition(V$4).distanceTo(g.cam.position); if (d < 9) g.audio.water(1.1); } jet.scale.x = jet.scale.z = 1 + Math.random() * 0.16; }); } } });
    const hob = [0, 1, 2, 3].map(i => { const m = new THREE.Mesh(p.hobG ||= new THREE.CircleGeometry(0.062, 20).rotateX(-Q$1), p.hobM ||= new THREE.MeshBasicMaterial({ color: '#ff5a1f', transparent: true, opacity: 0.75, depthWrite: false })); m.position.set(hx + (i % 2 ? 0.13 : -0.13), 0.9108, 0.01 + (i < 2 ? -0.1 : 0.1)); return m; }); let hot = 0; p.act({ boxes: [{ x0: hx - 0.27, x1: hx + 0.27, y0: 0.82, y1: 0.95, z0: -0.2, z1: 0.36 }], range: 2.2, label: () => hot ? hot < 4 ? `Allumer un feu de plus (${hot})` : 'Éteindre la plaque' : 'Allumer la plaque', use: () => { if (hot === 4) { hob.forEach(m => m.removeFromParent()); hot = 0; } else p.dyn.add(hob[hot++]); g.audio.tick(); } }); }); },
  fridge(ctx, x, y, z, ry) { return ctx.meuble('Réfrigérateur', x, y, z, ry, (k, p) => {
    const c = '#e9e3d6'; for (const a of [-1, 1]) for (const b of [-1, 1]) k.cyl('flat', a * 0.27, 0, b * 0.26, 0.022, 0.022, 0.05, 10, '#222'); for (const s of [-1, 1]) k.box('metal', s * 0.312, 0.05, -0.02, 0.036, 1.74, 0.6, c, { b: 0.008 }); k.box('metal', 0, 0.05, -0.3, 0.6, 1.74, 0.04, c); for (const [e, h] of [[0.05, 0.08], [1.18, 0.05], [1.75, 0.04]]) k.box('metal', 0, e, -0.02, 0.6, h, 0.58, c); k.box('gloss', 0, 0.13, -0.275, 0.588, 1.05, 0.012, '#f7f7f4'); k.box('gloss', 0, 1.23, -0.275, 0.588, 0.52, 0.012, '#f7f7f4'); for (const e of [0.42, 0.72, 0.98]) { k.box('verre', 0, e, -0.02, 0.585, 0.008, 0.5, '#d5e4e6'); k.box('gloss', 0, e - 0.004, 0.235, 0.585, 0.016, 0.012, '#f7f7f4'); } k.box('gloss', 0, 0.135, 0.0, 0.56, 0.2, 0.44, '#cfe0e2', { b: 0.012 }); k.box('glow', 0, 1.165, 0.1, 0.12, 0.012, 0.05, '#f3f6ff');
    k.solid(0, 0, 0, 0.68, 1.79, 0.66, { ray: false }); const S = p.store({ x0: -0.28, x1: 0.28, y0: 0.73, y1: 0.97, z0: -0.25, z1: 0.22 }), S2 = p.store({ x0: -0.28, x1: 0.28, y0: 0.43, y1: 0.71, z0: -0.25, z1: 0.22 }), F = p.store({ x0: -0.28, x1: 0.28, y0: 1.235, y1: 1.72, z0: -0.25, z1: 0.22 });
    const d = porte(p, { x: 0, y: 0.07, zf: 0.285, w: 0.66, h: 1.1, c, m: 'metal', store: S, t: 0.045, n: 'le réfrigérateur', cadre: false }); d.store = S; S2.doors.push(d); porte(p, { x: 0, y: 1.19, zf: 0.285, w: 0.66, h: 0.6, c, m: 'metal', store: F, t: 0.045, n: 'le congélateur', cadre: false }); }); },
  rug(ctx, x, y, z, w, d, c) { return ctx.meuble('Tapis', x, y, z, 0, k => { k.box('plaster', 0, 0, 0, w, 0.009, d, c, { b: 0.003 }); k.box('plaster', 0, 0.003, 0, w - 0.26, 0.009, d - 0.26, '#e9d3ab', { b: 0.002 }); k.box('plaster', 0, 0.006, 0, w - 0.42, 0.009, d - 0.42, c, { b: 0.002 }); for (let i = 0; i < 3; i++) k.box('plaster', 0, 0.0085, (i - 1) * d * 0.22, 0.24, 0.009, 0.24, '#e9d3ab', { ry: Math.PI / 4, b: 0.002 }); const n = Math.round(w / 0.05); for (const s of [-1, 1]) for (let i = 0; i < n; i++) k.box('plaster', -w / 2 + (i + 0.5) * w / n, 0, s * (d / 2 + 0.025), 0.012, 0.005, 0.055, '#e9d3ab', { ry: ((i * 7) % 5 - 2) * 0.08 }); }, { flat: true, mine: 1 }); },
  shelf(ctx, x, y, z, ry, w = 1.1) { return ctx.meuble('Bibliothèque', x, y, z, ry, (k, p) => {
    const c = '#94683f', cs = ['#a5452f', '#3f6b62', '#d9a441', '#45536b', '#e6dcc6'], T = ['Roman', 'Atlas', 'Guide du désert', 'Recueil de cuisine', 'Manuel auto', 'Carnet', 'Livre d’histoire']; for (const q of [-1, 1]) k.box('wood', q * (w / 2 - 0.0125), 0, 0, 0.028, 1.82, 0.3, c, { b: 0.006 }); k.box('wood', 0, 0.06, -0.143, w - 0.04, 1.74, 0.012, '#7f5835'); k.box('wood', 0, 1.8, 0, w + 0.03, 0.03, 0.32, c, { b: 0.008 }); k.box('wood', 0, 0, 0.12, w - 0.05, 0.08, 0.02, c); for (let i = 0; i < 5; i++) { if (i < 4) k.box('wood', 0, 0.08 + i * 0.42, 0, w - 0.05, 0.026, 0.285, c, { b: 0.003 }); if (i < 4) k.solid(0, 0.08 + i * 0.42, 0, w, 0.026, 0.3, { ray: false }); } k.solid(0, 0, -0.14, w, 1.82, 0.03, { ray: false }); for (const q of [-1, 1]) k.solid(q * w / 2, 0, 0, 0.03, 1.82, 0.3, { ray: false }); k.solid(0, 1.8, 0, w, 0.03, 0.32, { ray: false });
    for (let i = 0; i < 4; i++) { let u = -w / 2 + 0.06; for (let j = 0; j < 7; j++) { const h = 0.2 + ((j * 13 + i * 7) % 5) * 0.022, t = 0.034 + ((j * 5 + i) % 3) * 0.009; if ((i * 5 + j) % 6) { const cc = cs[(i * 3 + j) % 5], uu = u + t / 2; p.child(T[(i * 3 + j) % 7], e => { const yy = 0.106 + i * 0.42; e.box('flat', uu, yy + 0.004, -0.034, t - 0.008, h - 0.008, 0.166, '#f1e8d2'); for (const s of [-1, 1]) e.box('gloss', uu + s * (t / 2 - 0.002), yy, -0.03, 0.004, h, 0.176, cc); e.box('gloss', uu, yy, 0.057, t, h, 0.006, cc, { b: 0.0025 }); for (const q of [0.16, 0.78]) e.box('gloss', uu, yy + h * q, 0.0605, t * 0.86, 0.008, 0.002, '#e9d3ab'); }, { pad: 0.004 }); } u += t + 0.028; } } p.store({ x0: w / 2 - 0.4, x1: w / 2 - 0.05, y0: 0.107, y1: 0.48, z0: -0.13, z1: 0.14 }, { open: true }); p.store({ x0: w / 2 - 0.4, x1: w / 2 - 0.05, y0: 0.527, y1: 0.9, z0: -0.13, z1: 0.14 }, { open: true }); p.store({ x0: w / 2 - 0.4, x1: w / 2 - 0.05, y0: 0.947, y1: 1.32, z0: -0.13, z1: 0.14 }, { open: true }); }); },
  bench(ctx, x, y, z, ry, w = 1.6, c = '#9d7148') { return ctx.meuble('Banc', x, y, z, ry, (k, p) => {
    for (let i = 0; i < 4; i++) k.box('wood', 0, 0.43, -0.17 + i * 0.115, w, 0.032, 0.1, c, { b: 0.008 }); for (let i = 0; i < 3; i++) k.box('wood', 0, 0.55 + i * 0.12, -0.245 - i * 0.014, w, 0.095, 0.026, c, { b: 0.008, rx: -0.12 }); for (const q of [-1, 1]) { const u = q * (w / 2 - 0.15); k.box('metal', u, 0.395, -0.01, 0.05, 0.035, 0.46, '#3a3733', { b: 0.008 }); k.box('metal', u, 0.02, 0.17, 0.045, 0.385, 0.05, '#3a3733', { b: 0.008, rx: 0.1 }); k.box('metal', u, 0.02, -0.2, 0.045, 0.4, 0.05, '#3a3733', { b: 0.008, rx: -0.12 }); k.box('metal', u, 0.41, -0.265, 0.045, 0.45, 0.028, '#3a3733', { b: 0.007, rx: -0.12 }); for (const e of [0.2, -0.22]) k.box('metal', u, 0, e, 0.09, 0.02, 0.1, '#3a3733', { b: 0.006 }); for (let i = 0; i < 4; i++) k.cyl('steel', u, 0.462, -0.17 + i * 0.115, 0.007, 0.007, 0.003, 8, '#999'); k.box('metal', u, 0.6, 0.0, 0.04, 0.025, 0.42, '#3a3733', { b: 0.008 }); k.box('metal', u, 0.44, 0.19, 0.03, 0.17, 0.03, '#3a3733', { b: 0.006 }); }
    k.solid(0, 0, 0, w, 0.462, 0.48, { ray: false }); k.solid(0, 0.46, -0.27, w, 0.42, 0.07, { ray: false }); const n = w > 1.3 ? 2 : 1; for (let i = 0; i < n; i++) p.seat((i - (n - 1) / 2) * w * 0.46, 0.462, 0.0, 0, { w: 0.6 }); }); }
};
function officeChair(ctx, x, y, z, ry, c = '#3a3f44') { return ctx.meuble('Chaise de bureau', x, y, z, ry, (k, p) => {
  for (let i = 0; i < 5; i++) { const a = i * 1.257 + 0.3; k.box('gloss', Math.cos(a) * 0.14, 0.062, Math.sin(a) * 0.14, 0.28, 0.03, 0.042, '#1d1e20', { ry: -a, b: 0.008 }); for (const s of [-1, 1]) k.cyl('flat', 0, 0, 0, 0.027, 0.027, 0.018, 12, '#111', { rx: Q$1, ry: 0, x: Math.cos(a) * 0.27, y: 0.027, z: Math.sin(a) * 0.27 + s * 0.013 }); k.cyl('steel', Math.cos(a) * 0.27, 0.04, Math.sin(a) * 0.27, 0.007, 0.007, 0.03, 6, '#888'); } k.cyl('gloss', 0, 0.06, 0, 0.04, 0.032, 0.09, 14, '#1d1e20'); k.cyl('steel', 0, 0.14, 0, 0.02, 0.02, 0.25, 12, '#b9b9b4'); k.box('gloss', 0, 0.38, 0, 0.24, 0.035, 0.2, '#1d1e20', { b: 0.008 }); k.box('steel', 0.17, 0.39, 0.02, 0.12, 0.01, 0.02, '#999', { b: 0.004 }); k.box('gloss', 0, 0.41, 0, 0.48, 0.025, 0.46, '#1d1e20', { b: 0.012 }); k.box('plaster', 0, 0.428, 0.01, 0.5, 0.08, 0.48, c, { b: 0.036 }); k.box('gloss', 0, 0.42, -0.255, 0.07, 0.28, 0.025, '#1d1e20', { b: 0.008, rx: -0.12 }); k.box('plaster', 0, 0.58, -0.25, 0.46, 0.56, 0.075, c, { b: 0.035, rx: -0.12 }); k.box('plaster', 0, 0.66, -0.215, 0.38, 0.2, 0.05, c, { b: 0.024, rx: -0.12 }); for (const s of [-1, 1]) { k.box('gloss', s * 0.27, 0.42, -0.02, 0.03, 0.22, 0.045, '#1d1e20', { b: 0.006 }); k.box('flat', s * 0.27, 0.635, 0.01, 0.06, 0.03, 0.27, '#26282b', { b: 0.012 }); }
  k.solid(0, 0, 0, 0.46, 0.5, 0.46, { ray: false }); k.solid(0, 0.5, -0.26, 0.44, 0.6, 0.08, { ray: false }); p.seat(0, 0.5, 0, 0, { eye: 0.7 }); }); }
function armchair(ctx, x, y, z, ry, c = '#5d656b') { return ctx.meuble('Fauteuil', x, y, z, ry, (k, p) => {
  for (const s of [-1, 1]) { k.box('gloss', s * 0.33, 0, 0, 0.032, 0.028, 0.64, '#151617', { b: 0.006 }); for (const q of [-0.29, 0.29]) k.box('gloss', s * 0.33, 0.01, q, 0.03, 0.55, 0.03, '#151617', { b: 0.006 }); k.box('wood', s * 0.33, 0.55, 0, 0.06, 0.03, 0.66, '#a97c52', { b: 0.012 }); } for (const z of [-0.26, 0.26]) k.box('gloss', 0, 0.215, z, 0.64, 0.03, 0.03, '#151617'); for (let i = 0; i < 4; i++) k.box('flat', 0, 0.232, -0.17 + i * 0.12, 0.62, 0.008, 0.05, '#2b2926'); k.box('plaster', 0, 0.24, 0.02, 0.6, 0.17, 0.62, c, { b: 0.055 }); k.box('flat', 0, 0.32, 0.331, 0.5, 0.005, 0.005, '#3a4045'); k.box('plaster', 0, 0.37, -0.26, 0.6, 0.5, 0.16, c, { b: 0.065, rx: -0.18 }); for (const e of [-0.14, 0.14]) k.geo('flat', new THREE.SphereGeometry(0.012, 8, 6), '#3a4045', { x: e, y: 0.66, z: -0.2 });
  k.solid(0, 0, 0.03, 0.62, 0.42, 0.6, { ray: false }); k.solid(0, 0, -0.28, 0.7, 0.86, 0.14, { ray: false }); for (const s of [-1, 1]) k.solid(s * 0.33, 0, 0, 0.06, 0.58, 0.66, { ray: false }); p.seat(0, 0.42, 0.04, 0); }); }
function coffeeTable(ctx, x, y, z, ry) { return ctx.meuble('Table basse', x, y, z, ry, (k, p) => {
  k.box('wood', 0, 0.36, 0, 0.86, 0.034, 0.56, '#b98f63', { b: 0.012 }); k.box('wood', 0, 0.13, 0, 0.74, 0.02, 0.44, '#a97c52', { b: 0.006 }); for (const a of [-1, 1]) for (const b of [-1, 1]) { k.cyl('gloss', a * 0.37, 0.008, b * 0.22, 0.011, 0.014, 0.354, 10, '#17181a'); k.cyl('flat', a * 0.37, 0, b * 0.22, 0.015, 0.015, 0.01, 10, '#111'); } for (const b of [-1, 1]) k.box('gloss', 0, 0.335, b * 0.22, 0.74, 0.02, 0.016, '#17181a'); k.solid(0, 0, 0, 0.86, 0.394, 0.56, { ray: false });
  [['Magazine auto', '#c84a2e'], ['Magazine voyage', '#f4f1ea'], ['Magazine déco', '#2b2d30']].forEach(([n, c], i) => p.child(n, e => { const y = 0.394 + i * 0.0065; e.at(-0.15 + i * 0.02, y, 0, 0.3 + i * 0.25, () => { e.box('flat', 0, 0.0008, 0, 0.205, 0.0045, 0.275, '#f7f4ec'); e.box('gloss', 0, 0.0048, 0, 0.21, 0.0012, 0.28, c); e.box('gloss', 0, 0, 0, 0.21, 0.001, 0.28, c); e.box('flat', -0.02, 0.006, -0.09, 0.13, 0.0004, 0.03, i === 1 ? '#c84a2e' : '#fff'); }); })); }); }
function desk(ctx, x, y, z, ry, w = 1.7, c = '#8a5a36', o = {}) { return ctx.meuble('Bureau', x, y, z, ry, (k, p) => {
  const s = o.side ?? 1, u = s * (w / 2 - 0.25); k.box('wood', 0, 0.7, 0, w, 0.036, 0.78, c, { b: 0.01 }); k.box('wood', 0, 0.735, 0, w - 0.1, 0.004, 0.66, '#7a4c2c'); k.box('wood', -s * (w / 2 - 0.03), 0, 0, 0.04, 0.7, 0.7, c, { b: 0.006 }); k.box('wood', 0, 0.3, 0.33, w - 0.1, 0.4, 0.018, c); caisson(k, u, 0.05, 0, 0.44, 0.65, 0.68, c, {}); k.box('wood', u, 0, 0, 0.4, 0.05, 0.62, '#5a3a22'); k.solid(0, 0, 0, w, 0.739, 0.78, { ray: false });
  k.at(0, 0, 0, Math.PI, () => {}); for (const [e, h] of [[0.068, 0.29], [0.365, 0.15], [0.52, 0.15]]) tiroirArr(p, { x: u, y: e, zf: -0.345, w: 0.4, h, d: 0.6, c: '#93623c' }); o.fn?.(k, p, 0.739); }, o); }
function tiroirArr(p, { x, y, zf, w, h, d, c, m = 'wood' }) {
  const S = p.store({ x0: x - w / 2 + 0.035, x1: x + w / 2 - 0.035, y0: y + 0.022, y1: y + h - 0.006, z0: zf + 0.035, z1: zf + d - 0.03 });
  const q = p.part({ l: 'le tiroir', slide: [0, 0, -d * 0.74], store: S, sp: 2.8 }, k => { k.box(m, x, y, zf + 0.009, w, h, 0.018, c, { b: 0.005 }); k.at(x, 0, zf, Math.PI, () => poignee(k, 0, y + h * 0.62, 0, 0.14)); const iw = w - 0.05, ih = h * 0.68, u = '#c9a878'; k.box('wood', x, y + 0.012, zf + d / 2 + 0.01, iw, 0.008, d - 0.03, u); for (const s of [-1, 1]) k.box('wood', x + s * (iw / 2 - 0.006), y + 0.012, zf + d / 2 + 0.01, 0.012, ih, d - 0.03, u); k.box('wood', x, y + 0.012, zf + d - 0.018, iw - 0.024, ih, 0.012, u); });
  const b = q.b, a = p.P.acts[p.P.acts.length - 1]; const o = { x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1 + 0.03, z0: b.z0 - d * 0.74 - 0.05, z1: b.z0 - d * 0.74 + 0.05 }; Object.assign(o, { ly0: o.y0, ly1: o.y1 }); const c0 = a.lb[0]; const A = [c0], O = [o]; a.lb = [c0, o]; Object.defineProperty(a, 'boxes', { get: () => q.to ? O : A, configurable: true }); return q;
}
function computer(ctx, x, y, z, ry, o) { return ctx.objet('Ordinateur', x, y, z, ry, (k, p) => {
  k.box('gloss', 0, 0, -0.02, 0.28, 0.014, 0.19, '#1d1e20', { b: 0.005 }); k.box('gloss', 0, 0.01, -0.045, 0.05, 0.19, 0.03, '#1d1e20', { b: 0.006 }); k.box('gloss', 0, 0.105, 0, 0.64, 0.41, 0.03, '#151617', { b: 0.01 }); k.box('gloss', 0, 0.16, -0.025, 0.36, 0.26, 0.025, '#1d1e20', { b: 0.01 }); for (let i = 0; i < 5; i++) k.box('flat', 0, 0.24 + i * 0.022, -0.0385, 0.22, 0.008, 0.002, '#0d0e0f'); k.box('steel', 0, 0.113, 0.0155, 0.03, 0.004, 0.001, '#aaa'); k.box('flat', 0, 0, 0.27, 0.43, 0.014, 0.145, '#26282b', { b: 0.004 }); for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) k.box('flat', -0.187 + i * 0.034, 0.013, 0.222 + r * 0.031, 0.029, 0.006, 0.025, r === 3 && i > 2 && i < 8 ? '#3f4246' : '#4a4d52'); k.box('flat', 0.32, 0, 0.27, 0.058, 0.027, 0.1, '#26282b', { b: 0.012 }); k.box('flat', 0.32, 0.026, 0.24, 0.004, 0.003, 0.02, '#666');
  k.solid(0, 0, 0, 0.62, 0.5, 0.1, { ray: false }); p.panel({ x: 0, y: 0.31, z: 0.0162, ry: 0, w: 0.6, h: 0.375, ...o }); }, { use: { label: () => null, run() {} }, silent: 1 }); }

function barrel(ctx, x, y, z, c) { return ctx.objet('Fût', x, y, z, 0, k => { k.cyl('metal', 0, 0.012, 0, 0.285, 0.285, 0.862, 24, c); for (const h of [0.012, 0.3, 0.58, 0.868]) k.geo('metal', new THREE.TorusGeometry(0.29, 0.013, 6, 24), c, { y: h, rx: Q$1 }); k.cyl('metal', 0, 0.856, 0, 0.27, 0.27, 0.006, 22, c); k.cyl('steel', 0.17, 0.862, 0, 0.032, 0.03, 0.016, 12, '#8a8070'); k.cyl('steel', -0.19, 0.862, 0.03, 0.018, 0.017, 0.012, 10, '#8a8070'); k.panel('atlas', 0, 0.38, 0.2865, 0.2, 0.13, 0, plate('fut', 130, 84, '#f2ead8', [['HUILE', 30, 34, '#b5341f', 800], ['200 L', 62, 24, '#333', 600]])); k.solid(0, 0, 0, 0.56, 0.88, 0.56); }); }
function tyres(ctx, x, y, z, n) { for (let i = 0; i < n; i++) ctx.objet('Pneu', x + (i % 2) * 0.03, y + i * 0.2, z + (i % 3) * 0.02, i * 0.7, k => { k.geo('flat', new THREE.TorusGeometry(0.255, 0.098, 10, 24), '#23201d', { y: 0.1, rx: Q$1 }); for (let j = 0; j < 20; j++) { const a = j / 20 * Math.PI * 2; k.box('flat', Math.cos(a) * 0.35, 0.03, Math.sin(a) * 0.35, 0.02, 0.14, 0.048, '#191715', { ry: -a }); } for (const h of [0.032, 0.168]) k.geo('flat', new THREE.TorusGeometry(0.19, 0.014, 6, 24), '#2e2a26', { y: h, rx: Q$1 }); k.solid(0, 0, 0, 0.68, 0.2, 0.68); }, { free: i > 0 }); }
function bin(ctx, x, y, z, c = '#44685a') { return ctx.objet('Poubelle', x, y, z, 0, (k, p) => {
  const g = p.game; k.cyl('metal', 0, 0, 0, 0.19, 0.228, 0.78, 20, c, { open: 1 }); k.cyl('metal', 0, 0, 0, 0.19, 0.19, 0.012, 18, c); for (const h of [0.03, 0.4, 0.755]) k.geo('metal', new THREE.TorusGeometry(0.192 + h * 0.047, 0.009, 6, 22), c, { y: h, rx: Q$1 }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; k.box('metal', Math.cos(a) * 0.212, 0.07, Math.sin(a) * 0.212, 0.01, 0.67, 0.02, c, { ry: -a }); } k.cyl('metal', 0, 0.78, 0, 0.245, 0.235, 0.025, 20, '#35322e'); k.cyl('metal', 0, 0.8, 0, 0.235, 0.15, 0.1, 20, '#35322e', { open: 1 }); k.cyl('flat', 0, 0.82, 0, 0.16, 0.16, 0.004, 16, '#0f0e0d'); k.geo('metal', new THREE.TorusGeometry(0.15, 0.01, 6, 20), '#35322e', { y: 0.9, rx: Q$1 }); for (const s of [-1, 1]) k.geo('steel', new THREE.TorusGeometry(0.045, 0.008, 6, 12, Math.PI), '#999', { x: s * 0.225, y: 0.6, ry: Q$1, rx: 0 }); k.solid(0, 0, 0, 0.44, 0.9, 0.44, { ray: false });
  const J = p.act({ boxes: [{ x0: -0.24, x1: 0.24, y0: 0.55, y1: 0.98, z0: -0.24, z1: 0.24 }], range: 2.4, sure() { return this.hg < 0.1; }, label: () => { const h = g.cargo?.held; return h && !h.unpaid && !h.target && !h.busy && h.k?.[0] !== '@' && h.R < 0.22 ? `Jeter : ${h.n}` : null; }, use: () => { g.cargo.remove(g.cargo.held); g.audio.thud(0.4); g.cargo.sync(); } }); return J; }); }
function crate(ctx, x, y, z, ry, c, n = 10) { const nm = { '#c8432b': 'Cagette de tomates', '#d99a2b': 'Cagette d’oranges', '#6f8f3a': 'Cagette de pommes', '#b9402f': 'Cagette de pommes rouges' }[c] || 'Cagette de fruits'; return ctx.objet(nm, x, y, z, ry, k => { const w = '#b98d5c'; for (let i = 0; i < 4; i++) k.box('wood', 0, 0, -0.15 + i * 0.1, 0.58, 0.01, 0.085, w); for (const q of [-1, 1]) { for (const h of [0.02, 0.12]) { k.box('wood', 0, h, q * 0.2, 0.6, 0.075, 0.012, w, { b: 0.003 }); k.box('wood', q * 0.294, h, 0, 0.012, 0.075, 0.39, w, { b: 0.003 }); } for (const r of [-1, 1]) k.box('wood', q * 0.28, 0, r * 0.185, 0.024, 0.215, 0.024, '#a27a4e', { b: 0.004 }); } for (let i = 0; i < n * 1.8; i++) { const X = -0.24 + (i % 6) * 0.096, Z = -0.13 + (i / 6 | 0) * 0.12, Y = 0.15 + ((i * 7) % 3) * 0.016; k.geo('gloss', new THREE.SphereGeometry(0.047, 10, 8), c, { x: X, y: Y, z: Z }); if (i % 2) k.cyl('wood', X, Y + 0.042, Z, 0.0025, 0.0025, 0.014, 4, '#4a3826'); } k.solid(0, 0, 0, 0.6, 0.2, 0.4, { ray: false }); }); }

function extincteur(ctx, x, y, z, ry) { const st = { v: 1 }; return ctx.objet('Extincteur', x, y, z, ry, k => {
  k.cyl('gloss', 0, 0.012, 0, 0.068, 0.068, 0.36, 20, '#c0281c'); k.geo('gloss', new THREE.SphereGeometry(0.068, 18, 8, 0, Math.PI * 2, 0, Q$1), '#c0281c', { y: 0.372 }); k.cyl('flat', 0, 0, 0, 0.072, 0.072, 0.03, 18, '#1d1f22'); k.cyl('steel', 0, 0.43, 0, 0.018, 0.018, 0.04, 12, '#c9a24a'); k.box('steel', 0, 0.465, 0.02, 0.022, 0.012, 0.11, '#222', { b: 0.004 }); k.box('steel', 0, 0.495, 0.022, 0.022, 0.012, 0.115, '#222', { b: 0.004, rx: -0.16 }); k.cyl('steel', 0.024, 0.45, 0, 0.016, 0.016, 0.01, 12, '#ddd', { rz: Q$1, y: 0.455 }); k.geo('steel', new THREE.TorusGeometry(0.012, 0.002, 5, 12), '#e0b03a', { x: -0.018, y: 0.485, z: 0.01, ry: Q$1 }); k.geo('flat', new THREE.TorusGeometry(0.11, 0.009, 7, 16, Math.PI), '#17181a', { x: 0, y: 0.36, z: 0.0, rz: -Q$1, ry: -0.9 }); k.cyl('flat', 0.066, 0.14, 0.083, 0.022, 0.011, 0.12, 12, '#17181a'); k.panel('atlas', 0, 0.12, 0.0685, 0.08, 0.13, 0, plate('extl', 70, 110, '#f4f1ea', [['EAU', 26, 26, '#b5281b', 800], ['6 L', 56, 24, '#1d1f22', 700], ['A  B', 86, 22, '#2f62b8', 700]])); k.solid(0, 0, 0, 0.14, 0.5, 0.14, { ray: false }); }, { free: true, pad: 0.035, use: { held: () => st.v > 0.02 ? st.on ? 'Arrêter l’extincteur' : 'Utiliser l’extincteur' : 'Extincteur vide', label: null, run(P, o) { spray(ctx.game, o, st); } } }); }
let puff;
function spray(g, o, st) {
  if (st.on) { st.on = false; return; } if (st.v <= 0.02) { g.audio.beep(false); return g.toast('L’extincteur est vide.'); } const N = 46; if (!puff) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), G = x.createRadialGradient(32, 32, 2, 32, 32, 31); G.addColorStop(0, 'rgba(255,255,255,.75)'); G.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = G; x.fillRect(0, 0, 64, 64); const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); puff = new THREE.Points(b, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), size: 0.34, transparent: true, depthWrite: false, opacity: 0.55, color: '#f3f6f7' })); puff.frustumCulled = false; g.scene.add(puff); puff.L = Array.from({ length: N }, () => ({ t: 9, p: new THREE.Vector3(), v: new THREE.Vector3() })); }
  st.on = true; puff.visible = true; let e = 0, i = 0, s = 0; g.lab = null; alive(g, dt => { const live = st.on && st.v > 0.02 && g.cargo.held === o; if (!live) st.on = false; if (live) { st.v -= dt / 14; if ((s -= dt) < 0) { s = 0.45; g.audio.spray(0.5); } g.cam.getWorldDirection(W$3); X.set(1, 0, 0).applyQuaternion(g.cam.quaternion); for (e += dt * 30; e > 1; e--) { const q = puff.L[i++ % N]; q.t = 0; q.p.copy(g.cam.position).addScaledVector(W$3, 0.5).addScaledVector(X, -0.16); q.p.y -= 0.2; q.v.copy(W$3).multiplyScalar(4.6 + Math.random()); q.v.x += Math.random() - 0.5; q.v.y += Math.random() * 0.8 - 0.1; q.v.z += Math.random() - 0.5; } } let any = 0; const A = puff.geometry.attributes.position; puff.L.forEach((q, j) => { q.t += dt; if (q.t < 1.5) { any = 1; q.v.multiplyScalar(1 - dt * 2.4); q.v.y -= dt * 0.5; q.p.addScaledVector(q.v, dt); A.setXYZ(j, q.p.x, q.p.y, q.p.z); } else A.setXYZ(j, 0, -99, 0); }); A.needsUpdate = true; if (!any && !st.on) { puff.visible = false; return false; } });
}

const Q = Math.PI / 2, BL = '#f1ead9', BET = '#cfc4b0', cote = (k, P, h = 0.14, w = 0.16, c = BET, m = 'concrete') => { for (let i = 0; i + 1 < P.length; i++) { const [a, b] = [P[i], P[i + 1]]; if (!a || !b) continue; const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), n = Math.max(1, Math.round(L / 3)); k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, -Math.atan2(dz, dx), () => { for (let j = 0; j < n; j++) k.box(m, -L / 2 + (j + 0.5) * L / n, 0, 0, L / n - 0.012, h, w, c, { b: 0.025 }); k.solid(0, 0, 0, L, h, w, { kind: 'dur' }); }); } };
const sol = (k, m, x0, z0, x1, z1, y, c, o = {}) => { for (let x = x0; x < x1 - 0.01; x += 20) { const e = Math.min(x1, x + 20); k.quad(m, [[x, y, z1], [e, y, z1], [e, y, z0], [x, y, z0]], c, { abs: 1, ...o }); } if (o.dur !== 0) k.solid((x0 + x1) / 2, -0.4, (z0 + z1) / 2, x1 - x0, 0.4 + y, z1 - z0, { kind: o.kind || 'dur' }); };
const trait = (k, x0, z0, x1, z1, y, c = BL) => k.quad('paint', [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], c, { a: [1.8, 1.8, 1.8, 1.8] });
const arbre = (ctx, t, x, z, s = 1) => { const Z = ctx.zone; ctx.game.voirie.arbres.push({ t, x: Z.x + x * Z.cos + z * Z.sin, z: Z.z - x * Z.sin + z * Z.cos, s }); }, lampe = (ctx, x, z, ry, petit) => { const Z = ctx.zone, V = ctx.game.voirie; (petit ? V.petites : V.lampes).push({ x: Z.x + x * Z.cos + z * Z.sin, y: 0, z: Z.z - x * Z.sin + z * Z.cos, ry: Z.rot + ry, s: petit ? 1 : 1 }); };

function herbe() {
  if (TILE.herbe) return; TILE.herbe = 3.2; const c = document.createElement('canvas'), n = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), r = rnd(71); g.fillStyle = '#77803f'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { const x = r() * 512, y = r() * 512, R = 20 + r() * 70, G = g.createRadialGradient(x, y, 0, x, y, R), a = r() < 0.4 ? '150,132,72' : r() < 0.5 ? '96,112,48' : '126,138,66'; G.addColorStop(0, `rgba(${a},.34)`); G.addColorStop(1, `rgba(${a},0)`); for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { g.setTransform(1, 0, 0, 1, dx, dy); g.fillStyle = G; g.fillRect(x - R, y - R, R * 2, R * 2); } } g.setTransform(1, 0, 0, 1, 0, 0); g.lineCap = 'round';
  for (let i = 0; i < 15000; i++) { const x = r() * 512, y = r() * 512, a = r() * 7, l = 3 + r() * 7, k = 0.62 + r() * 0.66, d = r() < 0.18; g.strokeStyle = d ? `rgb(${186 * k | 0},${164 * k | 0},${98 * k | 0})` : `rgb(${118 * k | 0},${134 * k | 0},${60 * k | 0})`; g.lineWidth = 0.8 + r() * 0.9; g.beginPath(); g.moveTo(x, y); g.lineTo((x + Math.cos(a) * l), (y + Math.sin(a) * l)); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const s = M('sand'); addMat('herbe', weathered(new THREE.MeshStandardMaterial({ map: t, normalMap: s.normalMap, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 1, metalness: 0, vertexColors: true }), 0, 'ground'), 1, s.envMap);
}

function terrain(ctx, X, Z0) {
  const k = ctx.kit, W = 17, D = 29, Y = 0.07, w = 768, h = Math.round(768 * D / W), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), s = w / W, r = rnd(12); g.fillStyle = '#3d7a78'; g.fillRect(0, 0, w, h); g.translate(w / 2, h / 2); g.scale(s, s); const A = 7, B = 13; g.fillStyle = '#b3573a'; g.fillRect(-A, -B, 2 * A, 2 * B); g.strokeStyle = '#f3ede0'; g.lineWidth = 0.07; g.fillStyle = '#3d7a78'; for (const e of [-1, 1]) g.fillRect(-2.45, e > 0 ? B - 5.8 : -B, 4.9, 5.8); g.beginPath(); g.arc(0, 0, 1.8, 0, 7); g.fill(); g.strokeRect(-A, -B, 2 * A, 2 * B); g.beginPath(); g.moveTo(-A, 0); g.lineTo(A, 0); g.stroke(); g.beginPath(); g.arc(0, 0, 1.8, 0, 7); g.stroke();
  for (const e of [-1, 1]) { g.save(); g.scale(1, e); g.strokeRect(-2.45, B - 5.8, 4.9, 5.8); g.beginPath(); g.arc(0, B - 5.8, 1.8, Math.PI, 0); g.stroke(); g.setLineDash([0.3, 0.3]); g.beginPath(); g.arc(0, B - 5.8, 1.8, 0, Math.PI); g.stroke(); g.setLineDash([]); const a = Math.acos(6.2 / 6.6); g.beginPath(); g.moveTo(-6.2, B); g.lineTo(-6.2, B - 1.575 - 6.6 * Math.sin(a)); g.arc(0, B - 1.575, 6.6, Math.PI + a, -a); g.lineTo(6.2, B); g.stroke(); g.beginPath(); g.arc(0, B - 1.575, 1.25, Math.PI, 0); g.stroke(); for (const x of [-1, 1]) for (const d of [1.75, 2.6, 3.0, 3.9]) { g.beginPath(); g.moveTo(x * 2.45, B - d); g.lineTo(x * 2.62, B - d); g.stroke(); } g.restore(); }
  g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 9000; i++) { const v = r(); g.fillStyle = v < 0.5 ? `rgba(30,24,18,${r() * 0.1})` : `rgba(236,206,160,${r() * 0.13})`; g.fillRect(r() * w, r() * h, 1 + r() * 2.4, 1 + r() * 2.4); } for (let i = 0; i < 46; i++) { const x = r() * w, y = r() < 0.5 ? r() * 90 : h - r() * 90, R = 30 + r() * 90, G = g.createRadialGradient(x, y, 0, x, y, R); G.addColorStop(0, 'rgba(206,164,108,.26)'); G.addColorStop(1, 'rgba(206,164,108,0)'); g.fillStyle = G; g.fillRect(x - R, y - R, R * 2, R * 2); }
  const pt = document.createElement('canvas'); pt.height = 512; pt.width = Math.round(512 * W / D); pt.getContext('2d').drawImage(c, 0, 0, pt.width, 512); c.width = c.height = 0; const t = new THREE.CanvasTexture(pt); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(W, D).rotateX(-Q), lit({ map: t, roughness: 0.82, metalness: 0, normalMap: M('asphalt').normalMap, normalScale: new THREE.Vector2(0.12, 0.12) })); m.position.set(X, Y, Z0); m.receiveShadow = true; m.name = 'terrain_basket'; ctx.dyn.add(m); k.solid(X, -0.3, Z0, W, 0.3 + Y, D); cote(k, [[X - W / 2, Z0 - D / 2], [X + W / 2, Z0 - D / 2], [X + W / 2, Z0 + D / 2], [X - W / 2, Z0 + D / 2], [X - W / 2, Z0 - D / 2]], 0.085, 0.14);
  const pl = slot('panier', 230, 134, (q, a, b) => { q.fillStyle = '#f5f3ea'; q.fillRect(0, 0, a, b); q.strokeStyle = '#23272a'; q.lineWidth = 7; q.strokeRect(4, 4, a - 8, b - 8); q.strokeStyle = '#c3301f'; q.lineWidth = 7; q.strokeRect(a / 2 - 38, b - 78, 76, 58); });
  for (const e of [-1, 1]) k.at(X, Y, Z0 + e * 13, e > 0 ? Math.PI : 0, () => {
    k.cyl('metal', 0, 0, -0.95, 0.11, 0.095, 2.75, 14, '#2f4a63'); k.cyl('concrete', 0, 0, -0.95, 0.24, 0.2, 0.08, 14, '#bfb4a0'); k.cyl('gloss', 0, 0.09, -0.95, 0.165, 0.16, 1.7, 16, '#2f5f8f'); for (const y of [0.09, 1.76]) k.cyl('gloss', 0, y, -0.95, 0.172, 0.172, 0.04, 16, '#e9e4d6'); k.solid(0, 0, -0.95, 0.32, 3, 0.32, { ray: false });
    const bras = (y0, z0, y1, z1, a) => { const dy = y1 - y0, dz = z1 - z0, l = Math.hypot(dy, dz); k.box('metal', 0, (y0 + y1) / 2 - a / 2, (z0 + z1) / 2, a, a, l, '#2f4a63', { rx: -Math.atan2(dy, dz), b: 0.012 }); }; bras(2.62, -0.98, 3.45, 1.12, 0.12); bras(2.15, -0.95, 3.05, 1.12, 0.08); for (const x of [-0.5, 0.5]) k.box('metal', x / 2, 3.24, 1.1, 0.5, 0.05, 0.05, '#2f4a63'); k.box('flat', 0, 2.9, 1.185, 1.8, 1.05, 0.04, '#e9e6da', { b: 0.008 }); k.panel('atlas', 0, 2.9, 1.2075, 1.8, 1.05, 0, pl); k.solid(0, 2.9, 1.185, 1.8, 1.05, 0.05, { ray: false });
    k.geo('gloss', new THREE.TorusGeometry(0.228, 0.011, 8, 28), '#e0531c', { y: 3.05, z: 1.585, rx: Q }); k.box('gloss', 0, 3.0, 1.23, 0.16, 0.12, 0.05, '#e0531c', { b: 0.008 }); for (const x of [-0.06, 0.06]) k.box('gloss', x, 3.04, 1.3, 0.016, 0.016, 0.14, '#e0531c'); const N = 12, R = [0.222, 0.178, 0.142, 0.128], P = (i, j) => { const a = (i + j / 2) / N * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * R[j], 3.04 - j * 0.135, 1.585 + Math.sin(a) * R[j]); }, up = new THREE.Vector3(0, 1, 0); for (let j = 0; j < 3; j++) for (let i = 0; i < N; i++) for (const n of [0, -1]) { const a = P(i, j), b = P(i + n, j + 1), d = b.clone().sub(a), l = d.length(), G = new THREE.CylinderGeometry(0.0045, 0.0045, l, 3, 1, true); G.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(up, d.normalize()), new THREE.Vector3(1, 1, 1))); k.geo('flat', G, '#f4f1e8'); }
  });
  ctx.objet('Ballon de basket', X - 3.2, Y, Z0 + 4.5, 0.6, q => { const R = 0.121; q.geo('flat', new THREE.SphereGeometry(R, 24, 16), '#c9652b', { y: R }); for (const [a, b] of [[0, 0], [Q, 0], [0, Q]]) q.geo('flat', new THREE.TorusGeometry(R * 0.995, 0.0026, 5, 36), '#1c1410', { y: R, rx: a, ry: b }); for (const s of [-1, 1]) q.geo('flat', new THREE.TorusGeometry(R * 0.78, 0.0026, 5, 30), '#1c1410', { y: R, x: s * R * 0.63, ry: Q }); }, { mu: 0.35 });
}

function parc(ctx) {
  const k = ctx.kit, g = ctx.game, RS = g.reseau, Z = ctx.zone, r = rnd(33), yH = 0.045, E = plan.echelle, C0 = m(plan.parc.centre), [ox, oz] = plan.parc.ovale.map(v => v * E), lo = (x, z) => { const a = x - Z.x, b = z - Z.z; return [a * Z.cos - b * Z.sin, a * Z.sin + b * Z.cos]; }, ov = (a, e) => lo(C0[0] + (ox + e) * Math.cos(a), C0[1] + (oz + e) * Math.sin(a)), vert = (x, z, d = 0.6) => [[0, 0], [d, 0], [-d, 0], [0, d], [0, -d]].every(([a, b]) => RS.cl(x + a, z + b) === 3), W = (x, z) => [Z.x + x * Z.cos + z * Z.sin, Z.z - x * Z.sin + z * Z.cos], hors = (x, z) => { const [a, b] = lo(x, z); return Math.abs(a) > 10 || Math.abs(b) > 16; }, c = lo(...C0);
  terrain(ctx, 0, 0);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + 0.17, p = ov(a, 2.5); if (vert(...W(...p), 0.9)) furn.bench(ctx, p[0], yH, p[1], Math.atan2(c[0] - p[0], c[1] - p[1]), 1.8, '#9a6b42'); } for (const s of [-1, 1]) for (const z of [-6, 6]) furn.bench(ctx, s * 9.7, yH, z, s > 0 ? -Q : Q, 1.8, '#9a6b42');
  for (const a of [0.42, 2.3, 4.1, 5.5]) { const p = ov(a, 2.1); if (vert(...W(...p), 0.5)) bin(ctx, p[0], yH, p[1], '#3f6a4d'); }
  for (let i = 0; i < 12; i++) { const p = ov(i / 12 * Math.PI * 2 + 0.36, -1.9); if (vert(...W(...p), 0.3)) lampe(ctx, p[0], p[1], 0, 1); }
  const A = g.voirie.arbres, T = g.voirie.touffes, P = [], x0 = C0[0] - 70, z0 = C0[1] - 62, vu = (t, d, s, n, e) => { for (let i = 0, j = 0; i < 900 && j < n; i++) { const x = x0 + r() * 140, z = z0 + r() * 124; if (!vert(x, z, e) || !hors(x, z) || P.some(q => Math.hypot(q[0] - x, q[1] - z) < Math.max(d, q[2] * 0.6))) continue; P.push([x, z, d]); A.push({ t: t[j % t.length], x, z, s: s * (0.88 + r() * 0.28) }); j++; } };
  vu(['olivier', 'chene', 'palmier'], 8.5, 1, 26, 1.1); vu(['buisson'], 2.6, 0.85, 34, 0.7);
  for (let i = 0; i < 5200 && T.length < 780; i++) { const x = x0 + r() * 140, z = z0 + r() * 124; if (vert(x, z, 0.25) && hors(x, z)) T.push({ x, z, s: 0.55 + r() * 0.75, a: r() * 7 }); }
  let en = m([852, 1262]); for (let i = 0; i < 60 && !vert(...en, 1.5); i++) en[1] += 0.3; const e = lo(...en); k.at(e[0], 0, e[1], Math.PI - Z.rot, () => { for (const s of [-1, 1]) { k.box('wood', s * 1.05, 0, 0, 0.13, 1.75, 0.13, '#8a6440', { b: 0.012 }); k.solid(s * 1.05, 0, 0, 0.13, 1.75, 0.13, { ray: false }); } k.box('wood', 0, 1.0, 0, 2.3, 0.66, 0.07, '#7b5838', { b: 0.012 }); k.panel('atlas', 0, 1.05, 0.0375, 2.14, 0.56, 0, slot('parc', 330, 86, (g, w, h) => { g.fillStyle = '#3f6a4d'; g.fillRect(0, 0, w, h); text(g, 'Parc municipal', w / 2, 32, 44, '#f3eedd', 700, w - 20); text(g, 'Terrain de basket', w / 2, 67, 25, '#d9e3c4', 600, w - 20); })); });
}

function feuillage() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), r = rnd(9), sect = (x, y, bg, f) => { g.save(); g.translate(x, y); g.beginPath(); g.rect(0, 0, 256, 256); g.clip(); g.fillStyle = bg; g.fillRect(0, 0, 256, 256); f(); g.restore(); }, feu = (x, y, a, l, w, col) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.beginPath(); g.ellipse(l / 2, 0, l / 2, w / 2, 0, 0, 7); g.fill(); g.restore(); }, ton = (R, G, B, v) => { const k = 0.66 + r() * v; return `rgb(${R * k | 0},${G * k | 0},${B * k | 0})`; };
  const touffe = (n, l, w, A, B) => { g.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = r() * 7, d = 40 + r() * 66; g.strokeStyle = '#6d5a40'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); g.stroke(); } for (let i = 0; i < n; i++) { const a = r() * 7, d = Math.sqrt(r()) * 100; feu(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, a + (r() - 0.5) * 2.4, l * (0.7 + r() * 0.6), w, r() < 0.25 ? ton(...B, 0.6) : ton(...A, 0.62)); } };
  sect(0, 0, 'rgba(122,134,92,.012)', () => touffe(330, 25, 7, [138, 150, 104], [176, 182, 142])); sect(256, 0, 'rgba(104,112,56,.012)', () => touffe(260, 24, 13, [112, 122, 56], [150, 138, 72]));
  sect(0, 256, 'rgba(120,128,62,.012)', () => { g.strokeStyle = '#8d8a4c'; g.lineWidth = 6; g.beginPath(); g.moveTo(128, 256); g.lineTo(128, 6); g.stroke(); for (let y = 248; y > 8; y -= 4.6) for (const s of [-1, 1]) { const t = 1 - y / 256, l = 118 * Math.sin(Math.PI * Math.min(0.96, 0.16 + t * 0.82)) ** 0.6; feu(128, y, s > 0 ? -0.62 - t * 0.35 : Math.PI + 0.62 + t * 0.35, l, 5.4, ton(122, 134, 62, 0.6)); } });
  sect(256, 256, 'rgba(140,142,72,.012)', () => { g.lineCap = 'round'; for (let i = 0; i < 74; i++) { const x = 40 + r() * 176, b = (r() - 0.5) * 90, h = 90 + r() * 150; g.strokeStyle = r() < 0.3 ? ton(196, 172, 104, 0.5) : ton(134, 146, 66, 0.6); g.lineWidth = 2.6 + r() * 2.4; g.beginPath(); g.moveTo(x, 256); g.quadraticCurveTo(x + b * 0.2, 256 - h * 0.6, x + b, 256 - h); g.stroke(); } });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = lit({ map: t, alphaTest: 0.38, side: THREE.DoubleSide, roughness: 0.92, vertexColors: true }); m.name = 'feuillage'; m.onBeforeCompile = e => { e.fragmentShader = e.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; m.customProgramCacheKey = () => 'feuillage'; return m;
}
const geo = (P, N, U, C, I) => { const g = new THREE.BufferGeometry(); for (const [n, a, s] of [['position', P, 3], ['normal', N, 3], ['uv', U, 2], ['color', C, 3]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); g.setIndex(I); return g; };
function couronne(r, n, [cx, cy, cz], [a, b, c], s, u, v, col, vide = 0.45) {
  const P = [], N = [], U = [], C = [], I = [], E = new THREE.Euler(), V = new THREE.Vector3(), n3 = new THREE.Vector3(), K = new THREE.Color();
  for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, q = Math.sqrt(1 - y * y), w = i * 2.399963 + r() * 0.6, R = vide + (1 - vide) * Math.cbrt(r()), px = Math.cos(w) * q * R * a, py = (y * 0.9 + 0.06) * R * b, pz = Math.sin(w) * q * R * c, S = s * (0.8 + r() * 0.45); K.set(col).multiplyScalar(0.8 + 0.34 * (py / b * 0.5 + 0.5) + r() * 0.08);
    for (let j = 0; j < 2; j++) { E.set((r() - 0.5) * 1.3, r() * Math.PI + j * 1.57, (r() - 0.5) * 1.3); const o = P.length / 3; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { V.set(x * S / 2, z * S / 2, 0).applyEuler(E); P.push(cx + px + V.x, cy + py + V.y, cz + pz + V.z); n3.set((px + V.x * 0.5) / a, (py + V.y * 0.5) / b + 0.45, (pz + V.z * 0.5) / c).normalize(); N.push(n3.x, n3.y, n3.z); U.push(u + (x + 1) / 4 * 0.98 + 0.005, v + (z + 1) / 4 * 0.98 + 0.005); C.push(K.r, K.g, K.b); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); } }
  return [P, N, U, C, I];
}
const joint = (...L) => { const A = [[], [], [], [], []]; for (const l of L) { const o = A[0].length / 3; for (let i = 0; i < 4; i++) for (const e of l[i]) A[i].push(e); for (const i of l[4]) A[4].push(i + o); } return geo(...A); };
function tronc(L, c) { const k = new Kit(); for (const [P, r0, r1, n = 7] of L) { const C = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p))), G = new THREE.TubeGeometry(C, n, 1, 9, false), p = G.attributes.position; for (let i = 0; i <= n; i++) { const t = i / n, R = (r0 + (r1 - r0) * t) * (P.anneau ? 1 + (i % 2 ? 0.06 : -0.03) : 1), q = C.getPointAt(t); for (let j = 0; j <= 9; j++) { const o = i * 10 + j; p.setXYZ(o, q.x + (p.getX(o) - q.x) * R, q.y + (p.getY(o) - q.y) * R, q.z + (p.getZ(o) - q.z) * R); } } G.computeVertexNormals(); k.geo('wood', G, c); } return k.meshes()[0]; }
function palme(r) {
  const A = [[], [], [], [], []], K = new THREE.Color(), n = 6, cy = 5.35; for (let i = 0; i < 24; i++) { const sec = i > 17, w = i * 2.4 + r() * 0.3, up = sec ? -0.9 - r() * 0.35 : 1.15 - (i / 18) * 1.35 + r() * 0.12, L = sec ? 1.3 : 2.3 + r() * 0.4, B = 0.62, cw = Math.cos(w), sw = Math.sin(w), o = A[0].length / 3; let x = 0.1, y = cy, a = up; K.set(sec ? '#a98a55' : '#ffffff').multiplyScalar(0.86 + r() * 0.24);
    for (let j = 0; j <= n; j++) { const t = j / n; for (const s of [-1, 0, 1]) { const e = s * B * 0.5, dy = -Math.abs(s) * 0.13 * (1 - t * 0.4); A[0].push(cw * x - sw * e, y + dy, sw * x + cw * e); const nx = -Math.sin(a) * 0.5 + 0.25; A[1].push(cw * nx - sw * s * 0.35, 0.85, sw * nx + cw * s * 0.35); A[2].push((s + 1) / 4 * 0.98 + 0.005, t * 0.49 + 0.004); A[3].push(K.r, K.g, K.b); } x += Math.cos(a) * L / n; y += Math.sin(a) * L / n; a -= (sec ? 0.12 : 0.3) + t * 0.06; }
    for (let j = 0; j < n; j++) for (const s of [0, 1]) { const q = o + j * 3 + s; A[4].push(q, q + 1, q + 3, q + 1, q + 4, q + 3); } } return geo(...A);
}
function vegetation(game, scene) {
  const { arbres, touffes, petites } = game.voirie, r = rnd(21), m = feuillage(), B = new THREE.Object3D(), wood = M('wood'), T = [[0, -0.1, 0], [0.09, 1.6, 0.03], [0.03, 3.4, 0.06], [0, 5.35, 0]]; T.anneau = 1;
  const E = {
    palmier: { t: tronc([[T, 0.2, 0.13, 26], [[[0, 5.1, 0], [0, 5.3, 0], [0, 5.55, 0]], 0.2, 0.1, 3]], '#a39a88'), f: palme(r), c: 0.36, h: 5 },
    olivier: { t: tronc([[[[0, -0.1, 0], [0.1, 0.55, 0.05], [0.04, 1.15, 0.02], [0.12, 1.6, 0.05]], 0.24, 0.13], [[[0.08, 1.1, 0], [0.5, 1.75, 0.2], [0.85, 2.4, 0.3]], 0.11, 0.04], [[[0.06, 1.2, 0], [-0.45, 1.85, -0.1], [-0.8, 2.5, -0.35]], 0.1, 0.04], [[[0.1, 1.5, 0], [0.05, 2.1, 0.5], [0, 2.7, 0.7]], 0.09, 0.035], [[[0.1, 1.5, 0], [0.15, 2.2, -0.45], [0.2, 2.8, -0.7]], 0.09, 0.035]], '#968c7e'), f: joint(couronne(r, 48, [0.05, 2.85, 0], [1.85, 1.12, 1.75], 0.92, 0, 0.5, '#ffffff'), couronne(r, 12, [-0.7, 2.35, -0.4], [0.75, 0.45, 0.75], 0.72, 0, 0.5, '#e9ecd8')), c: 0.42, h: 2 },
    chene: { t: tronc([[[[0, -0.1, 0], [-0.05, 0.9, 0], [0.05, 1.9, 0.04], [0, 2.7, 0]], 0.27, 0.15], [[[0, 1.8, 0], [0.7, 2.6, 0.25], [1.25, 3.3, 0.4]], 0.13, 0.045], [[[0, 2, 0], [-0.7, 2.8, 0.2], [-1.2, 3.5, 0.3]], 0.12, 0.045], [[[0, 2.4, 0], [0.1, 3.2, -0.6], [0.15, 3.9, -1]], 0.11, 0.04]], '#8a7f6e'), f: joint(couronne(r, 66, [0, 3.95, 0], [2.3, 1.55, 2.25], 1.05, 0.5, 0.5, '#ffffff'), couronne(r, 14, [0.9, 3.2, 0.7], [1, 0.6, 1], 0.85, 0.5, 0.5, '#eef0d2')), c: 0.46, h: 2.6 },
    buisson: { f: joint(couronne(r, 16, [0, 0.42, 0], [0.6, 0.46, 0.6], 0.6, 0.5, 0.5, '#dfe6bf', 0.3)) }
  };
  const inst = (g, mt, L, n, cast, s = e => e.s) => { const I = new THREE.InstancedMesh(g, mt, L.length); L.forEach((e, i) => { B.position.set(e.x, e.y0 ?? 0, e.z); B.rotation.set(0, e.a ?? (e.a = r() * 7), 0); const v = s(e); B.scale.set(v, v * (e.v ??= 0.93 + r() * 0.16), v); B.updateMatrix(); I.setMatrixAt(i, B.matrix); }); I.castShadow = cast; I.receiveShadow = true; I.name = n; I.computeBoundingSphere(); scene.add(I); game.reseau.pres(I, n === 'touffes' ? 55 : n === 'lanternes' ? 170 : n[0] === 'b' ? 150 : 310); return I; };
  for (const [n, e] of Object.entries(E)) { const L = arbres.filter(a => a.t === n); if (!L.length) continue; for (const a of L) { a.y0 = a.y ?? game.height(a.x, a.z); } if (e.t) inst(e.t.geometry, wood, L, n + '_tronc', true); inst(e.f, m, L, n + '_feuilles', true); if (e.c) for (const a of L) game.world0.col.push({ x0: a.x - e.c * a.s / 2, x1: a.x + e.c * a.s / 2, z0: a.z - e.c * a.s / 2, z1: a.z + e.c * a.s / 2, y0: 0, y1: a.y0 + e.h * a.s, on: true, ray: false }); }
  if (touffes.length) { const A = [[], [], [], [], []]; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3, c = Math.cos(a) * 0.19, s = Math.sin(a) * 0.19, o = A[0].length / 3; A[0].push(-c, 0, -s, c, 0, s, c, 0.24, s, -c, 0.24, -s); A[2].push(0.505, 0.005, 0.995, 0.005, 0.995, 0.495, 0.505, 0.495); for (let j = 0; j < 4; j++) { A[1].push(0, 1, 0); A[3].push(1, 1, 1); } A[4].push(o, o + 1, o + 2, o, o + 2, o + 3); } for (const e of touffes) e.y0 = 0.04; inst(geo(...A), m, touffes, 'touffes', false); }
  if (petites.length) { const k = new Kit(); k.cyl('metal', 0, 0, 0, 0.055, 0.04, 3.1, 10, '#2e3a36'); k.cyl('metal', 0, 0, 0, 0.12, 0.1, 0.34, 12, '#2a3431'); for (const y of [0.34, 2.5]) k.cyl('metal', 0, y, 0, 0.07, 0.07, 0.05, 12, '#2a3431'); k.cyl('metal', 0, 3.1, 0, 0.1, 0.13, 0.06, 12, '#2a3431'); k.cyl('metal', 0, 3.5, 0, 0.24, 0.05, 0.14, 14, '#2a3431'); k.cyl('gloss', 0, 3.15, 0, 0.115, 0.165, 0.36, 14, '#f6f0dc'); for (const L of k.meshes()) { for (const e of petites) e.a = 0, e.v = 1; inst(L.geometry, L.material, petites, 'lanternes', L.name === 'metal'); } for (const e of petites) game.world0.col.push({ x0: e.x - 0.09, x1: e.x + 0.09, z0: e.z - 0.09, z1: e.z + 0.09, y0: 0, y1: 3.4, on: true, ray: false }); }
}

const ss = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

function sunDir(cfg) { const a = cfg.sun.azimuth * Math.PI / 180, e = cfg.sun.elevation * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), -Math.sin(a) * Math.cos(e)); }

function makeSky(cfg, sun) {
  const W = 1024, d = new Uint8Array(W * 4), r = rnd(cfg.seed + 3), pk = Array.from({ length: 15 }, () => [r(), 0.012 + r() * 0.05, 0.02 + r() * 0.075, r()]), pn = Array.from({ length: 13 }, () => [r(), 0.02 + r() * 0.05, 0.02 + r() * 0.05]);
  for (let i = 0; i < W; i++) {
    const u = i / W; let a = 0.012 + 0.006 * Math.sin(u * 50) + 0.003 * Math.sin(u * 188), b = 0.016 + 0.008 * Math.sin(u * 25 + 2) + 0.003 * Math.sin(u * 125);
    for (const [c, w, h] of pk) { let q = Math.abs(u - c); q = Math.min(q, 1 - q); a = Math.max(a, h * (1 - ss(w * 0.72, w, q)) * (0.94 + 0.06 * Math.sin(u * 700)) + 0.012 * (1 - ss(w, w * 1.8, q))); }
    for (const [c, w, h] of pn) { let q = Math.abs(u - c); q = Math.min(q, 1 - q); b = Math.max(b, h * (1 - ss(w * 0.2, w, q)) + 0.002 * Math.sin(u * 500)); }
    d[i * 4] = Math.min(255, a * 1600); d[i * 4 + 1] = Math.min(255, b * 1600); d[i * 4 + 3] = 255;
  }
  const ridge = new THREE.DataTexture(d, W, 1); ridge.wrapS = THREE.RepeatWrapping; ridge.magFilter = ridge.minFilter = THREE.LinearFilter; ridge.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { sun: { value: sun }, haze: { value: new THREE.Vector3(...cfg.fog.color) }, ridge: { value: ridge }, mac: { value: macroTex() }, disk: { value: 1 }, time: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4( mat3( modelViewMatrix ) ) * vec4( position, 1.0 ); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 vD; uniform vec3 sun, haze; uniform sampler2D ridge, mac; uniform float disk, time;
      void main(){
        vec3 d = normalize( vD ); float y = d.y, t = max( y, 0.0 ), mu = max( dot( d, sun ), 0.0 );
        vec3 c = mix( haze, vec3( 0.34, 0.56, 0.80 ), 1.0 - exp( -t * 6.5 ) );
        c = mix( c, vec3( 0.06, 0.20, 0.52 ), 1.0 - exp( -t * 1.7 ) );
        vec2 p = d.xz / ( t + 0.16 );
        float n = texture2D( mac, p * vec2( 0.035, 0.11 ) + time * 0.0007 ).r * 0.65 + texture2D( mac, p * vec2( 0.09, 0.3 ) + time * 0.001 ).g * 0.35;
        c = mix( c, vec3( 1.0, 0.93, 0.82 ), smoothstep( 0.5, 0.82, n ) * smoothstep( 0.03, 0.3, y ) * 0.5 );
        c += vec3( 1.0, 0.70, 0.36 ) * ( pow( mu, 5.0 ) * 0.14 + pow( mu, 60.0 ) * 0.45 );
        vec2 r = texture2D( ridge, vec2( atan( d.z, d.x ) / 6.2831853 + 0.5, 0.5 ) ).rg * 0.159;
        float hz = exp( -t * 26.0 );
        c = mix( c, mix( vec3( 0.47, 0.42, 0.42 ), haze, 0.52 + hz * 0.4 ), smoothstep( 0.0014, 0.0, y - r.g ) );
        c = mix( c, mix( vec3( 0.42, 0.30, 0.235 ), haze, 0.34 + hz * 0.58 ), smoothstep( 0.0012, 0.0, y - r.r ) );
        c = mix( c, haze, smoothstep( 0.006, 0.0, y ) );
        c += disk * vec3( 1.0, 0.85, 0.6 ) * smoothstep( 0.99965, 0.99985, mu ) * 14.0;
        if ( disk < 0.5 ) c = mix( c, vec3( 0.52, 0.36, 0.21 ), smoothstep( 0.02, -0.12, y ) );
        gl_FragColor = vec4( c, 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 20), mat); m.frustumCulled = false; m.renderOrder = 4; return m;
}

function buildEnvironment(game) {
  const { cfg, scene } = game, B = worldBounds(cfg), R = cfg.road, r = rnd(cfg.seed), g = new THREE.Group(), k = new Kit(), tex = macroTex().image.data;
  herbe(); const RS = game.reseau = new Reseau(game), VI = etendue(cfg), VD = plan.vides.map(([a, b, c, d]) => { const p = m([a, b]), q = m([c, d]); return { x0: p[0], x1: q[0], z0: p[1], z1: q[1] }; });
  const EX = cfg.lots.filter(l => l.extend).map(l => { const t = lotTransform(l), w = cfg.grid.w / 2, d = cfg.grid.d / 2, P = [[-w, -d - l.extend], [w, d]].map(([a, b]) => [t.x + a * Math.cos(t.rot) + b * Math.sin(t.rot), t.z - a * Math.sin(t.rot) + b * Math.cos(t.rot)]); return { x0: Math.min(P[0][0], P[1][0]), x1: Math.max(P[0][0], P[1][0]), z0: Math.min(P[0][1], P[1][1]), z1: Math.max(P[0][1], P[1][1]) }; }), gap = (b, x, z) => Math.hypot(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.z0 - z, 0, z - b.z1));
  const loin = (x, z) => { let d = 60; for (const q of RS.dehors) { const p = q.proj(x, z, 60); if (p && p.d - q.h < d) d = p.d - q.h; } return d; };
  const terre = (x, z) => {
    let m = ss(4, 60, gap(VI, x, z)); if (m <= 0) return 0; m *= ss(3, 36, loin(x, z)); if (m <= 0) return 0;
    return m * (2.6 + Math.sin(x * 0.031 + z * 0.017) * 2.6 + Math.sin(x * 0.013 - z * 0.041 + 1.7) * 2.4 + Math.sin(x * 0.083 + Math.sin(z * 0.06) * 2) * 0.6);
  }, height = (x, z, y = 0) => RS.sol(x, z, y, terre(x, z)); game.height = height; game.bounds = cfg.bornes;

  { const o = 260, X = [VI.x0 - o, VI.x0, VI.x1, VI.x1 + o], Z = [VI.z0 - o, VI.z0, VI.z1, VI.z1 + o], U = (a, b, p) => { const n = Math.max(1, Math.round((b - a) / p)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); }, tuile = (a, b, c, d, p) => { const A = U(a, b, p), B = U(c, d, p), P = [], UV = [], I = [], w = A.length; for (const z of B) for (const x of A) { P.push(x, terre(x, z), z); UV.push(x / 4, z / 4); } for (let j = 0; j + 1 < B.length; j++) for (let i = 0; i + 1 < w; i++) { const e = j * w + i; I.push(e, e + w, e + 1, e + 1, e + w, e + w + 1); } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); G.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(P.length).fill(1), 3)); G.setIndex(I); G.computeVertexNormals(); const q = new THREE.Mesh(G, M('sand')); q.receiveShadow = true; q.name = 'terrain'; g.add(q); RS.voir(q, 440); };
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { if (i === 1 && j === 1) { tuile(X[1], X[2], Z[1], Z[2], 60); continue; } const nx = i === 1 ? 3 : 1, nz = j === 1 ? 4 : 1; for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) tuile(X[i] + (X[i + 1] - X[i]) * a / nx, X[i] + (X[i + 1] - X[i]) * (a + 1) / nx, Z[j] + (Z[j + 1] - Z[j]) * b / nz, Z[j] + (Z[j + 1] - Z[j]) * (b + 1) / nz, 6.5); } }

  const hw = R.width / 2; game.voirie = RS.construire(r); g.add(game.voirie.G); k.col.push(...game.voirie.col);
  for (const q of cfg.roads) for (const [x, z] of q.regards || []) { k.cyl('steel', x, 0, z, 0.36, 0.36, 0.03, 20, '#6f675c'); k.geo('steel', new THREE.TorusGeometry(0.33, 0.012, 4, 24), '#4f493f', { x, y: 0.032, z, rx: Math.PI / 2 }); }

  const main = cfg.roads[0], alongX = main.axis === 'x', pz = main.at + hw + R.sidewalk - 0.35, wires = [], W = [];
  for (let x = B.x0 + 9; x <= B.x1 + 10; x += 26) { const P = alongX ? [x, pz] : [pz, x], y = height(...P); W.push([P, y]);
    k.at(P[0], y, P[1], alongX ? Math.PI / 2 : 0, () => { k.cyl('wood', 0, -0.3, 0, 0.15, 0.1, 8.3, 10, '#8d6d4c', { s: 1 }); for (const [h, w] of [[7.4, 2.1], [6.7, 1.5]]) { k.box('wood', 0, h, 0.12, w, 0.12, 0.1, '#7d5f42', { b: 0.01 }); for (const q of [-1, -0.4, 0.4, 1]) if (h > 7 || Math.abs(q) === 1) k.cyl('gloss', q * w * 0.45, h + 0.12, 0.12, 0.035, 0.045, 0.14, 8, '#5d7a72'); } if (W.length % 3 === 1) { k.cyl('metal', 0.32, 5.2, 0, 0.24, 0.24, 0.8, 14, '#9b9484'); k.cyl('metal', 0.32, 6, 0, 0.26, 0.2, 0.06, 14, '#8a8374'); } }); }
  for (let i = 0; i + 1 < W.length; i++) for (const q of [-0.94, -0.38, 0.38, 0.94]) { const [[a, c], h0] = W[i], [[b, d], h1] = W[i + 1], pt = t => { const y = h0 + (h1 - h0) * t + 7.67 - Math.sin(t * Math.PI) * 0.75; return alongX ? [a + (b - a) * t, y, c + q] : [a + q, y, c + (d - c) * t]; }; for (let s = 0; s < 10; s++) wires.push(...pt(s / 10), ...pt((s + 1) / 10)); }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)); g.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: '#1d1712' })));
  g.add(...k.meshes());

  const zone = { id: 'monde', x: 0, z: 0, rot: 0, cos: 1, sin: 0, acts: [], col: k.col, r: 1e9 }, dum = new THREE.Object3D();
  const PL = cfg.lots.filter(l => l.emprise).map(l => { const t = lotTransform(l), [a, b, c, d] = l.emprise; return { x0: t.x + a, x1: t.x + b, z0: t.z + c, z1: t.z + d }; }), pris = (x, z) => PL.some(b => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1), lots = cfg.lots.filter(l => !l.size).map(l => lotTransform(l)), NF = cfg.lots.filter(l => l.neuf).map(l => { const t = lotTransform(l), [a, b, c, d] = l.neuf; return { x0: t.x + a, x1: t.x + b, z0: t.z + c, z1: t.z + d }; }), neuf = (x, z) => NF.some(b => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1), free = (x, z, m) => (neuf(x, z) || RS.libre(x, z, 0.8 + m * 0.5)) && VD.every(b => gap(b, x, z) > 0) && (m < 1 || gap(VI, x, z) > 0 || r() < 0.35) && EX.every(b => gap(b, x, z) > m) && loin(x, z) > 1.5 + m && lots.every(t => Math.abs(x - t.x) > cfg.grid.w / 2 + m || Math.abs(z - t.z) > cfg.grid.d / 2 + m);
  const mg = cfg.scatter.margin, spot = m => { for (let i = 0; i < 90; i++) { const x = VI.x0 - mg + r() * (VI.x1 - VI.x0 + mg * 2), z = VI.z0 - mg + r() * (VI.z1 - VI.z0 + mg * 2); if (free(x, z, m)) return [x, z]; } return [VI.x0 - mg, VI.z0 - mg]; };
  const put = (geo, mat, N, place, cast = true, loin = 260) => { const m = new THREE.InstancedMesh(geo, mat, N); for (let i = 0; i < N; i++) { place(dum, i); if (pris(dum.position.x, dum.position.z)) dum.scale.setScalar(0); dum.updateMatrix(); m.setMatrixAt(i, dum.matrix); } m.castShadow = cast; m.receiveShadow = true; m.computeBoundingSphere(); g.add(m); RS.pres(m, loin); return m; };

  const cactus = v => {
    const K = new Kit(), arm = (pts, R0) => {
      const cv = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q))), seg = v === 2 ? 5 : 12, rad = v === 2 ? 8 : 14, P = [], N = [], I = [], F = cv.computeFrenetFrames(seg);
      for (let i = 0; i <= seg + 2; i++) { const t = Math.min(1, i / seg), c = cv.getPointAt(t), j = Math.min(seg, i), kf = i > seg ? (i === seg + 1 ? 0.6 : 0.01) : 0.86 + 0.14 * Math.sin(t * 3); if (i > seg) c.addScaledVector(F.tangents[seg], R0 * (i === seg + 1 ? 0.62 : 0.85)); for (let a = 0; a < rad; a++) { const w = a / rad * Math.PI * 2, rr = R0 * kf * (a % 2 ? 0.8 : 1), nx = F.normals[j].clone().multiplyScalar(Math.cos(w)).addScaledVector(F.binormals[j], Math.sin(w)); P.push(c.x + nx.x * rr, c.y + nx.y * rr, c.z + nx.z * rr); N.push(nx.x, nx.y, nx.z); if (i < seg + 2) { const o = i * rad + a, o1 = i * rad + (a + 1) % rad; I.push(o, o1, o + rad, o1, o1 + rad, o + rad); } } }
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(I); q.computeVertexNormals(); K.geo('rock', q, '#7f9160');
    };
    if (v === 0) { arm([[0, -0.2, 0], [0.03, 1.8, 0], [0, 3.9, 0.04]], 0.24); arm([[0.1, 1.5, 0], [0.6, 1.55, 0.05], [0.78, 1.95, 0.05], [0.8, 2.9, 0.05]], 0.15); arm([[-0.1, 1.9, 0], [-0.5, 1.95, -0.06], [-0.66, 2.3, -0.06], [-0.66, 3.1, -0.05]], 0.14); }
    if (v === 1) { arm([[0, -0.2, 0], [-0.03, 1.2, 0], [0.02, 2.5, 0]], 0.2); arm([[0, 1.1, 0.1], [0.05, 1.15, 0.48], [0.05, 1.5, 0.6], [0.05, 2.0, 0.6]], 0.12); }
    if (v === 2) for (const [x, z, h, l] of [[0, 0, 0.9, 0], [0.24, 0.1, 0.7, 0.2], [-0.2, 0.16, 0.6, -0.2], [0.04, -0.22, 0.55, 0.05], [-0.16, -0.14, 0.42, -0.18]]) arm([[x, -0.1, z], [x + l * 0.4, h * 0.5, z], [x + l, h, z]], 0.1);
    return K.meshes()[0].geometry;
  };
  const cmat = lit({ vertexColors: true, roughness: 0.85, normalMap: M('stucco').normalMap }), nC = cfg.scatter.cactus;
  for (let v = 0; v < 3; v++) put(cactus(v), cmat, v === 2 ? nC : nC / 2 | 0, d => { const [x, z] = spot(3), s = 0.75 + r() * 0.55; d.position.set(x, height(x, z), z); d.rotation.set(0, r() * 7, 0); d.scale.setScalar(s); if (v < 2 && !pris(x, z)) zone.col.push({ x0: x - 0.25, x1: x + 0.25, z0: z - 0.25, z1: z + 0.25, y0: 0, y1: 9, on: true, ray: false }); });

  for (const v of [0, 1]) {
    const K = new THREE.BufferGeometry(), P = [], U = [], N = [], I = []; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + 0.2, c = Math.cos(a) * 0.62, s = Math.sin(a) * 0.62, o = P.length / 3; P.push(-c, -0.03, -s, c, -0.03, s, c * 1.05, 0.92, s * 1.05, -c * 1.05, 0.92, -s * 1.05); U.push(0, 0, 1, 0, 1, 1, 0, 1); for (let j = 0; j < 4; j++) N.push(0, 1, 0); I.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    K.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); K.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); K.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); K.setIndex(I);
    const bm = lit({ map: twigTexture(5 + v, v), alphaTest: 0.42, side: THREE.DoubleSide, roughness: 1 });
    put(K, bm, cfg.scatter.bush / 2 | 0, (d, i) => { let x, z; if (i % 6 === 0) { const t = lots[i % lots.length], e = r() * 24 - 12, q = r() < 0.5; x = t.x + (q ? e : (r() < 0.5 ? -1 : 1) * 13); z = t.z + (q ? -Math.sign(t.z || 1) * -12.3 : e * 0.9); } else [x, z] = spot(0.6); if (EX.some(b => gap(b, x, z) <= 0)) [x, z] = spot(1); const s = i % 6 === 0 ? 0.3 + r() * 0.15 : 0.4 + r() * 0.95; d.position.set(x, height(x, z), z); d.rotation.set(0, r() * 7, 0); d.scale.set(s, s * (0.7 + r() * 0.5), s); }, true, 130);
  }
  for (let v = 0; v < 3; v++) {
    let q = new THREE.IcosahedronGeometry(1, 2); const P = q.attributes.position, nz = rnd(50 + v), pl = Array.from({ length: 11 }, () => [new THREE.Vector3(nz() - 0.5, nz() - 0.5, nz() - 0.5).normalize(), 0.62 + nz() * 0.28]), V = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) { V.fromBufferAttribute(P, i); for (const [a, c] of pl) { const e = V.dot(a); if (e > c) V.addScaledVector(a, (c - e) * 0.93); } const l = 1 + 0.05 * Math.sin(V.x * 9 + v) * Math.sin(V.y * 8) * Math.sin(V.z * 7); P.setXYZ(i, V.x * l, V.y * l * 0.66, V.z * l * 0.85); }
    q.computeVertexNormals(); const K = new Kit(); K.geo('rock', q, ['#fff', '#f1dcc4', '#e2cdb6'][v]);
    const rg = K.meshes()[0].geometry, ru = rg.attributes.uv; for (let i = 0; i < ru.count; i++) ru.setXY(i, ru.getX(i) * 1.6, ru.getY(i) * 1.6);
    put(rg, M('rock'), cfg.scatter.rock / 3 | 0, (d, i) => { const big = i % 8 === 0, [x, z] = spot(big ? 6 : 1), s = big ? 1.1 + r() * 2.4 : 0.1 + r() * 0.42; d.position.set(x, height(x, z) + s * 0.12, z); d.rotation.set(r() * 0.3, r() * 7, r() * 0.3); d.scale.setScalar(s); if (s > 0.6 && !pris(x, z)) zone.col.push({ x0: x - s * 0.75, x1: x + s * 0.75, z0: z - s * 0.7, z1: z + s * 0.7, y0: 0, y1: height(x, z) + s * 0.7, on: true, ray: false }); });
  }
  scene.add(g); game.world = g;

  const DN = 140, dp = new Float32Array(DN * 3).map(() => r()), dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Vector3() }, t: { value: 0 }, px: { value: 1 } }, vertexShader: 'uniform vec3 c; uniform float t, px; varying float a; void main(){ vec3 s = vec3( 22.0, 6.0, 22.0 ), o = position * s + vec3( t * ( 0.7 + position.y ), sin( t * 0.4 + position.x * 40.0 ) * 0.5, t * 0.25 ); vec3 p = c + mod( o - c, s ) - s * 0.5; p.y = c.y - 1.4 + mod( o.y, s.y ); vec4 v = viewMatrix * vec4( p, 1.0 ); gl_Position = projectionMatrix * v; a = smoothstep( 11.0, 5.0, -v.z ) * smoothstep( 0.3, 1.2, -v.z ); gl_PointSize = px * ( 0.9 + position.z ) * 14.0 / max( 0.6, -v.z ); }', fragmentShader: 'varying float a; void main(){ float d = length( gl_PointCoord - 0.5 ); gl_FragColor = vec4( 1.0, 0.86, 0.62, smoothstep( 0.5, 0.0, d ) * a * 0.2 ); }' });
  const dust = new THREE.Points(dg, dm); dust.frustumCulled = false; dust.renderOrder = 8; scene.add(dust); game.dust = dm;
  return zone;
}

const T$1 = 0.24, TI = 0.06;
const BASE = { f: 0, b: Math.PI, r: Math.PI / 2, l: -Math.PI / 2 };

function place(o, s, u, n) {
  const hw = o.w / 2, hd = o.d / 2;
  return s === 'f' ? [o.x + u, o.z + hd + n] : s === 'b' ? [o.x + u, o.z - hd - n] : s === 'r' ? [o.x + hw + n, o.z + u] : [o.x - hw - n, o.z + u];
}
function sbox(k, o, mat, s, u, y, n0, n1, wu, h, c, opt) {
  const [x, z] = place(o, s, u, (n0 + n1) / 2), fb = s === 'f' || s === 'b';
  return k.box(mat, x, y, z, fb ? wu : n1 - n0, h, fb ? n1 - n0 : wu, c, opt);
}
function sideBox(o, s, u0, u1, y0, y1, n0, n1) {
  const a = place(o, s, u0, n0), b = place(o, s, u1, n1);
  return { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), y0, y1, z0: Math.min(a[1], b[1]), z1: Math.max(a[1], b[1]) };
}

function shell(ctx, p) {
  const k = ctx.kit, o = { x: 0, z: 0, y0: 0.2, h: 3, ext: '#e2c08f', int: '#efe6d6', trim: '#f3e3c4', plinth: '#a08d74', frame: '#5b4a3a', floor: 'floor', floorC: '#d9c7a8', holes: [], mat: 'stucco', base: 0, ...p };
  const top = o.y0 + o.h, bs = o.base; if (!o.noInt) (ctx.rooms ||= []).push({ x0: o.x - o.w / 2 + 0.1, x1: o.x + o.w / 2 - 0.1, z0: o.z - o.d / 2 + 0.1, z1: o.z + o.d / 2 - 0.1, y1: top });
  for (const s of ['f', 'b', 'l', 'r']) {
    if (o.skip?.includes(s)) continue;
    const fb = s === 'f' || s === 'b', L = fb ? o.w : o.d, hs = o.holes.filter(h => h.s === s).sort((a, b) => a.u - b.u);
    const run = (len, emit) => {
      let c = -len / 2;
      for (const h of hs) { const a = h.u - h.w / 2, b = h.u + h.w / 2, y = o.y0 + h.y; if (a > c) emit(c, a, null, 0); if (h.y > 0) emit(a, b, 'lo', y); if (y + h.h < top) emit(a, b, 'hi', y + h.h); c = b; }
      if (c < len / 2) emit(c, len / 2, null, 0);
    };
    run(fb ? L : L - 2 * T$1, (a, b, q, y) => {
      const y0 = q === 'hi' ? y : bs, y1 = q === 'lo' ? y : top;
      sbox(k, o, o.mat, s, (a + b) / 2, y0, -T$1, 0, b - a, y1 - y0, o.ext, { s: 1 });
    });
    if (!o.noInt) k.inside(() => run(fb ? L - 2 * T$1 : L - 2 * (T$1 + TI), (a, b, q, y) => {
      const y0 = q === 'hi' ? y : o.y0, y1 = q === 'lo' ? y : top;
      sbox(k, o, 'plaster', s, (a + b) / 2, y0, -T$1 - TI, -T$1, b - a, y1 - y0, o.int);
      if (q !== 'hi') sbox(k, o, 'wood', s, (a + b) / 2, o.y0, -T$1 - TI - 0.015, -T$1 - TI, b - a, 0.09, '#d8c9b0');
    }));
    if (o.plinth) { const dh = hs.filter(h => h.y < 0.1); let c = -L / 2 - 0.05; for (const h of [...dh, null]) { const e = h ? h.u - h.w / 2 - 0.1 : L / 2 + 0.05; if (e > c) sbox(k, o, 'concrete', s, (c + e) / 2, 0, -0.02, 0.05, e - c, o.y0 + 0.28, o.plinth, { b: 0.02 }); c = h ? h.u + h.w / 2 + 0.1 : c; } }
    for (const h of hs) (h.k === 'd' ? door : h.k === 'o' ? opening : h.k === 'v' ? (c, o, h) => threshold(c.kit, o, h) : win)(ctx, o, h);
  }
  k.inside(() => {
    k.box(o.floor, o.x, bs + 0.02, o.z, o.w - 2 * T$1, o.y0 - bs - 0.02, o.d - 2 * T$1, o.floorC, { s: 1 });
    if (!o.noCeil) k.box('ceil', o.x, top - 0.1, o.z, o.w - 2 * T$1, 0.1, o.d - 2 * T$1, '#f5f0e6');
  });
  k.box('concrete', o.x, top - 0.02, o.z, o.w - 0.02, 0.16, o.d - 0.02, '#cdb794');
  const b = 0.95, hw = o.w / 2, hd = o.d / 2, A = [-hw + 0.1, -hd + 0.1, hw - 0.1, hd - 0.1], y = 0.025 + (o.aoY || 0);
  if (!o.noAO) for (const [a, c, s] of [[[A[0], A[3]], [A[2], A[3]], 'f'], [[A[2], A[3]], [A[2], A[1]], 'r'], [[A[2], A[1]], [A[0], A[1]], 'b'], [[A[0], A[1]], [A[0], A[3]], 'l']]) {
    if (o.aoNo?.includes(s)) continue;
    const q = p => [o.x + p[0], y, o.z + p[1]], e = p => [o.x + p[0] + Math.sign(p[0]) * b, y, o.z + p[1] + Math.sign(p[1]) * b];
    k.quad('ao', [e(a), e(c), q(c), q(a)], '#1a1008', { a: [0, 0, 0.62, 0.62] });
    k.quad('drift', [e(a).map((v, i) => i === 1 ? y - 0.008 : v), e(c).map((v, i) => i === 1 ? y - 0.008 : v), q(c).map((v, i) => i === 1 ? y - 0.008 : v), q(a).map((v, i) => i === 1 ? y - 0.008 : v)], '#fff', { a: [0, 0, 0.8, 0.8], abs: 1 });
  }
  return o;
}

function surround(k, o, h, w = 0.13, n = 0.045, sill = true) {
  const y = o.y0 + h.y;
  sbox(k, o, 'stucco', h.s, h.u, y + h.h, -0.02, n + 0.02, h.w + w * 2 + 0.06, w + 0.03, o.trim, { b: 0.015 });
  for (const q of [-1, 1]) sbox(k, o, 'stucco', h.s, h.u + q * (h.w / 2 + w / 2), y, -0.02, n, w, h.h, o.trim, { b: 0.012 });
  if (sill) sbox(k, o, 'concrete', h.s, h.u, y - 0.07, -T$1 + 0.02, 0.1, h.w + w * 2 + 0.1, 0.08, '#cbb897', { b: 0.018 });
}
function win(ctx, o, h) {
  const k = ctx.kit, y = o.y0 + h.y, f = h.f || 0.06, c = h.c || o.frame, N = -0.13, m = h.m ?? 1;
  if (!h.plain) surround(k, o, h, h.tw, h.tn);
  for (const q of [0, 1]) sbox(k, o, o.fm || 'metal', h.s, h.u, y + q * (h.h - f), N - 0.04, N + 0.04, h.w, f, c);
  for (let i = 0; i <= m + 1; i++) sbox(k, o, o.fm || 'metal', h.s, h.u - h.w / 2 + f / 2 + (h.w - f) * i / (m + 1), y + f, N - 0.035, N + 0.035, f * (i % (m + 1) ? 0.8 : 1), h.h - 2 * f, c);
  if (h.t) sbox(k, o, o.fm || 'metal', h.s, h.u, y + h.h * h.t, N - 0.03, N + 0.03, h.w, f * 0.8, c);
  sbox(k, o, o.gm || 'glass', h.s, h.u, y + f, N - 0.006, N + 0.006, h.w - f, h.h - 2 * f, '#a9c0c2', { s: 1 });
  if (h.s1 || h.sh) for (const q of [-1, 1]) {
    const u = h.u + q * (h.w * 0.75 + 0.14), w = h.w / 2 - 0.02;
    for (const e of [-1, 1]) { sbox(k, o, 'wood', h.s, u + e * (w / 2 - 0.035), y, 0.05, 0.09, 0.07, h.h, h.sh); sbox(k, o, 'wood', h.s, u, y + (e > 0 ? h.h - 0.08 : 0), 0.05, 0.09, w - 0.14, 0.08, h.sh); }
    const n = Math.round((h.h - 0.16) / 0.075); for (let i = 0; i < n; i++) { const [x, z] = place(o, h.s, u, 0.065), fb = h.s === 'f' || h.s === 'b', t = (h.s === 'f' || h.s === 'l') ? 0.6 : -0.6; k.box('wood', x, y + 0.08 + i * 0.075, z, fb ? w - 0.13 : 0.012, 0.075, fb ? 0.012 : w - 0.13, h.sh, fb ? { rx: h.s === 'f' ? -0.6 : 0.6 } : { rz: h.s === 'r' ? 0.6 : -0.6 }); }
  }
}
function opening(ctx, o, h) { threshold(ctx.kit, o, h); surround(ctx.kit, o, h, 0.14, 0.05, false); }
function threshold(k, o, h) { sbox(k, o, 'concrete', h.s, h.u, 0, -T$1 - TI, 0.06, h.w, o.y0, '#b9a98f', { s: 1 }); }

function door(ctx, o, h) {
  const k = ctx.kit, y = o.y0, dbl = h.w > 1.5, lw = (dbl ? h.w / 2 : h.w) - 0.05, lh = h.h - 0.07, c = h.c || '#6d4a30', fc = h.fc || o.frame;
  if (!h.nt) threshold(k, o, h); if (!h.plain) surround(k, o, h, 0.14, 0.055, false);
  sbox(k, o, o.fm || 'metal', h.s, h.u, y + h.h - 0.05, -0.17, -0.05, h.w, 0.05, fc);
  for (const q of [-1, 1]) sbox(k, o, o.fm || 'metal', h.s, h.u + q * (h.w / 2 - 0.02), y, -0.17, -0.05, 0.04, h.h - 0.05, fc);
  const L = new Kit(), leaf = sg => { L.int = !!h.in; L.al = k.al;
    const X = sg * (lw / 2 + 0.02), z = -0.02;
    if (h.st === 'glass') {
      L.box(o.fm || 'metal', X, 0.01, z, lw, 0.22, 0.05, c); L.box(o.fm || 'metal', X, lh - 0.1, z, lw, 0.1, 0.05, c);
      for (const q of [-1, 1]) L.box(o.fm || 'metal', X + q * (lw / 2 - 0.045), 0.23, z, 0.09, lh - 0.33, 0.05, c);
      L.box(o.gm || 'glass', X, 0.23, z, lw - 0.18, lh - 0.33, 0.012, '#a9c0c2');
      for (const e of [-1, 1]) { L.cyl('steel', X + sg * (lw / 2 - 0.12), 0.75, z + e * 0.075, 0.014, 0.014, 0.6, 8, '#ddd'); for (const q of [0.82, 1.28]) L.box('steel', X + sg * (lw / 2 - 0.12), q, z + e * 0.05, 0.02, 0.02, 0.06, '#ddd'); }
    } else if (h.st === 'metal') {
      L.box('metal', X, 0.01, z, lw, lh, 0.055, c, { b: 0.006 }); for (const e of [-1, 1]) { for (const y of [0.12, 1.25]) L.box('metal', X, y, z + e * 0.03, lw - 0.2, y > 1 ? 0.75 : 0.8, 0.012, c, { b: 0.005 }); L.box('steel', X + sg * (lw / 2 - 0.09), 0.92, z + e * 0.035, 0.07, 0.24, 0.014, '#bbb', { b: 0.004 }); }
      L.box('steel', X, 1.03, z - 0.075, lw - 0.16, 0.045, 0.05, '#c9c4ba', { b: 0.012 }); L.cyl('steel', X + sg * (lw / 2 - 0.13), 1.0, z + 0.075, 0.012, 0.012, 0.14, 8, '#ccc', { rz: Math.PI / 2, y: 1.04 }); for (let i = 0; i < 5; i++) L.box('flat', X, 0.22 + i * 0.045, z + 0.038, 0.4, 0.016, 0.006, '#2a2c2d'); for (const q of [0.25, 1.1, lh - 0.3]) L.cyl('steel', sg * 0.01, q, 0.02, 0.014, 0.014, 0.14, 6, '#aaa');
    } else {
      L.box('wood', X, 0.01, z, lw, lh, 0.045, c);
      for (const e of [-1, 1]) {
        for (const q of [-1, 1]) L.box('wood', X + q * (lw / 2 - 0.07), 0.01, z + e * 0.03, 0.14, lh, 0.02, c, { b: 0.006 });
        for (const [a, b] of [[0.01, 0.24], [0.95, 0.16], [lh - 0.16, 0.16]]) L.box('wood', X, a, z + e * 0.03, lw - 0.28, b, 0.02, c, { b: 0.006 });
        L.box('steel', X + sg * (lw / 2 - 0.07), 0.92, z + e * 0.045, 0.05, 0.2, 0.012, '#b9a37c', { b: 0.004 });
        L.cyl('steel', X + sg * (lw / 2 - 0.12), 1.0, z + e * 0.085, 0.012, 0.012, 0.13, 8, '#b9a37c', { rz: Math.PI / 2 }); L.cyl('steel', X + sg * (lw / 2 - 0.07), 1.055, z + e * 0.065, 0.012, 0.012, 0.05, 8, '#b9a37c', { rx: Math.PI / 2 });
      }
      if (h.st === 'bars') L.box('metal', X, 1.25, z, 0.3, 0.45, 0.075, '#2c2723', { b: 0.01 });
      for (const q of [0.25, lh - 0.3]) L.cyl('steel', sg * 0.01, q, 0.015, 0.012, 0.012, 0.12, 6, '#a99');
    }
  };
  const root = new THREE.Group(), [x, z] = place(o, h.s, h.u, 0); root.position.set(x, y + 0.01, z); root.rotation.y = BASE[h.s];
  const piv = [];
  for (const sg of dbl ? [1, -1] : [1]) { L.g = {}; leaf(sg); const g = L.group(); g.position.set(-sg * h.w / 2, 0, -0.1); g.userData.sg = sg; root.add(g); piv.push(g); }
  ctx.root.add(root);
  const col = { ...sideBox(o, h.s, h.u - h.w / 2, h.u + h.w / 2, y, y + h.h, -0.16, -0.05), ray: false, on: true, kind: 'dur' }; k.col.push(col);
  const closed = sideBox(o, h.s, h.u - h.w / 2, h.u + h.w / 2, y, y + h.h, -0.16, -0.02), f = BASE[h.s], open = piv.map(g => { const a = -g.userData.sg * h.w / 2, r = h.s === 'b' || h.s === 'r' ? -1 : 1; return sideBox(o, h.s, a * r + h.u - 0.16, a * r + h.u + 0.16, y, y + h.h, -0.16 - lw, -0.1); });
  const D = { t: 0, to: 0, id: h.id, pz: z }, clos = g => !D.to && h.id && g.immo?.verrou(h.id);
  const boxes = () => D.to ? open : [closed];
  ctx.act({ get boxes() { return boxes(); }, label: g => D.to ? 'Fermer la porte' : g && clos(g) ? 'Porte fermée à clé' : 'Ouvrir la porte', use: g => { if (clos(g)) return g.immo.refuser(h.id); D.to = D.to ? 0 : 1; g.audio.door(h.st === 'glass'); } });
  ctx.tick((dt, g) => {
    if (D.t === D.to) return false;
    D.t = D.to > D.t ? Math.min(1, D.t + dt * 1.7) : Math.max(0, D.t - dt * 1.7); col.on = D.t < 0.35;
    const e = D.t * D.t * (3 - 2 * D.t); piv.forEach(p => p.rotation.y = p.userData.sg * e * 1.72); g.shadowDirty = true; return true;
  });
  ctx.doors.push(D);
  return D;
}

function parapet(k, o, p = {}) {
  const y = o.y0 + o.h + (p.y || 0), h = p.h || 0.55, t = p.t || 0.26, c = p.c || o.ext, b = p.b ?? 0.05, e = p.e || 0;
  for (const s of ['f', 'b']) sbox(k, o, p.mat || o.mat, s, 0, y, -t + e, e, o.w + 2 * e, h, c, { b });
  for (const s of ['l', 'r']) sbox(k, o, p.mat || o.mat, s, 0, y, -t + e, e, o.d - 2 * t + 2 * e, h, c, { b });
  if (p.cap) for (const s of ['f', 'b', 'l', 'r']) sbox(k, o, 'concrete', s, 0, y + h - 0.01, -t - 0.04 + e, e + 0.07, (s === 'f' || s === 'b' ? o.w + 0.14 : o.d + 0.14) + 2 * e, 0.07, p.cap, { b: 0.02 });
  k.box('concrete', o.x, y, o.z, o.w - 2 * t, 0.06, o.d - 2 * t, '#c4ad8a');
}
function gutter(k, x0, x1, y, z, downs = [], h = y, c = '#c9beac') {
  const L = x1 - x0, g = new THREE.CylinderGeometry(0.07, 0.07, L, 10, 1, true, Math.PI, Math.PI); g.rotateZ(Math.PI / 2); g.rotateX(Math.PI);
  k.geo('steel', g, c, { x: (x0 + x1) / 2, y, z }); k.box('metal', (x0 + x1) / 2, y - 0.07, z, L, 0.05, 0.1, c, { b: 0.02 }); k.box('metal', (x0 + x1) / 2, y - 0.02, z + 0.07, L, 0.03, 0.012, c); k.box('metal', (x0 + x1) / 2, y - 0.04, z - 0.07, L, 0.05, 0.012, c);
  for (const [dx, dz] of downs) { k.cyl('metal', dx, 0.12, z + dz, 0.035, 0.035, h - 0.45, 8, c); k.cyl('metal', dx, h - 0.35, z + dz / 2, 0.035, 0.035, Math.hypot(dz, 0.32), 8, c, { rx: Math.atan2(-dz, 0.32) }); k.box('metal', dx, 1.2, z + dz, 0.1, 0.04, 0.1, c); }
}
function gable(k, o, p) {
  const y = o.y0 + o.h + 0.12, ov = p.ov ?? 0.7, e = p.e ?? 0.5, run = o.d / 2 + ov, a = p.a ?? 0.32, rise = Math.tan(a) * (o.d / 2), len = run / Math.cos(a), L = o.w + 2 * e;
  for (const s of [1, -1]) {
    const cz = o.z + s * run / 2, cy = y + rise - Math.tan(a) * run / 2 + 0.05;
    k.box(p.mat || 'clay', o.x, cy, cz, L, 0.07, len + 0.05, p.c || '#fff', { rx: s * a }); k.box('wood', o.x, cy - 0.06, cz, L - 0.08, 0.045, len - 0.03, '#a07b55', { rx: s * a });
    const n = Math.round(L / 0.7); for (let i = 0; i <= n; i++) k.box('wood', o.x - L / 2 + 0.12 + (L - 0.24) * i / n, cy - 0.17, cz, 0.08, 0.12, len - 0.12, '#8a6543', { rx: s * a });
    k.box('wood', o.x, y + rise - Math.tan(a) * run - 0.09, o.z + s * (run - 0.03), L - 0.04, 0.16, 0.035, p.f || '#7a5638');
    for (const q of [-1, 1]) k.box('wood', o.x + q * (L / 2 - 0.02), cy - 0.12, cz, 0.04, 0.2, len, p.f || '#7a5638', { rx: s * a });
  }
  k.cyl(p.mat === 'corr' ? 'metal' : 'clay', o.x, y + rise + 0.07, o.z, 0.11, 0.11, L + 0.04, 10, p.c || '#e8cbb8', { rz: Math.PI / 2, y: y + rise + 0.1 });
  for (const q of [-1, 1]) { const x = o.x + q * (o.w / 2 - T$1 / 2), sh = new THREE.Shape([[-o.d / 2, 0], [o.d / 2, 0], [0, rise]].map(p => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(sh, { depth: T$1, bevelEnabled: false }); g.rotateY(Math.PI / 2); k.geo(o.mat, g, o.ext, { x: x - T$1 / 2, y: y - 0.02, z: o.z }); k.cyl('wood', x + q * (T$1 / 2 + 0.01), y + rise * 0.36, o.z, 0.2, 0.2, 0.05, 14, '#5d4430', { rz: Math.PI / 2, y: y + rise * 0.42 }); }
}
function hip(k, o, p = {}) {
  const y = o.y0 + o.h + 0.12, ov = p.ov ?? 0.55, rise = p.r ?? 1.4, hw = o.w / 2 + ov, hd = o.d / 2 + ov, x = o.x, z = o.z, R = Math.max(0, hw - hd), Rz = Math.max(0, hd - hw);
  const A = [x - hw, y, z + hd], B = [x + hw, y, z + hd], C = [x + hw, y, z - hd], D = [x - hw, y, z - hd], E = [x - R, y + rise, z + Rz], F = [x + R, y + rise, z - Rz];
  if (hw >= hd) { k.quad('clay', [A, B, F, ...(R ? [E] : [])]); k.quad('clay', [B, C, F]); k.quad('clay', [C, D, E, ...(R ? [F] : [])]); k.quad('clay', [D, A, E]); }
  else { k.quad('clay', [A, B, E]); k.quad('clay', [B, C, F, E]); k.quad('clay', [C, D, F]); k.quad('clay', [D, A, E, F]); }
  k.box('wood', x, y - 0.06, z, hw * 2 - 0.04, 0.06, hd * 2 - 0.04, '#9a7550');
  for (const s of [-1, 1]) { k.box('wood', x, y - 0.1, z + s * (hd - 0.02), hw * 2, 0.13, 0.04, '#6f4d32'); k.box('wood', x + s * (hw - 0.02), y - 0.1, z, 0.04, 0.13, hd * 2, '#6f4d32'); }
  const rid = (a, b) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), l = va.distanceTo(vb), g = new THREE.CylinderGeometry(0.085, 0.085, l, 8), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize()), c = va.add(vb).multiplyScalar(0.5); g.applyQuaternion(q); k.geo('clay', g, '#ecd0bd', { x: c.x, y: c.y + 0.03, z: c.z }); };
  if (hw >= hd) { rid(A, E); rid(B, F); rid(C, F); rid(D, E); if (R) rid(E, F); } else { rid(A, E); rid(B, E); rid(C, F); rid(D, F); rid(E, F); }
}

function ac(k, x, y, z, ry = 0, s = 1) {
  k.at(x, y, z, ry, () => {
    for (const q of [-1, 1]) k.box('metal', q * 0.34 * s, 0, 0, 0.08, 0.1, 0.44 * s, '#6f675c');
    k.box('metal', 0, 0.1, 0, 0.95 * s, 0.68 * s, 0.42 * s, '#ded6c6', { b: 0.03 });
    k.cyl('flat', -0.14 * s, 0.44 * s, 0.215 * s, 0.26 * s, 0.26 * s, 0.02, 20, '#1b1a18', { rx: Math.PI / 2, y: 0.45 * s });
    for (let i = 0; i < 4; i++) k.geo('metal', new THREE.TorusGeometry((0.07 + i * 0.065) * s, 0.007, 4, 20), '#cfc7b8', { x: -0.14 * s, y: 0.45 * s, z: 0.235 * s });
    for (let i = 0; i < 3; i++) k.box('metal', -0.14 * s, 0.45 * s - 0.005, 0.24 * s, 0.52 * s, 0.01, 0.01, '#cfc7b8', { rz: i * Math.PI / 3 });
    for (let i = 0; i < 6; i++) k.box('flat', 0.33 * s, (0.24 + i * 0.075) * s, 0.212 * s, 0.17 * s, 0.02, 0.01, '#6b655b');
    k.cyl('flat', 0.5 * s, 0, 0, 0.025, 0.025, 0.4 * s, 8, '#3a3733'); k.cyl('steel', 0.56 * s, 0, 0.06, 0.015, 0.015, 0.36 * s, 6, '#c98a5c');
  });
}
function lamp(ctx, x, y, z, w = 1.2, d = 0.25, c = '#ffe9c4', int = 9, L = true) {
  ctx.kit.inside(k => { k.box('metal', x, y - 0.05, z, w, 0.05, d, '#e9e4da', { b: 0.01 }); k.box('glow', x, y - 0.065, z, w - 0.06, 0.016, d - 0.06, c); });
  if (L) ctx.lamps.push({ x, y: y - 0.35, z, c, i: int });
}
function wallLamp(ctx, o, s, u, y, c = '#ffca7a') {
  const k = ctx.kit, [x, z] = place(o, s, u, 0.09); k.box('metal', x, y, z, 0.14, 0.05, 0.16, '#2f2a26', { b: 0.01 }); k.box('metal', x, y - 0.2, z, 0.05, 0.22, 0.05, '#2f2a26'); k.cyl('glow', x, y - 0.14, z, 0.045, 0.055, 0.14, 8, '#ffb866');
}
function fence(k, pts, o = {}) {
  const st = o.st || 'picket', c = o.c || '#c9ad84', h = o.h || 1.05;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = [pts[i], pts[i + 1]]; if (!a || !b) continue;
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, -Math.atan2(dz, dx), () => {
      const n = Math.max(1, Math.round(L / 2.1));
      if (st === 'wall') { k.box('stucco', 0, 0, 0, L + 0.3, h, 0.3, c, { b: 0.08, s: 1 }); }
      else {
        for (let j = 0; j <= n; j++) k.box(st === 'metal' ? 'metal' : 'wood', -L / 2 + L * j / n, 0, 0, 0.1, h + 0.1, 0.1, st === 'metal' ? '#4a4540' : c, { b: 0.015, rz: st === 'rail' ? ((j * 37) % 5 - 2) * 0.012 : 0 });
        if (st === 'metal') { const m = Math.round(h / 0.17); for (let j = 0; j < m; j++) k.box('metal', 0, 0.1 + j * 0.17, 0.055, L, 0.12, 0.025, c); }
        else for (const y of st === 'rail' ? [0.3, 0.62, 0.94] : [0.28, h - 0.25]) k.box('wood', 0, y, 0.06, L, 0.085, 0.035, c);
        if (st === 'picket') { const m = Math.round(L / 0.17); for (let j = 0; j < m; j++) k.box('wood', -L / 2 + (j + 0.5) * L / m, 0.08, 0.09, 0.09, h - 0.08 + ((j * 53) % 7) * 0.008, 0.02, c, { rz: ((j * 31) % 7 - 3) * 0.006 }); }
        k.solid(0, 0, 0, L, h, 0.2, { ray: false });
      }
      k.quad('drift', [[-L / 2, 0.018, 0.7], [L / 2, 0.018, 0.7], [L / 2, 0.018, 0], [-L / 2, 0.018, 0]], '#fff', { a: [0, 0, 0.75, 0.75], abs: 1 });
    });
  }
}
function mailbox(ctx, x, z, num) {
  const k = ctx.kit; k.box('wood', x, 0, z, 0.1, 1.05, 0.1, '#8d6c4a', { b: 0.01, s: 1 });
  k.box('metal', x, 1.05, z, 0.24, 0.2, 0.42, '#8fa39b', { b: 0.02 }); k.cyl('metal', x, 0, z, 0.12, 0.12, 0.42, 14, '#8fa39b', { rx: Math.PI / 2, y: 1.25 }); k.box('metal', x + 0.13, 1.2, z - 0.08, 0.015, 0.2, 0.04, '#b5402c');
  const s = plate('num' + num, 64, 64, '#2b4a55', [[String(num), 35, 52, '#fff']]); k.panel('atlas', x, 1.1, z + 0.215, 0.13, 0.13, 0, s);
}

const lab = (key, w, h, a, b, t, sub, tc = '#fff', dec) => slot(key, w, h, (g, W, H) => {
  const G = g.createLinearGradient(0, 0, 0, H); G.addColorStop(0, a); G.addColorStop(1, b); g.fillStyle = G; g.fillRect(0, 0, W, H); dec?.(g, W, H);
  const f = Math.min(H * 0.24, W * 0.3); text(g, t, W / 2, H * 0.3, f, tc, 800, W * 0.86); text(g, sub, W / 2, H * 0.3 + f * 0.85, f * 0.42, tc, 500, W * 0.8);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(W * 0.08, H * 0.86, W * 0.26, H * 0.09); g.fillStyle = '#222'; for (let i = 0; i < 12; i++) g.fillRect(W * (0.1 + i * 0.019), H * 0.87, i % 3 ? 1 : 2, H * 0.07);
});
const circ = (c, x, y, r) => (g, W, H) => { g.fillStyle = c; g.beginPath(); g.ellipse(W * x, H * y, W * r, W * r, 0, 0, 7); g.fill(); };
const PRODUCTS = {
  soda: { n: 'Soda Fizz', p: 1.2, w: 0.07, h: 0.12 }, eau: { n: 'Eau de source 1 L', p: 0.65, w: 0.085, h: 0.29 }, lait: { n: 'Brique de lait', p: 1.15, w: 0.09, h: 0.23 },
  tomate: { n: 'Pulpe de tomate', p: 1.4, w: 0.09, h: 0.115 }, cereale: { n: 'Céréales Dorado', p: 3.6, w: 0.19, h: 0.28 }, pates: { n: 'Pâtes penne', p: 1.35, w: 0.13, h: 0.22 },
  chips: { n: 'Chips sel des dunes', p: 2.1, w: 0.19, h: 0.26 }, biscuit: { n: 'Sablés au beurre', p: 2.45, w: 0.17, h: 0.13 }, cafe: { n: 'Café moulu', p: 3.95, w: 0.1, h: 0.2 },
  huile: { n: 'Huile moteur 5W40', p: 24.9, w: 0.18, h: 0.29 }, refroid: { n: 'Liquide de refroidissement', p: 12.5, w: 0.18, h: 0.29 }, lave: { n: 'Lave-glace 5 L', p: 6.9, w: 0.21, h: 0.31 },
  jerrican: { n: 'Jerrycan vide 10 L', p: 14.9, w: 0.3, h: 0.4 }, jerricanP: { n: 'Jerrycan plein 10 L', p: 33.7, w: 0.3, h: 0.4 }, torche: { n: 'Lampe torche', p: 11.9, w: 0.2, h: 0.07 }, trousse: { n: 'Petite boîte à outils', p: 29.9, w: 0.32, h: 0.18 },
  briquet: { n: 'Briquet', p: 1.5, w: 0.024, h: 0.075 }, gum: { n: 'Chewing-gums', p: 1.8, w: 0.075, h: 0.05 }, carte: { n: 'Carte routière', p: 4.5, w: 0.08, h: 0.16 }, croissant: { n: 'Croissant', p: 1.3, w: 0.12, h: 0.06 }, sandwich: { n: 'Sandwich jambon', p: 4.2, w: 0.14, h: 0.08 },
  gobelet: { n: 'Gobelet vide', p: 0, w: 0.085, h: 0.1 }, couvercle: { n: 'Couvercle', p: 0, w: 0.087, h: 0.016 }, sucre: { n: 'Sachet de sucre', p: 0, w: 0.074, h: 0.007 }, touillette: { n: 'Touillette', p: 0, w: 0.148, h: 0.003 },
  brochure: { n: 'Brochure', p: 0, w: 0.15, h: 0.22 }, catalogue: { n: 'Catalogue de la gamme', p: 0, w: 0.21, h: 0.3 },
  expresso: { n: 'Café chaud', p: 1.2, w: 0.085, h: 0.1 }, allonge: { n: 'Café allongé', p: 1.4, w: 0.085, h: 0.1 }, cappu: { n: 'Cappuccino', p: 1.8, w: 0.085, h: 0.1 }
};
const bidon = (key, w, h, d, c, a, b, t, sub, tc) => k => { const s = lab(key, 150, 150, a, b, t, sub, tc); k.box('gloss', 0, 0, 0, w, h * 0.8, d, c, { b: 0.014 }); k.box('gloss', -w * 0.12, h * 0.8, 0, w * 0.5, h * 0.05, d * 0.55, c, { b: 0.008 }); k.cyl('gloss', w * 0.3, h * 0.79, 0, 0.022, 0.02, h * 0.1, 10, c); k.cyl('gloss', w * 0.3, h * 0.88, 0, 0.026, 0.026, h * 0.1, 12, '#1d1c1b'); k.box('gloss', -w * 0.12, h * 0.9, 0, w * 0.55, 0.02, 0.026, c, { b: 0.008 }); for (const q of [-1, 1]) k.box('gloss', -w * 0.12 + q * w * 0.24, h * 0.82, 0, 0.02, h * 0.1, 0.026, c); for (const r of [0, Math.PI]) k.panel('atlas', 0, h * 0.12, r ? -d / 2 - 0.0012 : d / 2 + 0.0012, w * 0.82, h * 0.56, r, s); };
const jerry = full => k => { const c = full ? '#b5341f' : '#8f2f1f'; k.box('metal', 0, 0, 0, 0.28, 0.32, 0.14, c, { b: 0.022 }); for (const s of [-1, 1]) { k.box('metal', 0, 0.06, s * 0.071, 0.24, 0.022, 0.008, c, { rz: 0.72, y: 0 }); k.box('metal', 0, 0.06, s * 0.071, 0.24, 0.022, 0.008, c, { rz: -0.72 }); } for (const z of [-0.045, 0, 0.045]) k.box('metal', -0.03, 0.35, z, 0.17, 0.018, 0.018, c, { b: 0.006 }); for (const x of [-0.1, 0.04]) k.box('metal', x, 0.315, 0, 0.02, 0.045, 0.11, c); k.cyl('metal', 0.105, 0.31, 0, 0.026, 0.024, 0.055, 12, '#2a2826', { rz: -0.35 }); if (full) k.panel('atlas', 0, 0.1, 0.0765, 0.14, 0.09, 0, lab('jplein', 110, 70, '#e0a92c', '#e0a92c', 'PLEIN', '10 L SP95', '#2a241c')); };
const inner = (r0, r1, h) => { const g = new THREE.CylinderGeometry(r1, r0, h, 16, 1, true), I = g.index.array, N = g.attributes.normal.array; for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]]; for (let i = 0; i < N.length; i++) N[i] *= -1; return g; };
const boisson = (c, r, f) => k => { k.cyl('gloss', 0, -0.0015, 0, 0.0385, 0.0385, 0.0015, 18, c); k.geo('gloss', new THREE.RingGeometry(f ? 0.014 : 0.034, f ? 0.021 : 0.0385, 18), r, { y: 0.0006, rx: -Math.PI / 2 }); if (f) k.cyl('gloss', 0, -0.001, 0, 0.007, 0.007, 0.0016, 10, r); };
const FOOD = ['soda', 'eau', 'lait', 'tomate', 'cereale', 'pates', 'chips', 'biscuit', 'cafe'];
const PB = {
  soda: k => { const s = lab('soda', 180, 96, '#d8402b', '#a31f1a', 'FIZZ', 'orange sanguine', '#fff', circ('#f2a03c', 0.5, 1, 0.34)); k.cyl('atlas', 0, 0.006, 0, 0.033, 0.033, 0.106, 14, '#fff', { slot: s }); k.cyl('steel', 0, 0.112, 0, 0.033, 0.026, 0.008, 14, '#ddd'); k.cyl('steel', 0, 0, 0, 0.026, 0.033, 0.006, 14, '#ddd'); },
  eau: k => { const s = lab('eau', 180, 80, '#2f7fae', '#bfe1ee', 'SOURCE', 'eau minérale'); k.cyl('gloss', 0, 0, 0, 0.04, 0.041, 0.2, 14, '#a8cfdd'); k.cyl('atlas', 0, 0.075, 0, 0.0418, 0.0418, 0.08, 14, '#fff', { slot: s, open: 1 }); k.cyl('gloss', 0, 0.2, 0, 0.041, 0.014, 0.055, 14, '#a8cfdd'); k.cyl('gloss', 0, 0.255, 0, 0.016, 0.016, 0.022, 10, '#2f6fae'); },
  lait: k => { const s = lab('lait', 96, 200, '#fbf7ee', '#dfeaf0', 'LAIT', 'demi-écrémé', '#245a86', circ('#8fbf6a', 0.5, 0.78, 0.3)); k.box('atlas', 0, 0, 0, 0.075, 0.195, 0.075, '#fff', { slot: s, faces: [0, 2], b: 0.002 }); k.box('atlas', 0, 0.195, 0, 0.075, 0.018, 0.03, '#eef', { slot: WHITE }); k.cyl('gloss', 0.012, 0.2, 0.026, 0.013, 0.013, 0.02, 8, '#2f7fae'); },
  tomate: k => { const s = lab('tomate', 200, 90, '#f3e6c6', '#e7cf9b', 'PULPE', 'tomates du sud', '#a5281b', circ('#cf3a24', 0.8, 0.72, 0.11)); k.cyl('atlas', 0, 0.008, 0, 0.042, 0.042, 0.094, 16, '#fff', { slot: s, open: 1 }); for (const y of [0, 0.1]) k.cyl('steel', 0, y, 0, 0.0435, 0.0435, 0.009, 16, '#d8d4cc'); },
  cereale: k => { const s = lab('cereale', 160, 220, '#f0b32e', '#d97b1a', 'DORADO', 'pétales de maïs', '#5a2410', circ('#fff3d0', 0.5, 0.68, 0.32)); k.box('atlas', 0, 0, 0, 0.18, 0.265, 0.06, '#fff', { slot: s, side: lab('cereale2', 60, 160, '#d97b1a', '#b85f10', '500 g', ''), faces: [2], b: 0.002 }); },
  pates: k => { const s = lab('pates', 130, 180, '#1f4f8c', '#17355f', 'PENNE', 'blé dur', '#fff', circ('#f1cf74', 0.5, 0.68, 0.3)); k.box('atlas', 0, 0, 0, 0.12, 0.2, 0.06, '#fff', { slot: s, b: 0.006 }); k.box('atlas', 0, 0.195, 0, 0.115, 0.018, 0.006, '#1f4f8c', { slot: WHITE }); },
  chips: k => { const s = lab('chips', 170, 220, '#e2552c', '#8f1f33', 'DUNE', 'chips au sel', '#ffe9b8', circ('#f6c14e', 0.5, 0.7, 0.28)); k.box('atlas', 0, 0.018, 0, 0.18, 0.21, 0.075, '#fff', { slot: s, b: 0.012 }); for (const y of [0, 0.226]) k.box('atlas', 0, y, 0, 0.18, 0.022, 0.006, y ? '#e2552c' : '#8f1f33', { slot: WHITE }); },
  biscuit: k => { const s = lab('biscuit', 190, 130, '#7b3f63', '#54233f', 'SABLÉS', 'pur beurre', '#ffe6c4', circ('#e4b36a', 0.8, 0.72, 0.11)); k.box('atlas', 0, 0, 0, 0.16, 0.115, 0.055, '#fff', { slot: s, b: 0.003 }); },
  cafe: k => { const s = lab('cafe', 110, 190, '#3a2418', '#1d110b', 'CAFÉ', 'moulu 250 g', '#e9c891', circ('#a8652f', 0.5, 0.7, 0.24)); k.box('atlas', 0, 0, 0, 0.085, 0.175, 0.06, '#fff', { slot: s, b: 0.004 }); k.box('atlas', 0, 0.17, 0, 0.08, 0.014, 0.02, '#c8a24a', { slot: WHITE }); },
  huile: bidon('huile', 0.17, 0.28, 0.08, '#2b2c2f', '#d99a1f', '#b5341f', '5W40', 'huile moteur'), refroid: bidon('refroid', 0.17, 0.28, 0.08, '#d8597a', '#fff', '#f3c6d2', 'COOL', 'refroidissement', '#8f1f45'), lave: bidon('lave', 0.2, 0.3, 0.13, '#4f9fd0', '#fff', '#cfe6f3', 'VITRES', 'lave-glace 5 L', '#1f4f8c'), jerrican: jerry(false), jerricanP: jerry(true),
  torche: k => { const o = { rz: Math.PI / 2, y: 0.03 }; k.cyl('gloss', 0, 0, 0, 0.018, 0.018, 0.13, 12, '#e0a92c', { ...o, x: -0.03 }); k.cyl('gloss', 0, 0, 0, 0.03, 0.02, 0.05, 14, '#1d1c1b', { ...o, x: 0.06 }); k.cyl('steel', 0, 0, 0, 0.026, 0.026, 0.004, 14, '#eee', { ...o, x: 0.086 }); k.cyl('gloss', 0, 0, 0, 0.02, 0.02, 0.012, 12, '#1d1c1b', { ...o, x: -0.1 }); k.box('gloss', -0.01, 0.045, 0, 0.022, 0.008, 0.012, '#b5341f'); },
  trousse: k => { k.box('gloss', 0, 0, 0, 0.31, 0.1, 0.16, '#e0a92c', { b: 0.012 }); k.box('gloss', 0, 0.1, 0, 0.312, 0.035, 0.162, '#2b2a28', { b: 0.012 }); k.box('gloss', 0, 0.16, 0, 0.13, 0.018, 0.022, '#2b2a28', { b: 0.007 }); for (const s of [-1, 1]) { k.box('gloss', s * 0.055, 0.133, 0, 0.016, 0.034, 0.02, '#2b2a28'); k.box('steel', s * 0.1, 0.075, 0.083, 0.03, 0.045, 0.008, '#ccc'); } },
  briquet: k => { k.box('gloss', 0, 0, 0, 0.021, 0.055, 0.011, '#e2552c', { b: 0.004 }); k.box('steel', 0, 0.055, 0, 0.019, 0.014, 0.01, '#ccc', { b: 0.003 }); }, gum: k => k.box('atlas', 0, 0, 0, 0.072, 0.042, 0.014, '#fff', { slot: lab('gum', 110, 60, '#1fa06d', '#0f6a48', 'MENTA', 'sans sucre'), b: 0.001 }), carte: k => k.box('atlas', 0, 0, 0, 0.075, 0.15, 0.008, '#fff', { slot: lab('carte', 110, 210, '#f0d9a0', '#d99a5c', 'SABLERIVE', 'carte routière', '#5a2410', (g, W, H) => { g.strokeStyle = '#c84a2e'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, H * 0.75); g.quadraticCurveTo(W * 0.5, H * 0.45, W, H * 0.7); g.stroke(); }), b: 0.001 }),
  croissant: k => { for (let i = -3; i <= 3; i++) { const a = i * 0.36, r = 0.027 - Math.abs(i) * 0.005; k.geo('flat', new THREE.SphereGeometry(r, 8, 6), i % 2 ? '#c98a3f' : '#b87430', { x: Math.sin(a) * 0.05, y: r, z: 0.03 - Math.cos(a) * 0.045 }); } }, sandwich: k => { for (const [y, c, h] of [[0, '#d8a765', 0.022], [0.022, '#e9836f', 0.008], [0.03, '#6f9a45', 0.006], [0.036, '#f3e2a8', 0.005], [0.041, '#c98f4c', 0.026]]) k.box('flat', 0, y, 0, 0.135, h, 0.065, c, { b: 0.004 }); k.box('atlas', 0, -0.001, 0, 0.05, 0.071, 0.068, '#fff', { slot: lab('sandw', 60, 80, '#fff', '#f0e6d0', 'FRAIS', 'jambon', '#2f7a52') }); },
  gobelet: k => { k.cyl('gloss', 0, 0, 0, 0.029, 0.04, 0.095, 16, '#f4eee0', { open: 1 }); k.geo('gloss', inner(0.0282, 0.0392, 0.093), '#e6ddca', { y: 0.0485 }); k.cyl('gloss', 0, 0.001, 0, 0.029, 0.029, 0.003, 14, '#e2d9c6'); k.cyl('gloss', 0, 0.028, 0, 0.0325, 0.0375, 0.04, 16, '#a9764a', { open: 1 }); k.geo('gloss', new THREE.TorusGeometry(0.04, 0.0025, 6, 18), '#fffaf0', { y: 0.095, rx: Math.PI / 2 }); },
  couvercle: k => { k.cyl('gloss', 0, 0, 0, 0.0435, 0.0425, 0.009, 18, '#1b1a19'); k.cyl('gloss', 0, 0.009, 0, 0.0385, 0.036, 0.006, 18, '#242220'); k.box('gloss', 0, 0.0145, 0.024, 0.014, 0.0015, 0.005, '#050505'); },
  sucre: k => { k.box('gloss', 0, 0, 0, 0.062, 0.006, 0.036, '#fbf8f0', { b: 0.002 }); k.box('gloss', 0, 0.0055, 0, 0.034, 0.001, 0.0365, '#c84a2e'); for (const q of [-1, 1]) k.box('gloss', q * 0.0335, 0.002, 0, 0.006, 0.0015, 0.036, '#e9e2d2'); },
  touillette: k => k.box('gloss', 0, 0, 0, 0.148, 0.0022, 0.0075, '#cfa56f', { b: 0.0008 }),
  brochure: k => { k.box('gloss', 0, 0, 0, 0.145, 0.205, 0.004, '#c84a2e'); k.panel('atlas', 0, 0.004, 0.0026, 0.137, 0.197, 0, slot('brocf', 110, 158, (c, W, H) => { c.fillStyle = '#c84a2e'; c.fillRect(0, 0, W, H); text(c, 'ROULER', W / 2, 38, 28, '#fff', 800, W - 14); text(c, 'sans permis', W / 2, 64, 18, '#ffe6d2', 500); c.fillStyle = '#8d2f1c'; c.fillRect(0, 104, W, 30); c.fillStyle = '#ffe6d2'; for (let i = 0; i < 4; i++) c.fillRect(8 + i * 27, 117, 15, 4); })); },
  catalogue: k => { k.box('gloss', 0, 0, 0, 0.21, 0.297, 0.009, '#2b2d30', { b: 0.001 }); k.box('flat', 0.002, 0.004, 0, 0.208, 0.289, 0.0075, '#f4f1ea'); k.panel('atlas', 0, 0.006, 0.0051, 0.2, 0.285, 0, slot('catf', 150, 214, (c, W, H) => { c.fillStyle = '#2b2d30'; c.fillRect(0, 0, W, H); c.fillStyle = '#c84a2e'; c.fillRect(16, 20, 34, 5); c.textAlign = 'left'; text(c, 'GAMME', 16, 52, 36, '#fff', 800); text(c, 'Auto sans permis', 16, 84, 18, '#b9b6ae', 500); text(c, 'Sablerive', 16, 192, 17, '#8f8b82', 500); })); },
  expresso: boisson('#1f0e06', '#6b3d1c'), allonge: boisson('#4a2a15', '#6f4526'), cappu: boisson('#efdfc3', '#a8703c', 1)
};
const tag = (k, x, y, z, ry, t, w = 0.17) => { const P = PRODUCTS[t]; k.inside(() => k.panel('atlas', x, y, z, w, w * 0.365, ry, plate('tag' + t, 150, 56, '#fdf6df', [[P.p.toFixed(2).replace('.', ',') + ' €', 21, 32, '#b3261a', 800], [P.n, 45, 14, '#333', 600]]))); };
const CT = { cBoisson: ['BOISSONS', '#d8402b', 0.42, 0.3, 0.34], cSnack: ['SNACKS', '#d99a1f', 0.44, 0.36, 0.36], cHuile: ['HUILE 5W40', '#2b2c2f', 0.4, 0.32, 0.32] };
function carton(k, c, x, y, z, ry = 0) { k.at(x, y, z, ry, () => {
  if (c === 'packEau') { for (let i = 0; i < 6; i++) { const X = -0.095 + (i % 3) * 0.095, Z = i < 3 ? -0.048 : 0.048; k.cyl('gloss', X, 0, Z, 0.044, 0.044, 0.22, 8, '#a8cfdd'); k.cyl('gloss', X, 0.22, Z, 0.044, 0.016, 0.055, 8, '#a8cfdd'); k.cyl('gloss', X, 0.275, Z, 0.017, 0.017, 0.022, 7, '#2f6fae'); } k.box('gloss', 0, 0.07, 0, 0.286, 0.09, 0.19, '#2f7fae', { b: 0.03 }); k.box('gloss', 0, 0.3, 0, 0.13, 0.008, 0.03, '#eef5f8'); return; }
  const [t, col, w, h, d] = CT[c], s = slot('ct' + c, 200, 130, (g, W, H) => { g.fillStyle = '#b98a56'; g.fillRect(0, 0, W, H); g.fillStyle = col; g.fillRect(10, 22, W - 20, 62); text(g, t, W / 2, 55, 38, '#fff', 800, W - 34); text(g, '12 unités', W / 2, 106, 24, '#4a3017', 600); }); k.box('flat', 0, 0, 0, w, h, d, '#b98a56', { b: 0.006 }); k.box('flat', 0, h, 0, w * 0.996, 0.0016, 0.055, '#d9c08a'); for (const r of [0, Math.PI]) k.panel('atlas', 0, h * 0.14, r ? -d / 2 - 0.0012 : d / 2 + 0.0012, w * 0.8, h * 0.68, r, s); }); }
const GROUPES = {};
function productGroup(t) { if (GROUPES[t]) return GROUPES[t](); const k = new Kit(); PB[t](k); return k.group(false); }

function gondola(ctx, x, z, len, types, ry = 0, h = 1.75, opt = {}) {
  const L = opt.levels || 4, D = opt.one ? 0.42 : 0.84, sides = opt.one ? [1] : [1, -1];
  return ctx.meuble(opt.nom || `Rayon ${(opt.head || 'du magasin').trim().toLowerCase()}`, x, ctx.y, z, ry, (k, p) => {
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.cyl('steel', a * (len / 2 - 0.08), 0, b * (D / 2 - 0.05), 0.02, 0.016, 0.02, 8, '#888');
    k.box('metal', 0, 0, opt.one ? -D / 2 + 0.03 : 0, len, h, 0.05, '#d8d1c3'); k.box('metal', 0, 0, 0, len, 0.12, D, '#6d665c', { b: 0.01 });
    for (const q of [-1, 1]) { k.box('metal', q * (len / 2 + 0.02), 0, 0, 0.04, h + 0.02, D * 0.98, opt.c || '#3f6b62', { b: 0.012 }); }
    if (opt.head) { k.box('metal', 0, h + 0.02, 0, len, 0.26, 0.05, opt.c || '#3f6b62', { b: 0.01 }); const s = plate('head' + opt.head, 380, 60, opt.c || '#3f6b62', [[opt.head, 35, 36, '#fff']]); for (const q of [0, Math.PI]) k.panel('atlas', 0, h + 0.05, q ? -0.028 : 0.028, 1.3, 0.2, q, s); }
    k.solid(0, 0, 0, len + 0.08, h, D, { ray: false }); for (const q of [-1, 1]) k.solid(q * (len / 2 + 0.02), 0, 0, 0.04, h, D); k.solid(0, 0, opt.one ? -D / 2 + 0.03 : 0, len, h, 0.04);
    let ti = 0;
    for (const s of sides) for (let l = 0; l < L; l++) {
      const y = 0.14 + l * (h - 0.1) / L, dp = opt.one ? D - 0.06 : 0.38, zc = opt.one ? 0.03 : s * 0.215;
      if (l) k.box('metal', 0, y - 0.025, zc, len, 0.022, dp, '#e3ddd1');
      const ez = opt.one ? D / 2 + 0.006 : s * 0.41; k.box('metal', 0, y - 0.045, ez, len, 0.045, 0.012, '#f1ece2');
      const n = opt.n || 2, sw = len / n;
      for (let i = 0; i < n; i++) {
        const t = types[ti++ % types.length], P = PRODUCTS[t], s0 = P.w + 0.028, m = Math.min(opt.max || 8, Math.floor((sw - 0.1) / s0)), step = Math.min(s0 * 1.5, (sw - 0.1) / m), x0 = -len / 2 + sw * (i + 0.5);
        for (let j = 0; j < m; j++) for (let r = 0; r < (opt.rows || 2); r++) p.item(t, x0 + (j - (m - 1) / 2) * step, y, ez - s * ((opt.rows === 1 ? 0.17 : 0.09) + r * 0.13), s > 0 ? 0 : Math.PI, r === 0, (j * 7 + r * 3 + l) % 5 * 0.03 - 0.06);
        const tag = plate('tag' + t, 150, 56, '#fdf6df', [[P.p.toFixed(2).replace('.', ',') + ' €', 21, 32, '#b3261a', 800], [P.n, 45, 14, '#333', 600]]);
        k.panel('atlas', x0, y - 0.052, ez + s * 0.009, 0.17, 0.062, s > 0 ? 0 : Math.PI, tag);
      }
    }
    opt.fn?.(k, p, { x0: -len / 2, x1: len / 2, y0: 0, y1: h, z0: -D / 2, z1: D / 2 });
  }, { in: 1, keep: 1 });
}
function fridge(ctx, x, z, ry, types, w = 1.9, fn) {
  return ctx.meuble('Vitrine réfrigérée', x, ctx.y, z, ry, (k, p) => {
    const D = [];
    k.box('metal', 0, 0, -0.33, w, 2.15, 0.06, '#e8e6e0'); for (const q of [-1, 1]) k.box('metal', q * (w / 2 - 0.03), 0, 0, 0.06, 2.15, 0.7, '#3b4a52', { b: 0.012 });
    k.box('metal', 0, 0, 0, w, 0.24, 0.7, '#3b4a52', { b: 0.012 }); k.box('metal', 0, 1.9, 0, w, 0.27, 0.7, '#3b4a52', { b: 0.012 });
    const s = plate('frais', 380, 56, '#2f7fae', [['BOISSONS FRAÎCHES', 30, 40, '#fff']]); k.panel('atlasGlow', 0, 1.93, 0.352, w * 0.8, 0.2, 0, s, '#aab');
    k.box('glow', 0, 1.88, 0.24, w - 0.14, 0.02, 0.05, '#e9f6ff');
    k.solid(0, 0, 0, w, 2.1, 0.72, { ray: false });
    for (let l = 0; l < 4; l++) {
      const y = 0.26 + l * 0.41; k.box('steel', 0, y - 0.02, 0, w - 0.12, 0.014, 0.6, '#ccc'); const t = types[l % types.length], P = PRODUCTS[t], st = P.w + 0.025, m = Math.floor((w - 0.22) / st);
      for (let j = 0; j < m; j++) for (let r = 0; r < 2; r++) { const u = (j - (m - 1) / 2) * st; p.item(t, u, y, 0.2 - r * 0.14, 0, r === 0, 0, () => D[u < 0 ? 0 : 1].t < 0.45); }
      k.panel('atlas', 0, y - 0.06, 0.312, 0.17, 0.062, 0, plate('tag' + t, 150, 56, '#fdf6df', [[P.p.toFixed(2).replace('.', ',') + ' €', 21, 32, '#b3261a', 800], [P.n, 45, 14, '#333', 600]]));
    }
    for (let i = 0; i < 8; i++) k.box('flat', 0, 0.05 + i * 0.02, 0.3515, w - 0.2, 0.009, 0.004, '#1d262b');
    [-1, 1].forEach((s, i) => { const W = w / 2 - 0.02, X = s * (w / 2 - 0.01) - s * W / 2; D[i] = p.part({ l: 'la vitrine', at: [s * (w / 2 - 0.01), 0, 0.375], ax: 'y', max: s * 1.75 }, L => { for (const y of [0.24, 1.84]) L.box('metal', X, y, 0.375, W, 0.06, 0.035, '#2c383e', { b: 0.006 }); for (const q of [-1, 1]) L.box('metal', X + q * (W / 2 - 0.02), 0.3, 0.375, 0.04, 1.54, 0.035, '#2c383e', { b: 0.006 }); L.box('verre', X, 0.3, 0.375, W - 0.08, 1.54, 0.01, '#bcd2d6'); const hx = X - s * (W / 2 - 0.06); L.cyl('steel', hx, 0.74, 0.42, 0.011, 0.011, 0.6, 8, '#ddd'); for (const y of [0.78, 1.28]) L.box('steel', hx, y, 0.4, 0.02, 0.02, 0.04, '#ddd'); }); });
    fn?.(k, p, { x0: -w / 2, x1: w / 2, y0: 0, y1: 2.1, z0: -0.36, z1: 0.36 });
  }, { in: 1, keep: 1 });
}

const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function screen(ctx, w, h, pw, ph, draw, k = 1.25) {
  const c = document.createElement('canvas'), t = new THREE.CanvasTexture(c); let s = taille(c, pw, ph); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(k, k, k) }));
  const g = c.getContext('2d'); m.userData = { w, h, pw, ph, redraw: a => { g.save(); g.scale(s, s); draw(g, pw, ph, a); g.restore(); t.needsUpdate = true; }, net: o => { const v = taille(c, pw, ph, o); if (v === s) return; s = v; t.dispose(); m.userData.redraw(); } };
  return m;
}
const SEG = [0x77, 0x24, 0x5D, 0x6D, 0x2E, 0x6B, 0x7B, 0x25, 0x7F, 0x6F];
function seg7(g, str, x, y, h, on, off) {
  const w = h * 0.52, t = h * 0.11;
  for (const ch of str) {
    if (ch === ',') { g.fillStyle = on; g.fillRect(x - h * 0.02, y + h - t, t, t); x += h * 0.16; continue; }
    const b = ch === ' ' ? 0 : SEG[+ch];
    [[t, 0, w - 2 * t, t], [0, t, t, h / 2 - 1.3 * t], [w - t, t, t, h / 2 - 1.3 * t], [t, h / 2 - t / 2, w - 2 * t, t], [0, h / 2 + 0.3 * t, t, h / 2 - 1.3 * t], [w - t, h / 2 + 0.3 * t, t, h / 2 - 1.3 * t], [t, h - t, w - 2 * t, t]].forEach((r, i) => { g.fillStyle = b >> i & 1 ? on : off; g.fillRect(x + r[0], y + r[1], r[2], r[3]); });
    x += w + h * 0.16;
  }
}

function register(ctx, x, y, z, ry) {
  const k = ctx.kit;
  k.inside(() => k.at(x, y, z, ry, () => {
    k.box('metal', 0, 0, 0, 0.42, 0.12, 0.42, '#3a3936', { b: 0.015 }); k.box('steel', 0, 0.02, 0.213, 0.36, 0.07, 0.01, '#aaa'); k.box('metal', 0, 0.12, -0.02, 0.36, 0.05, 0.3, '#4a4844', { b: 0.012 });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) k.box('flat', -0.12 + j * 0.05, 0.165, 0.02 + i * 0.036, 0.036, 0.014, 0.025, i === 3 && j > 2 ? '#3f8f5a' : j === 4 ? '#c0452f' : '#d9d4c8', { b: 0.003 });
    k.box('metal', 0, 0.17, -0.12, 0.05, 0.2, 0.04, '#333'); k.box('metal', 0, 0.3, -0.12, 0.36, 0.24, 0.05, '#2e2d2b', { b: 0.012 });
    k.box('metal', 0.32, 0, 0.1, 0.1, 0.05, 0.17, '#2c2c30', { b: 0.012 }); k.box('glow', 0.32, 0.051, 0.06, 0.07, 0.003, 0.05, '#4d9a86');
  }));
}

function vehicle(k, x, y, z, ry, c, cover = '#24211f') {
  k.at(x, y, z, ry, () => {
    const S = new THREE.Shape(); S.moveTo(-2.32, 0.4); for (const cx of [-1.45, 1.5]) { S.lineTo(cx - 0.43, 0.4); S.absarc(cx, 0.4, 0.43, Math.PI, 0, true); } S.lineTo(2.32, 0.4); for (const q of [[2.4, 0.62], [2.36, 0.88], [2.22, 0.97], [1.05, 1.05], [-0.55, 1.03], [-2.36, 1.03], [-2.4, 0.5]]) S.lineTo(...q);
    k.geo('gloss', new THREE.ExtrudeGeometry(S, { depth: 1.68, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.06, bevelSegments: 3, curveSegments: 14 }), c, { z: -0.84 });
    const cab = new THREE.Shape([[-0.62, 1.0], [-0.5, 1.68], [-0.42, 1.74], [0.36, 1.74], [0.46, 1.69], [1.1, 1.02]].map(a => new THREE.Vector2(...a)));
    k.geo('gloss', new THREE.ExtrudeGeometry(cab, { depth: 1.42, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.05, bevelSegments: 2 }), c, { z: -0.71 });
    const gw = '#1b2426';
    for (const s of [-1, 1]) {
      const zz = s * 0.768, f = a => s > 0 ? a : a.reverse();
      k.quad('gloss', f([[-0.47, 1.1, zz], [0.12, 1.1, zz], [0.12, 1.63, zz], [-0.4, 1.63, zz]]), gw); k.quad('gloss', f([[0.2, 1.1, zz], [0.93, 1.1, zz], [0.42, 1.63, zz], [0.2, 1.63, zz]]), gw);
      k.box('flat', 0.16, 0.5, s * 0.903, 0.012, 0.52, 0.006, '#17130f'); k.box('flat', -0.56, 0.5, s * 0.903, 0.012, 0.5, 0.006, '#17130f'); k.box('steel', -0.36, 0.86, s * 0.915, 0.14, 0.025, 0.025, '#ccc', { b: 0.006 });
      k.box('flat', 0.95, 1.12, s * 0.98, 0.09, 0.16, 0.2, '#1f1d1b', { b: 0.03 }); k.box('flat', 0, 0.42, s * 0.89, 4.6, 0.09, 0.03, '#2a2622');
      k.box('glow', 2.43, 0.68, s * 0.66, 0.05, 0.16, 0.26, '#6b6354', { b: 0.02 }); k.box('gloss', 2.42, 0.64, s * 0.66, 0.05, 0.24, 0.34, '#2a2a28', { b: 0.02 }); k.box('gloss', -2.41, 0.62, s * 0.76, 0.03, 0.32, 0.13, '#8f1712', { b: 0.01 });
      for (const cx of [-1.45, 1.5]) { const o = { rx: Math.PI / 2, y: 0.36 }; k.cyl('flat', cx, 0, s * 0.8, 0.36, 0.36, 0.23, 24, '#1a1816', o); k.cyl('steel', cx, 0, s * 0.905, 0.21, 0.2, 0.04, 18, '#b9b4aa', o); k.cyl('flat', cx, 0, s * 0.925, 0.06, 0.05, 0.03, 10, '#444', o); for (let i = 0; i < 5; i++) { const a = i * 1.257; k.cyl('flat', cx + Math.cos(a) * 0.13, 0, s * 0.924, 0.03, 0.03, 0.008, 8, '#2b2825', { rx: Math.PI / 2, y: 0.36 + Math.sin(a) * 0.13 }); } k.cyl('flat', cx, 0, s * 0.6, 0.42, 0.42, 0.12, 14, '#0e0d0c', { rx: Math.PI / 2, y: 0.4 }); }
    }
    k.quad('gloss', [[1.045, 1.115, 0.66], [1.045, 1.115, -0.66], [0.495, 1.68, -0.62], [0.495, 1.68, 0.62]], gw); k.quad('gloss', [[-0.633, 1.14, -0.6], [-0.633, 1.14, 0.6], [-0.553, 1.62, 0.56], [-0.553, 1.62, -0.56]], gw);
    k.box('flat', -1.5, 1.05, 0, 1.68, 0.045, 1.6, cover, { b: 0.015 }); for (let i = 0; i < 5; i++) k.box('flat', -2.2 + i * 0.35, 1.09, 0, 0.03, 0.012, 1.56, '#38332f');
    k.box('flat', 2.42, 0.58, 0, 0.06, 0.28, 0.92, '#1c1b1a', { b: 0.02 }); for (let i = 0; i < 4; i++) k.box('steel', 2.455, 0.62 + i * 0.06, 0, 0.015, 0.018, 0.86, '#aaa');
    k.box('steel', 2.47, 0.36, 0, 0.12, 0.16, 1.78, '#b5b0a6', { b: 0.03 }); k.box('steel', -2.46, 0.4, 0, 0.12, 0.15, 1.74, '#b5b0a6', { b: 0.03 });
    const pl = plate('imma', 160, 40, '#f4f0e2', [['SR-207-VE', 21, 30, '#20242a']]); k.panel('atlas', 2.535, 0.39, 0, 0.4, 0.1, Math.PI / 2, pl); k.panel('atlas', -2.525, 0.43, 0, 0.4, 0.1, -Math.PI / 2, pl);
    k.box('flat', 0, 0.26, 0, 4.0, 0.16, 1.2, '#14110f');
    k.solid(0, 0, 0, 4.9, 1.05, 1.86); k.solid(0.1, 1, 0, 1.3, 0.75, 1.5);
    k.quad('ao', [[-2.6, 0.03, 1.1], [2.6, 0.03, 1.1], [2.2, 0.03, 0], [-2.2, 0.03, 0]], '#0c0805', { a: [0, 0, 0.8, 0.8] }); k.quad('ao', [[2.6, 0.03, -1.1], [-2.6, 0.03, -1.1], [-2.2, 0.03, 0], [2.2, 0.03, 0]], '#0c0805', { a: [0, 0, 0.8, 0.8] });
  });
}

function pump(k, x, y, z, num) {
  k.at(x, y, z, 0, () => {
    k.box('metal', 0, 0, 0, 0.46, 0.82, 0.86, '#c84a2e', { b: 0.03 }); k.box('metal', 0, 0.82, 0, 0.42, 0.06, 0.82, '#3b3733'); k.box('metal', 0, 0.88, 0, 0.48, 0.74, 0.88, '#f0eadc', { b: 0.03 }); k.box('metal', 0, 1.62, 0, 0.4, 0.05, 0.8, '#3b3733'); k.box('metal', 0, 1.67, 0, 0.5, 0.24, 0.92, '#c84a2e', { b: 0.03 });
    const s = plate('pmp' + num, 200, 60, '#c84a2e', [['POMPE ' + num, 32, 46, '#fff6df', 800]]), f = plate('sp95', 200, 60, '#2f6b45', [['SP95', 32, 48, '#fff', 800]]), c = plate('cons', 220, 90, '#f0eadc', [['1. Décrocher le pistolet', 18, 19, '#333', 600], ['2. Insérer dans le réservoir', 44, 19, '#333', 600], ['3. Raccrocher, payer en caisse', 70, 19, '#333', 600]]);
    for (const q of [-1, 1]) {
      const r = q * Math.PI / 2; k.panel('atlas', q * 0.253, 1.7, 0, 0.6, 0.18, r, s); k.panel('atlas', q * 0.236, 0.6, 0, 0.5, 0.15, r, f); k.panel('atlas', q * 0.243, 0.9, 0, 0.52, 0.2, r, c);
      k.box('flat', q * 0.235, 1.15, 0, 0.03, 0.42, 0.68, '#171614', { b: 0.012 }); for (let i = 0; i < 6; i++) k.box('flat', q * 0.232, 0.12 + i * 0.05, 0, 0.01, 0.018, 0.6, '#7d2c1b');
      k.solid(0, 0, 0, 0.5, 1.9, 0.9);
    }
    k.box('flat', 0, 0.58, -0.45, 0.16, 0.4, 0.08, '#211f1d', { b: 0.02 }); k.cyl('steel', 0, 1.5, -0.4, 0.03, 0.03, 0.5, 8, '#aaa', { rx: -0.6 });
  });
}
function nozzle() {
  const k = new Kit(), a = '#1d1c1b';
  k.box('flat', 0, -0.045, 0, 0.05, 0.075, 0.2, '#2f6b45', { b: 0.018 }); k.cyl('steel', 0, 0, 0, 0.014, 0.012, 0.17, 10, '#ccc', { rx: Math.PI / 2, y: 0, z: -0.17 }); k.cyl('steel', 0, 0, 0, 0.012, 0.011, 0.09, 10, '#ccc', { rx: Math.PI / 2 - 0.55, y: -0.02, z: -0.29 });
  k.box('flat', 0, -0.14, 0.13, 0.036, 0.04, 0.17, a, { rx: -0.75, b: 0.014 }); k.box('steel', 0, -0.13, 0.05, 0.014, 0.014, 0.15, '#bbb', { rx: -0.35 }); k.geo('flat', new THREE.TorusGeometry(0.07, 0.007, 6, 14, Math.PI), a, { ry: Math.PI / 2, rz: Math.PI, y: -0.07, z: 0.06 });
  k.cyl('flat', 0, 0, 0, 0.022, 0.022, 0.07, 10, a, { rx: 0.75, y: -0.19, z: 0.195 }); return k.group();
}
class Hose {
  constructor(scene, mat) {
    this.n = 22; this.r = 7; const g = new THREE.BufferGeometry(), c = this.n * this.r, I = [];
    this.p = new Float32Array(c * 3); this.nn = new Float32Array(c * 3); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.nn, 3));
    for (let i = 0; i < this.n - 1; i++) for (let j = 0; j < this.r; j++) { const a = i * this.r + j, b = i * this.r + (j + 1) % this.r; I.push(a, a + this.r, b, b, a + this.r, b + this.r); }
    g.setIndex(I); this.m = new THREE.Mesh(g, mat); this.m.frustumCulled = false; this.m.castShadow = true; scene.add(this.m);
  }
  set(a, b, len, floor) {
    const d = a.distanceTo(b), sag = Math.sqrt(Math.max(0, len * len - d * d)) * 0.62, P = new THREE.Vector3(), Pp = new THREE.Vector3(), t = new THREE.Vector3(), s = new THREE.Vector3(), u = new THREE.Vector3(), at = (e, o) => { o.lerpVectors(a, b, e); o.y = Math.max(floor + 0.025, o.y - sag * 4 * e * (1 - e) * 0.5); return o; };
    for (let i = 0; i < this.n; i++) {
      const e = i / (this.n - 1); at(e, P); at(Math.min(1, e + 0.02), t); at(Math.max(0, e - 0.02), Pp); t.sub(Pp).normalize(); s.set(-t.z, 0, t.x); if (s.lengthSq() < 1e-4) s.set(1, 0, 0); s.normalize(); u.crossVectors(s, t);
      for (let j = 0; j < this.r; j++) { const q = j / this.r * Math.PI * 2, c = Math.cos(q), n = Math.sin(q), k = (i * this.r + j) * 3; for (const [o, ax] of [[0, 'x'], [1, 'y'], [2, 'z']]) { const v = s[ax] * c + u[ax] * n; this.nn[k + o] = v; this.p[k + o] = P[ax] + v * 0.019; } }
    }
    this.m.geometry.attributes.position.needsUpdate = this.m.geometry.attributes.normal.needsUpdate = true;
  }
}

const euro = v => v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const r2$1 = v => Math.round(v * 100) / 100;
class Economy {
  constructor(cfg, prices, etat) {
    this.prices = prices; this.fn = []; this.baskets = {};
    this.s = { money: cfg.start.money, job: 'aucune', fuelDue: {}, inv: {}, log: [], done: 0 };
    if (etat) Object.assign(this.s, etat);
  }
  on(f) { this.fn.push(f); }
  garder() { this.ecrire?.(); }
  emit() { for (const f of this.fn) f(this); this.ecrire?.(); }
  basket(l) { return this.baskets[l] ||= []; }
  move(v, n) { this.s.money = r2$1(this.s.money + v); this.s.log.unshift({ v, n }); this.s.log.length = Math.min(this.s.log.length, 6); this.emit(); }
  fuel(l, v) { this.s.fuelDue[l] = r2$1((this.s.fuelDue[l] || 0) + v); this.emit(); }
  room() { return this.s.money - Object.values(this.s.fuelDue).reduce((a, b) => a + b, 0); }
  add(it) { this.basket(it.lot).push(it); this.emit(); }
  drop(l) { const b = this.basket(l); this.baskets[l] = []; this.emit(); return b; }
  setJob(j) { this.s.job = j; this.emit(); }
}

const G = 9.81, SUB = 1 / 120, T = new Float64Array(3), U = new Float64Array(3), clamp$3 = (v, a, b) => v < a ? a : v > b ? b : v;
const rot = (q, x, y, z, o = T) => { const tx = 2 * (q.y * z - q.z * y), ty = 2 * (q.z * x - q.x * z), tz = 2 * (q.x * y - q.y * x); o[0] = x + q.w * tx + q.y * tz - q.z * ty; o[1] = y + q.w * ty + q.z * tx - q.x * tz; o[2] = z + q.w * tz + q.x * ty - q.y * tx; return o; };
const irot = (q, x, y, z, o = T) => { const tx = 2 * (-q.y * z + q.z * y), ty = 2 * (-q.z * x + q.x * z), tz = 2 * (-q.x * y + q.y * x); o[0] = x + q.w * tx - q.y * tz + q.z * ty; o[1] = y + q.w * ty - q.z * tx + q.x * tz; o[2] = z + q.w * tz - q.x * ty + q.y * tx; return o; };

function shape(o) {
  const g = o.g, P = g.parent, s = [g.position.clone(), g.quaternion.clone(), g.scale.clone()]; P?.remove(g); g.position.set(0, 0, 0); g.quaternion.identity(); g.scale.set(1, 1, 1); g.updateMatrixWorld(true); const B = new THREE.Box3().setFromObject(g), h = B.getSize(new THREE.Vector3()).multiplyScalar(0.5).max(new THREE.Vector3(0.0035, 0.0035, 0.0035)), c = B.getCenter(new THREE.Vector3()); if (o.core) { const [r, y] = o.core; h.set(r, y / 2, r); c.set(0, B.min.y + y / 2, 0); } g.position.copy(s[0]); g.quaternion.copy(s[1]); g.scale.copy(s[2]); P?.add(g);
  const n = [h.x, h.y, h.z].map(e => Math.min(16, Math.max(1, Math.ceil(e * 2 / 0.18)))), pts = []; for (let i = 0; i <= n[0]; i++) for (let j = 0; j <= n[1]; j++) for (let k = 0; k <= n[2]; k++) if (i % n[0] === 0 || j % n[1] === 0 || k % n[2] === 0) pts.push([(i / n[0] * 2 - 1) * h.x, (j / n[1] * 2 - 1) * h.y, (k / n[2] * 2 - 1) * h.z]);
  Object.assign(o, { h, c, pts, R: h.length(), im: 1 / clamp$3(h.x * h.y * h.z * 8 * 160, 0.3, 60), p: new THREE.Vector3(), q: new THREE.Quaternion(), v: [0, 0, 0], w: [0, 0, 0], sleep: true, car: false, idle: 0, skip: new Set(), near: null }); const m = 3 * o.im; o.ii = [m / (h.y * h.y + h.z * h.z), m / (h.x * h.x + h.z * h.z), m / (h.x * h.x + h.y * h.y)]; return o;
}

function inBox(b, X, Y, Z, out) {
  if (X <= b.x0 || X >= b.x1 || Y <= b.y0 || Y >= b.y1 || Z <= b.z0 || Z >= b.z1) return 0; const up = b.y1 - Y; if (b.top) { if (up > 0.13) return 0; out[0] = 0; out[1] = 1; out[2] = 0; return up; }
  let d = up * 0.6, r = up; out[0] = 0; out[1] = 1; out[2] = 0; const t = (e, x, y, z) => { if (e < d) { d = r = e; out[0] = x; out[1] = y; out[2] = z; } }; t(X - b.x0, -1, 0, 0); t(b.x1 - X, 1, 0, 0); t(Z - b.z0, 0, 0, -1); t(b.z1 - Z, 0, 0, 1); t(Y - b.y0, 0, -1, 0); return r;
}
const toZone = (z, x, w) => { const dx = x - z.x, dz = w - z.z; return [dx * z.cos - dz * z.sin, dx * z.sin + dz * z.cos]; };
const hitPoint = (b, x, y, z, out) => { if (!b.zn) return inBox(b, x, y, z, out); const [a, c] = toZone(b.zn, x, z), d = inBox(b, a, y, c, out); if (d) { const nx = out[0], nz = out[2]; out[0] = nx * b.zn.cos + nz * b.zn.sin; out[2] = -nx * b.zn.sin + nz * b.zn.cos; } return d; };
const obb = (o, x, y, z, out) => { irot(o.q, x - o.p.x, y - o.p.y, z - o.p.z, U); const a = o.h.x - Math.abs(U[0]), b = o.h.y - Math.abs(U[1]), c = o.h.z - Math.abs(U[2]); if (a <= 0 || b <= 0 || c <= 0) return 0; const m = Math.min(a, b, c), s = [0, 0, 0], i = m === a ? 0 : m === b ? 1 : 2; s[i] = Math.sign(U[i]) || 1; rot(o.q, ...s, out); return m; };
const reach = (b, o, p, m = 0.02) => { let x = p.x, z = p.z; if (b.zn) [x, z] = toZone(b.zn, x, z); const r = o.R + m; return x > b.x0 - r && x < b.x1 + r && p.y > b.y0 - r && p.y < b.y1 + r && z > b.z0 - r && z < b.z1 + r; };

function solve(o, dt, f, boxes, plane, others, hit) {
  const { v, w, p, q, im, ii } = o; for (let i = 0; i < 3; i++) v[i] += f[i] * dt; const C = [], n = [0, 0, 0]; let solid = false, ground = false;
  const add = (rx, ry, rz, d, mu, e, vx, vy, vz, tp) => {
    const nx = n[0], ny = n[1], nz = n[2]; irot(q, ry * nz - rz * ny, rz * nx - rx * nz, rx * ny - ry * nx, U); const a = rot(q, U[0] * ii[0], U[1] * ii[1], U[2] * ii[2], [0, 0, 0]), K = im + (a[1] * rz - a[2] * ry) * nx + (a[2] * rx - a[0] * rz) * ny + (a[0] * ry - a[1] * rx) * nz;
    const vn = (v[0] + w[1] * rz - w[2] * ry - vx) * nx + (v[1] + w[2] * rx - w[0] * rz - vy) * ny + (v[2] + w[0] * ry - w[1] * rx - vz) * nz; if (vn < -0.9) hit(o, -vn, tp); C.push([rx, ry, rz, nx, ny, nz, K, clamp$3((d - 0.004) * 0.2 / dt, 0, 1.1) + (vn < -0.8 ? -vn * e : 0), mu, vx, vy, vz, 0, 0, 0, 0]);
  };
  const bx = boxes.filter(b => (!b.on || b.on()) && !o.skip.has(b) && reach(b, o, p));
  for (const s of o.pts) { rot(q, s[0], s[1], s[2], T); const rx = T[0], ry = T[1], rz = T[2], x = p.x + rx, y = p.y + ry, z = p.z + rz; for (const b of bx) { const d = hitPoint(b, x, y, z, n); if (d) { add(rx, ry, rz, d, b.mu ?? 0.6, 0.12, 0, 0, 0, 1); solid = true; if (n[1] > 0.7) o.mu = b.mu ?? 0.6; } } if (plane) { const d = (plane.x - x) * plane.nx + (plane.y - y) * plane.ny + (plane.z - z) * plane.nz; if (d > 0) { n[0] = plane.nx; n[1] = plane.ny; n[2] = plane.nz; add(rx, ry, rz, Math.min(d, 0.4), plane.mu, plane.e, plane.vx, plane.vy, plane.vz, 2); ground = true; } } }
  for (const b of others) {
    if (b === o) continue; const dx = b.p.x - p.x, dy = b.p.y - p.y, dz = b.p.z - p.z, r = b.R + o.R; if (dx * dx + dy * dy + dz * dz > r * r) continue; const V = (x, y, z) => { const a = x - b.p.x, c = y - b.p.y, e = z - b.p.z; return b.sleep ? [0, 0, 0] : [b.v[0] + b.w[1] * e - b.w[2] * c, b.v[1] + b.w[2] * a - b.w[0] * e, b.v[2] + b.w[0] * c - b.w[1] * a]; }; let k = 0;
    for (const s of o.pts) { rot(q, s[0], s[1], s[2], T); const rx = T[0], ry = T[1], rz = T[2], d = obb(b, p.x + rx, p.y + ry, p.z + rz, n); if (d) { add(rx, ry, rz, Math.min(d, 0.06), 0.55, 0.05, ...V(p.x + rx, p.y + ry, p.z + rz), 1); k++; } }
    for (const s of b.pts) { rot(b.q, s[0], s[1], s[2], T); const x = b.p.x + T[0], y = b.p.y + T[1], z = b.p.z + T[2], d = obb(o, x, y, z, n); if (d) { n[0] = -n[0]; n[1] = -n[1]; n[2] = -n[2]; add(x - p.x, y - p.y, z - p.z, Math.min(d, 0.06), 0.55, 0.05, ...V(x, y, z), 1); k++; } }
    if (k) { solid = solid || b.held !== false; if (b.sleep && Math.hypot(...v) > 0.45) b.wake = true; }
  }
  let L = C; if (C.length > 26) { const s = C.length / 26; L = Array.from({ length: 26 }, (_, i) => C[i * s | 0]); }
  const imp = (c, x, y, z) => { v[0] += x * im; v[1] += y * im; v[2] += z * im; irot(q, c[1] * z - c[2] * y, c[2] * x - c[0] * z, c[0] * y - c[1] * x, U); rot(q, U[0] * ii[0], U[1] * ii[1], U[2] * ii[2], T); w[0] += T[0]; w[1] += T[1]; w[2] += T[2]; };
  for (let it = 0; it < 6; it++) for (const c of L) {
    let a = v[0] + w[1] * c[2] - w[2] * c[1] - c[9], b = v[1] + w[2] * c[0] - w[0] * c[2] - c[10], d = v[2] + w[0] * c[1] - w[1] * c[0] - c[11]; let vn = a * c[3] + b * c[4] + d * c[5]; const j0 = c[12], j = Math.max(0, j0 + (c[7] - vn) / c[6]); c[12] = j; imp(c, c[3] * (j - j0), c[4] * (j - j0), c[5] * (j - j0));
    a = v[0] + w[1] * c[2] - w[2] * c[1] - c[9]; b = v[1] + w[2] * c[0] - w[0] * c[2] - c[10]; d = v[2] + w[0] * c[1] - w[1] * c[0] - c[11]; vn = a * c[3] + b * c[4] + d * c[5]; a -= vn * c[3]; b -= vn * c[4]; d -= vn * c[5]; const vt = Math.hypot(a, b, d); if (vt > 1e-6 || c[13] || c[14] || c[15]) { const e = 0.55 / c[6]; let X = c[13] - a * e, Y = c[14] - b * e, Z = c[15] - d * e; const m = Math.hypot(X, Y, Z), M = c[8] * j; if (m > M) { const r = M / m; X *= r; Y *= r; Z *= r; } imp(c, X - c[13], Y - c[14], Z - c[15]); c[13] = X; c[14] = Y; c[15] = Z; }
  }
  const dl = Math.exp(-0.12 * dt), da = Math.exp(-(ground || solid ? 2.4 : 0.25) * dt); for (let i = 0; i < 3; i++) { v[i] = clamp$3(v[i] * dl, -40, 40); w[i] = clamp$3(w[i] * da, -16, 16); }
  p.x += v[0] * dt; p.y += v[1] * dt; p.z += v[2] * dt; const hx = w[0] * dt / 2, hy = w[1] * dt / 2, hz = w[2] * dt / 2, { x, y, z, w: W } = q; q.set(x + hx * W + hy * z - hz * y, y + hy * W + hz * x - hx * z, z + hz * W + hx * y - hy * x, W - hx * x - hy * y - hz * z).normalize(); return { solid, ground };
}

const r2 = v => Math.round(v * 100) / 100, price = t => PRODUCTS[t].p;
const CARTONS = { cBoisson: ['soda', 'lait', 'eau'], cSnack: ['chips', 'biscuit', 'cereale', 'tomate', 'pates', 'cafe'], cHuile: ['huile', 'refroid', 'lave'], packEau: ['eau'] };
const TANKS = { sp: 10000, ga: 8000 };

class Shopping {
  constructor(game) { this.game = game; const E = game.eco; E.due = l => this.due(l); E.sum = l => this.taken(l); }
  ctx(l) { return this.game.ctxs.find(c => c.lot.id === l); }
  objs(l) { return (this.game.cargo?.items || []).filter(o => o.unpaid?.lot === l); }
  local(o, l) { const z = this.ctx(l)?.zone; return z ? toZone(z, o.p.x, o.p.z) : [1e9, 0]; }
  inside(o, l, b, P) { if (o.st !== 'on' || o.car) return false; const [x, z] = P ? toZone(P.zone, o.p.x, o.p.z) : this.local(o, l); if (P) return x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && o.p.y > P.y + b.y0 && o.p.y < P.y + b.y1; return x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && o.p.y > b.y0 && o.p.y < b.y1; }
  desk(T, key) { return (this.game.cargo?.items || []).filter(o => (key === 'paid' ? o.paid === T.lot && !o.cup : o.unpaid?.lot === T.lot) && this.inside(o, T.lot, T.desk, T.P)); }
  due(l) { const T = this.ctx(l)?.till; return r2((T ? this.desk(T).reduce((s, o) => s + price(o.t), 0) : 0) + (this.game.eco.s.fuelDue[l] || 0)); }
  taken(l) { return r2(this.game.eco.basket(l).reduce((s, i) => s + price(i.t), 0) + this.objs(l).reduce((s, o) => s + price(o.t), 0)); }

  take(it) {
    const g = this.game, C = g.cargo; if (C.held?.cup) return g.toast('Posez d’abord votre gobelet.'); if (C.held?.unpaid) this.stow(); else if (g.hand.busy()) return g.toast('Vos mains sont déjà prises.');
    it.show(false); C.hold(C.spawn(it.t, { unpaid: it })); g.audio.grab(); g.eco.emit(); if (!this.told) { this.told = 1; g.toast('Posez vos articles sur le comptoir, ou touchez le sac pour en prendre plusieurs.'); }
  }
  stow() { const C = this.game.cargo, o = C.held, it = o.unpaid; C.remove(o); this.game.eco.add(it); }
  put(T, it) {
    const g = this.game, C = g.cargo, z = T.P.zone, Y = T.P.y, o = C.held?.unpaid === it ? C.release() : C.spawn(it.t, { unpaid: it }), busy = C.items.filter(a => a !== o && this.inside(a, T.lot, T.desk, T.P)), far = s => Math.min(9, ...busy.map(a => { const [x, w] = toZone(z, a.p.x, a.p.z); return Math.hypot(x - s[0], w - s[1]) - Math.min(a.h.x, a.h.z); })), s = [...T.spots].sort((a, b) => far(b) - far(a))[0], up = Math.max(0, ...busy.map(a => { const [x, w] = toZone(z, a.p.x, a.p.z); return Math.hypot(x - s[0], w - s[1]) < Math.min(a.h.x, a.h.z) + Math.min(o.h.x, o.h.z) ? a.p.y + a.h.y - Y - T.desk.y : 0; }));
    C.set(o, false, new THREE.Vector3(z.x + s[0] * z.cos + s[1] * z.sin, Y + T.desk.y + up + o.h.y + 0.004, z.z - s[0] * z.sin + s[1] * z.cos), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), z.rot + (T.ry || 0)));
  }
  label(T) {
    const g = this.game, H = g.cargo?.held, b = g.eco.basket(T.lot).length; if (H?.unpaid?.lot === T.lot) return `Poser au comptoir : ${H.n}`; if (H) return null; if (b) return `Poser le panier au comptoir (${b})`;
    const d = this.due(T.lot), p = this.desk(T, 'paid').length; return d ? `Payer ${euro(d)}` : p ? `Ranger les achats dans le sac (${p})` : this.objs(T.lot).length ? 'Posez vos articles sur le comptoir' : 'Rien à payer';
  }
  use(T) {
    const g = this.game, C = g.cargo, H = C.held, b = g.eco.basket(T.lot); if (H?.unpaid?.lot === T.lot) { this.put(T, H.unpaid); g.audio.beep(); return g.eco.emit(); }
    if (b.length) { for (const it of g.eco.drop(T.lot)) this.put(T, it); g.audio.beep(); return g.eco.emit(); }
    if (this.due(T.lot)) return this.pay(T); const P = this.desk(T, 'paid'); if (!P.length) return g.audio.beep(false); for (const o of P) { g.eco.s.inv[o.t] = (g.eco.s.inv[o.t] || 0) + 1; C.remove(o); } g.audio.grab(); g.eco.emit(); C.sync();
  }
  pay(T, fuelOnly) {
    const g = this.game, S = g.eco.s, L = fuelOnly ? [] : this.desk(T), f = S.fuelDue[T.lot] || 0, goods = r2(L.reduce((s, o) => s + price(o.t), 0)), d = r2(goods + f); if (!d) return g.audio.beep(false);
    if (d > S.money) { g.audio.beep(false); return g.toast('Solde insuffisant : la mairie propose des missions.'); } const st = T.lot === 'station';
    for (const o of L) { const it = o.unpaid; o.unpaid = null; o.paid = T.lot; it.sold = true; setTimeout(() => { if (it.sold) { it.sold = false; it.show(true); } }, st ? 240000 : 45000); }
    if (st) { const s = this.day(); s.be = r2(s.be + goods); s.bn += L.length; s.fe = r2(s.fe + f); s.cash = r2(s.cash + d); } delete S.fuelDue[T.lot]; g.audio.beep(); T.done = d; g.eco.move(-d, goods && f ? 'Achats et carburant' : f ? 'Carburant' : st ? 'Boutique Mirage' : 'Supérette'); setTimeout(() => { T.done = 0; T.scr.userData.redraw(); }, 4000); g.toast(`Payé ${euro(d)}. Solde : ${euro(S.money)}`);
  }
  leave(T) { const g = this.game, L = this.objs(T.lot), b = g.eco.basket(T.lot); if (!L.length && !b.length) return; for (const o of L) { o.unpaid.show(true); g.cargo.remove(o); } g.eco.drop(T.lot).forEach(i => i.show(true)); g.cargo.sync(); g.audio.beep(false); g.toast('Articles non payés : remis en rayon.'); }

  day() { const S = this.game.eco.s, n = new Date(), d = `${n.getFullYear()}-${n.getMonth() + 1}-${n.getDate()}`; S.st = { cash: 1860, sp: 6240, ga: 4180, fe: 0, fl: 0, be: 0, bn: 0, d, ...S.st }; if (S.st.d !== d) Object.assign(S.st, { d, fe: 0, fl: 0, be: 0, bn: 0 }); return S.st; }
  litres(v) { const s = this.day(); s.fl = r2(s.fl + v); s.sp = Math.max(0, r2(s.sp - v)); }
  cartons() { const c = this.ctx('station'), n = {}; for (const k in CARTONS) n[k] = c.props.reduce((s, P) => s + (P.as === k && !P.gone) + P.kids.filter(q => q.as === k && !q.gone).length, 0) + this.game.cargo.items.filter(o => o.k === k && this.inside(o, 'station', c.store)).length; return n; }
  missing(c, k) { const T = CARTONS[k] || []; return c.its.filter(i => i.sold && T.includes(i.t)); }
  refill(c) { const C = this.game.cargo, o = C.held, L = this.missing(c, o.k); for (const i of L) { i.sold = false; i.show(true); } C.remove(o); C.sync(); this.game.audio.clunk(); this.game.toast(`Rayon réapprovisionné : ${L.length} article${L.length > 1 ? 's' : ''}.`); }
  order() {
    const g = this.game, s = this.day(), C = g.cargo, z = this.ctx('station').zone, K = Object.keys(CARTONS); if (s.cash < 80) return g.toast('Caisse de la station insuffisante.'); if (C.items.filter(o => CARTONS[o.k]).length > 16) return g.toast('Trop de cartons déjà livrés : rangez-les d’abord.');
    s.cash = r2(s.cash - 80); K.forEach((k, i) => { const o = C.spawn(k), x = -1.6 + i * 0.75, w = -18.6; C.set(o, false, new THREE.Vector3(z.x + x * z.cos + w * z.sin, 0.06 + o.h.y, z.z - x * z.sin + w * z.cos), new THREE.Quaternion()); }); g.audio.beep(); g.eco.emit(); g.toast('4 cartons livrés devant la porte arrière.');
  }
}

const DRINKS = { expresso: { n: 'Café', full: 0.6, t: 2.2, jet: '#2c1408' }, allonge: { n: 'Allongé', full: 0.86, t: 2.9, jet: '#54301a' }, cappu: { n: 'Cappuccino', full: 0.9, t: 3, jet: '#3a1d0c', milk: '#efe0c6' } };
const EXTRAS = { couvercle: 1, sucre: 1, touillette: 1 };
const TAKE = { gobelet: 'un gobelet', couvercle: 'un couvercle', sucre: 'un sachet de sucre', touillette: 'une touillette' }, BACK = { gobelet: 'le gobelet', couvercle: 'le couvercle', sucre: 'le sachet', touillette: 'la touillette' };
const HOLD = [0.02, -0.08];
const GRIND = 0.7, clamp$2 = (v, a, b) => Math.min(b, Math.max(a, v)), ease$1 = e => e * e * (3 - 2 * e), V$3 = new THREE.Vector3(), W$2 = new THREE.Vector3(), UP$1 = new THREE.Vector3(0, 1, 0), surf = l => 0.012 + l * 0.078;

class Coffee {
  constructor(game) { this.game = game; this.fx = []; this.P = {}; this.m = null; this.pud = []; this.pi = 0; this.now = 0; this.note = -9; this.cupAct = { label: () => this.word(), use: () => this.apply() }; this.dockAct = { label: () => 'Poser dans le porte-gobelet', use: () => this.dock() }; }
  proto(k) { return this.P[k] ||= productGroup(k); }
  dress(o, u = []) {
    const d = DRINKS[u[0]] ? u[0] : null, L = this.proto('expresso').children[0]; o.cup = { d, look: d, level: d ? u[1] : 0, sugar: u[2] || 0, hasSugar: !!u[2], hasStirrer: !!u[3], hasLid: !!u[4], hot: 0, liq: new THREE.Mesh(L.geometry, L.material), lid: this.proto('couvercle').clone(), stick: this.proto('touillette').clone() }; o.pad = 0.012; o.g.add(o.cup.liq, o.cup.lid, o.cup.stick); this.draw(o); return o;
  }
  draw(o) {
    const c = o.cup, P = c.look && this.proto(c.look).children[0]; o.t = c.d || 'gobelet'; o.n = c.d ? PRODUCTS[c.d].n + (c.hasSugar ? ' sucré' : '') : PRODUCTS.gobelet.n; c.liq.visible = !!P && c.level > 0.01; if (P) c.liq.geometry = P.geometry; const y = surf(c.level), r = (0.029 + y / 0.095 * 0.011) / 0.04; c.liq.position.y = y; c.liq.scale.set(r, 1, r);
    c.lid.visible = c.hasLid; c.lid.position.set(0, 0.089, 0); c.stick.visible = c.hasStirrer && !c.hasLid; c.stick.position.set(0.012, 0.081, 0.004); c.stick.rotation.set(0, 0.5, 1.33);
  }
  empty(o) { Object.assign(o.cup, { d: null, look: null, level: 0, sugar: 0, hasSugar: false, hasStirrer: false, hasLid: false, hot: 0 }); o.unpaid = o.paid = null; this.done(o); }
  done(o) { this.draw(o); const g = this.game; g.cargo.dirty = 1; g.lab = null; g.eco.emit(); }
  pack(o) { const c = o.cup; return [c.d, Math.round(c.level * 100) / 100, c.sugar, +c.hasStirrer, +c.hasLid]; }
  no(t) { this.game.audio.beep(false); this.game.toast(t); }
  run(o, d, f, end) { if (o) o.busy = (o.busy || 0) + 1; this.fx.push({ o, d, t: 0, f, end }); }

  stackLabel(k) { const g = this.game, H = g.cargo?.held; if (!H) return g.hand.busy() ? null : `Prendre ${TAKE[k]}`; if (H.busy) return null; if (H.k === k && !H.cup?.d) return `Remettre ${BACK[k]}`; return k === 'couvercle' && H.cup?.d ? H.cup.hasLid ? 'Retirer le couvercle' : 'Mettre le couvercle' : null; }
  stackUse(k) {
    const g = this.game, C = g.cargo, H = C.held; if (!H) { C.hold(C.spawn(k)); return g.audio.grab(); } if (H.k === k) { C.remove(H); return g.audio.grab(); }
    if (H.cup.hasLid) { H.cup.hasLid = false; g.audio.clip(); return this.done(H); } this.lid(H);
  }
  target() {
    const C = this.game.cargo, H = C.held; this.sel = null; if (H?.cup && !H.busy) return this.holder(C.cast()); if (!H?.extra) return null; const R = C.cast(), wall = Math.min(R.car, R.wt) + 0.08; let b = 2.6;
    for (const o of C.items) { if (!o.cup || o.st !== 'on' || o.busy) continue; const h = C.rayItem(o, R, 0.04); if (h && h.t < b && h.t < wall) { b = h.t; this.sel = o; } } return this.sel && { t: b, act: this.cupAct };
  }
  word() { const k = this.game.cargo.held?.k, c = this.sel?.cup; return !c ? null : k === 'sucre' ? 'Ajouter le sucre' : k === 'touillette' ? c.hasStirrer ? 'Remuer' : 'Remuer et laisser la touillette' : k === 'couvercle' ? 'Mettre le couvercle' : null; }
  apply() {
    const C = this.game.cargo, H = C.held, o = this.sel, c = o?.cup; if (!c || !H?.extra || o.busy) return; if (!c.d) return this.no('Gobelet vide : servez d’abord une boisson.');
    if (c.hasLid) return this.no(H.k === 'couvercle' ? 'Ce gobelet a déjà un couvercle.' : 'Couvercle en place : prenez le gobelet et visez la pile de couvercles pour le retirer.');
    if (H.k === 'sucre') { if (c.sugar >= 3) return this.no('Ce café est déjà bien assez sucré.'); C.remove(H); return this.sugar(o); } if (H.k === 'touillette') { if (!c.hasStirrer) C.remove(H); return this.stir(o); } C.remove(H); this.lid(o);
  }
  sugar(o) {
    const c = o.cup, p = this.proto('sucre').clone(), s = new THREE.Mesh(this.gg ||= new THREE.CylinderGeometry(0.0016, 0.0022, 1, 5), this.gmt ||= new THREE.MeshBasicMaterial({ color: '#fffdf6' })), y = surf(c.level); s.visible = false; o.g.add(p, s); this.game.audio.sugar();
    this.run(o, 1.15, e => { const k = ease$1(clamp$2(e * 3.4, 0, 1)), q = ease$1(clamp$2((e - 0.84) / 0.16, 0, 1)); p.position.set(0.045 + q * 0.05, 0.122 + (1 - k) * 0.03 + q * 0.03, 0); p.rotation.z = k * 0.95; s.visible = e > 0.28 && e < 0.8; s.scale.y = 0.104 - y; s.position.set(0.026, (0.104 + y) / 2, 0); }, () => { p.removeFromParent(); s.removeFromParent(); c.sugar++; c.hasSugar = true; this.done(o); if (c.hasStirrer) this.stir(o); });
  }
  stir(o) { const c = o.cup; c.hasStirrer = true; this.draw(o); this.game.audio.stir(); this.run(o, 1.5, e => { const a = e * Math.PI * 6, k = Math.sin(e * Math.PI) ** 0.5; c.stick.position.set(0.012 + Math.cos(a) * 0.011 * k - 0.006 * k, 0.081, 0.004 + Math.sin(a) * 0.013 * k); c.stick.rotation.set(0, 0.5, 1.33 + k * 0.12); c.liq.rotation.y = e * 5; }, () => this.done(o)); }
  lid(o) { const c = o.cup; c.hasLid = true; c.lid.visible = true; let s = 0; this.run(o, 0.42, e => { const k = ease$1(e); c.lid.position.y = 0.089 + (1 - k) * 0.07; c.lid.rotation.x = (1 - k) * -0.35; if (e > 0.6) c.stick.visible = false; if (e > 0.85 && !s) { s = 1; this.game.audio.clip(); } }, () => { c.lid.rotation.x = 0; this.done(o); }); }
  sip() {
    const g = this.game, o = g.cargo.held, c = o?.cup; if (!c?.d || o.busy || g.foc || g.veh) return; if (o.unpaid) return this.no('Réglez d’abord ce café à la caisse.'); const b = o.g.position.clone(), l0 = c.level, l1 = l0 - DRINKS[c.d].full / 3, name = o.n; g.audio.sip();
    this.run(o, 1.5, e => { if (g.cargo.held !== o) return; const k = ease$1(clamp$2(Math.sin(e * Math.PI) * 1.35, 0, 1)), h = g.hand.g.position; o.g.position.lerpVectors(b, V$3.set(-h.x, -0.15 - h.y, -0.24 - h.z), k); o.g.rotation.x = k * 0.8; c.level = l0 + (l1 - l0) * clamp$2((e - 0.35) / 0.35, 0, 1); this.draw(o); }, () => { if (g.cargo.held === o) { o.g.position.copy(b); o.g.rotation.x = 0; } c.level = l1; if (l1 < 0.08) { this.empty(o); g.toast(`${name} : terminé.`); } else this.done(o); });
  }

  machine(m) { this.m = Object.assign(m, { on: false, k: null, t: 0, msg: '', mt: 0, key: '' }); }
  spot(y = 0) { const m = this.m, z = m.zone; return new THREE.Vector3(z.x + m.x * z.cos + m.z * z.sin, m.y + y, z.z - m.x * z.sin + m.z * z.cos); }
  under(any) { const m = this.m; return this.game.cargo?.items.find(o => { if (o.st !== 'on' || o.car || !(o.cup || any)) return false; const [x, z] = toZone(m.zone, o.p.x, o.p.z); return Math.abs(x - m.x) < 0.12 && Math.abs(z - m.z) < 0.1 && o.p.y > m.y && o.p.y < m.y + 0.16; }); }
  trayLabel() { const H = this.game.cargo?.held; return H?.cup && !H.busy && !this.under(true) ? 'Poser le gobelet' : null; }
  tray() { const C = this.game.cargo, o = C.release(); this.seat(o); this.game.audio.tick(); C.sync(); }
  seat(o) { const C = this.game.cargo, z = this.m.zone; C.set(o, false, this.spot(o.h.y + 0.001), new THREE.Quaternion().setFromAxisAngle(UP$1, z.rot)); o.sleep = true; }
  btnLabel(k) { const m = this.m; return m.on ? `Préparation… ${Math.round(this.pct() * 20) * 5} %` : this.under()?.busy ? null : `${DRINKS[k].n}  ${euro(PRODUCTS[k].p)}`; }
  pct() { const m = this.m; return clamp$2(m.t / (GRIND + DRINKS[m.k].t + 0.3), 0, 1); }
  say(t) { const m = this.m; m.msg = t; m.mt = 2.6; this.no(t); }
  press(k) {
    const m = this.m, o = this.under(); if (m.on) return; if (!o) return this.say('Posez un gobelet d’abord'); if (o.busy) return; if (o.cup.hasLid) return this.say('Retirez d’abord le couvercle'); if (o.cup.d) return this.say('Gobelet déjà plein'); if (1 - 2 * (o.q.x ** 2 + o.q.z ** 2) < 0.9) return this.say('Redressez le gobelet');
    this.seat(o); m.on = true; m.k = k; m.t = 0; m.o = o; m.msg = ''; m.mt = 0; o.busy = 1; o.cup.look = DRINKS[k].milk ? 'expresso' : k; this.game.audio.brew(DRINKS[k].t);
  }
  brew(dt) {
    const m = this.m; if (!m) return; const g = this.game; if (m.mt > 0) m.mt -= dt;
    if (m.on) {
      m.t += dt; const D = DRINKS[m.k], o = m.o, c = o.cup, e = clamp$2((m.t - GRIND - 0.1) / D.t, 0, 1), J = m.jet, flow = m.t > GRIND && m.t < GRIND + D.t; c.level = D.full * e; if (D.milk && e > 0.55) c.look = m.k; this.draw(o); J.visible = flow; if (flow) { const y = m.top - m.y - surf(c.level), k = Math.min(1, (m.t - GRIND) / 0.1); J.scale.set(1 + Math.sin(m.t * 60) * 0.12, y * k, 1); J.material.color.set(D.milk && e > 0.5 ? D.milk : D.jet); }
      if (m.t > GRIND + D.t + 0.3) { m.on = J.visible = false; o.busy = 0; c.d = m.k; c.level = D.full; c.hot = 240; o.unpaid = { t: m.k, lot: 'station', show() {} }; this.done(o); g.audio.beep(); }
    }
    if ((this.st = (this.st || 0) + dt) > 0.12) { this.st = 0; const u = m.on ? null : this.under(), s = m.on ? ['Préparation : ' + DRINKS[m.k].n, Math.round(this.pct() * 25) / 25, '#e8a06a'] : m.mt > 0 ? [m.msg, 0, '#ff7a55'] : u?.cup.d ? ['Prêt', 1, '#7fe0a0'] : [u ? 'Choisissez une boisson' : 'Posez un gobelet', 0, '#f3dcae'], k = s.join('|'); if (k !== m.key) { m.key = k; m.info = s; m.scr.userData.redraw(); } }
  }

  puddle(o, s) {
    const g = this.game; if (!this.pud.length) for (let i = 0; i < 5; i++) { const q = new THREE.Mesh(this.pg ||= new THREE.CircleGeometry(0.1, 18).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#2a1408', transparent: true, opacity: 0, roughness: 0.25, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); q.renderOrder = 4; q.visible = false; q.userData.t = 0; this.pud.push(q); }
    const q = this.pud[this.pi++ % 5], e = g.cargo.ext(o, o.q, [0, 1, 0]); (o.car ? o.car.m.body : g.scene).add(q); q.position.set(o.p.x, o.p.y - e + 0.004, o.p.z); q.scale.set(s, 1, s * 0.8); q.rotation.y = o.p.x * 9; q.userData.t = 70; q.visible = true;
  }
  spill(dt) {
    const g = this.game, C = g.cargo;
    for (const o of C.items) {
      const c = o.cup, hv = o.hv || 0; if (hv) o.hv = 0; if (!c?.d || o.st !== 'on' || o.busy) continue; if (c.hot > 0) c.hot -= dt; if (c.hasLid) continue;
      const up = 1 - 2 * (o.q.x ** 2 + o.q.z ** 2), k = o.car ? o.car.rat || 0 : 0, lim = 0.66 - 0.32 * c.level; let r = up < 0.7 ? (0.7 - up) * 2.6 : 0; if (k > lim) r += (k - lim) * (o.dock ? 0.9 : 1.5); let d = r * dt + (hv > 1.9 ? hv * 0.09 : 0);
      if (o.car && Math.abs(o.car.u) > 2.5 && this.now - this.note > 45) { this.note = this.now; g.toast('Café sans couvercle : il risque de se renverser.'); } if (!d) continue;
      c.level = Math.max(0, c.level - d); c.lost = (c.lost || 0) + d; if (c.level < 0.06) { this.puddle(o, 1); this.empty(o); g.audio.splash(); g.toast('Café renversé.'); } else { if (c.lost > 0.14) { c.lost = 0; this.puddle(o, 0.55); g.audio.splash(); if (this.now - (this.sp || -9) > 5) { this.sp = this.now; g.toast('Le café déborde : pensez au couvercle.'); } } this.draw(o); C.dirty = 1; }
    }
  }
  vapor(dt) {
    const g = this.game, C = g.cargo; if (!this.steam) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), G = x.createRadialGradient(32, 32, 2, 32, 32, 30); G.addColorStop(0, 'rgba(255,250,240,.8)'); G.addColorStop(1, 'rgba(255,250,240,0)'); x.fillStyle = G; x.fillRect(0, 0, 64, 64); this.steam = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, opacity: 0 })); g.scene.add(this.steam); }
    let t = null, b = 9; const hot = o => o.cup && !o.cup.hasLid && (o.cup.hot > 0 || this.m?.on && this.m.o === o && o.cup.level > 0.1); if (C.held && hot(C.held)) t = C.held; else for (const o of C.items) if (o.st === 'on' && hot(o)) { o.g.getWorldPosition(W$2); const d = W$2.distanceToSquared(g.cam.position); if (d < b) { b = d; t = o; } }
    const S = this.steam; S.visible = !!t; if (!t) return; if (t === C.held) t.cup.hot -= dt; this.sc = ((this.sc || 0) + dt * 0.45) % 1; const e = this.sc; t.g.getWorldPosition(S.position); S.position.x += Math.sin(e * 5) * 0.012; S.position.y += 0.1 + e * 0.13; S.scale.setScalar(0.04 + e * 0.08); S.material.opacity = 0.36 * Math.sin(e * Math.PI);
  }
  holder(R) {
    const C = this.game.cargo; let b = Math.min(R.car, R.wt) + 0.12, x = null; for (const [t, { lo, ld }] of R.l) for (const h of t.hold) { if (C.items.some(o => o.dock && o.car === t && Math.hypot(o.p.x - h[0], o.p.z - h[2]) < 0.04)) continue; let a = 0, z = 2.6; [[h[0] - 0.055, h[0] + 0.055], [h[1] - 0.01, h[1] + 0.13], [h[2] - 0.06, h[2] + 0.06]].forEach(([l, m], i) => { const d = ld[i] || 1e-9, p = (l - lo[i]) / d, q = (m - lo[i]) / d; a = Math.max(a, Math.min(p, q)); z = Math.min(z, Math.max(p, q)); }); if (a < z && a < b) { b = a; x = [t, h]; } } this.hx = x; return x ? { t: b, act: this.dockAct } : null;
  }
  dock() { const g = this.game, C = g.cargo; if (!this.hx || !C.held?.cup) return; const o = C.release(), [t, h] = this.hx; o.dock = true; C.set(o, t, new THREE.Vector3(h[0], h[1] + o.h.y, h[2]), new THREE.Quaternion()); o.sleep = true; g.audio.clunk(); C.count(t); C.sync(); }
  update(dt) {
    if (!(dt > 0)) return; this.now += dt; for (const f of [...this.fx]) { f.t += dt / f.d; f.f(Math.min(1, f.t)); if (f.t >= 1) { this.fx.splice(this.fx.indexOf(f), 1); if (f.o) f.o.busy--; f.end(); } }
    this.brew(dt); this.spill(dt); this.vapor(dt); for (const q of this.pud) if (q.visible) { q.userData.t -= dt; q.material.opacity = 0.6 * clamp$2(q.userData.t / 20, 0, 1); if (q.userData.t <= 0) q.visible = false; }
  }
}

const TAILLES = [[0.3, 0.25, 0.25], [0.55, 0.4, 0.4], [0.9, 0.6, 0.65]], NOMS = ['petit', 'moyen', 'grand'];
const KR = '#b88b58', cache = {};
const codes = (c, x, y, w, h, n) => { let q = x, s = n * 7 + 3; c.fillStyle = '#17181a'; while (q < x + w) { s = (s * 37 + 11) % 97; const e = 1.6 + (s % 4) * 1.5; c.fillRect(q, y, Math.min(e, x + w - q), h); q += e + 1.6 + (s % 3) * 1.4; } };
const etiquette = l => slot('etq' + l.num, 252, 158, (c, W, H) => {
  c.fillStyle = '#fbfaf5'; c.fillRect(0, 0, W, H); c.strokeStyle = '#17181a'; c.lineWidth = 3; c.strokeRect(4, 4, W - 8, H - 8); c.fillStyle = '#17181a'; c.fillRect(4, 4, W - 8, 26); text(c, 'DÉPÔT DE SABLERIVE', W / 2, 18, 18, '#fff', 700); text(c, 'Maison ' + l.num, W / 2, 62, 58, '#17181a', 800, W - 24); text(c, l.name, W / 2, 102, 23, '#33373b', 600, W - 24); codes(c, 18, 118, 150, 28, l.num); text(c, 'SB-0' + l.num, 210, 133, 21, '#17181a', 700, 66);
});
const picto = () => slot('picto', 110, 62, (c, W, H) => {
  c.fillStyle = KR; c.fillRect(0, 0, W, H); c.strokeStyle = c.fillStyle = '#3a2412'; c.lineWidth = 3.4; c.lineJoin = 'round'; for (const x of [16, 38]) { c.beginPath(); c.moveTo(x, 48); c.lineTo(x, 18); c.moveTo(x - 8, 26); c.lineTo(x, 13); c.lineTo(x + 8, 26); c.stroke(); } c.fillRect(6, 52, 42, 3.5); c.beginPath(); c.moveTo(68, 10); c.lineTo(98, 10); c.quadraticCurveTo(97, 32, 83, 34); c.quadraticCurveTo(69, 32, 68, 10); c.fill(); c.fillRect(81.500, 32, 3.5, 17); c.fillRect(72, 49, 22, 4);
});

function caisseCarton(k, w, h, d, o = {}) {
  const c = o.c || KR, f = '#94693c', t = o.tape || '#c9a25c'; k.box('flat', 0, 0, 0, w, h, d, c, { b: 0.007 }); k.box('flat', 0, h - 0.0006, 0, w - 0.016, 0.0012, 0.003, '#6a4722'); k.box('gloss', 0, h, 0, w + 0.001, 0.0011, 0.052, t); for (const s of [-1, 1]) { k.box('gloss', s * (w / 2 + 0.0004), h - 0.075, 0, 0.0012, 0.0755, 0.052, t); k.box('flat', s * (w / 2 - 0.0002), h * 0.12, d * 0.5 - 0.012, 0.0014, h * 0.8, 0.002, f); k.box('flat', s * (w / 2 + 0.0004), h * 0.58, 0, 0.0012, 0.026, 0.085, '#3d2713', { b: 0.0005 }); k.box('flat', 0, h * 0.965, s * (d / 2 + 0.0002), w - 0.02, 0.0018, 0.001, f); } k.box('gloss', 0, 0.0004, 0, w * 0.96, 0.001, 0.05, t); if (o.sangle) for (const s of [-1, 1]) { const x = s * w * 0.3; for (const y of [0.0002, h]) k.box('gloss', x, y - 0.0002, 0, 0.012, 0.0022, d + 0.004, '#26282a'); for (const q of [-1, 1]) k.box('gloss', x, 0, q * (d / 2 + 0.0012), 0.012, h, 0.0018, '#26282a'); }
}
function modeleColis(l, t) {
  const id = l.num + '-' + t; if (!cache[id]) { const k = new Kit(), [w, h, d] = TAILLES[t], e = etiquette(l), lw = [0.2, 0.27, 0.36][t], lh = lw * 158 / 252, y = h + 0.0018; caisseCarton(k, w, h, d, { sangle: t === 2, c: ['#c2965f', KR, '#ab7e4c'][t] }); if (t === 2) for (const s of [-1, 1]) for (const e of [0.05, h - 0.09]) k.box('flat', s * (w / 2 - 0.02), e, d / 2 + 0.0004, 0.034, 0.034, 0.0012, '#8a5f34'); k.box('flat', w * 0.08, y - 0.0012, d * 0.04, lw + 0.006, 0.0012, lh + 0.006, '#e8e4d8'); const x = w * 0.08, z = d * 0.04; k.quad('atlas', [[x - lw / 2, y + 0.0004, z + lh / 2], [x + lw / 2, y + 0.0004, z + lh / 2], [x + lw / 2, y + 0.0004, z - lh / 2], [x - lw / 2, y + 0.0004, z - lh / 2]], '#fff', { slot: e }); for (const s of [0, 1]) k.at(0, 0, 0, s * Math.PI, () => { k.panel('atlas', -w * 0.06, h * 0.2, d / 2 + 0.0016, lw * 0.92, Math.min(lh * 0.92, h * 0.62), 0, e); }); for (const s of [-1, 1]) k.panel('atlas', s * (w / 2 + 0.0012), h * 0.14, 0, [0.1, 0.13, 0.19][t], [0.056, 0.073, 0.107][t], s * Math.PI / 2, picto()); cache[id] = k.group(false); }
  return cache[id].clone();
}
const paillasson = l => plate('mat' + l.num, 176, 108, '#5b4430', [['MAISON', 32, 26, '#d9c39a', 700], [String(l.num), 74, 58, '#efdcb2', 800]]);

const slab = (o, d, b, g) => {
  let a = -1e9, z = 1e9;
  for (const k of ['x', 'y', 'z']) { const lo = b[k + '0'] - g, hi = b[k + '1'] + g; if (Math.abs(d[k]) < 1e-8) { if (o[k] < lo || o[k] > hi) return -1; continue; } let p = (lo - o[k]) / d[k], q = (hi - o[k]) / d[k]; if (p > q) [p, q] = [q, p]; if (p > a) a = p; if (q < z) z = q; if (a > z) return -1; }
  return z < 0 ? -1 : Math.max(a, 0);
};
const slabHit = slab;
const O = new THREE.Vector3(), D = new THREE.Vector3(), lo = {}, ld = {};
function aim(game) {
  game.cam.getWorldPosition(O); game.cam.getWorldDirection(D); const near = [];
  for (const z of game.zones) {
    const dx = O.x - z.x, dz = O.z - z.z; if (dx * dx + dz * dz > z.r * z.r) continue;
    const o = { x: dx * z.cos - dz * z.sin, y: O.y, z: dx * z.sin + dz * z.cos }, d = { x: D.x * z.cos - D.z * z.sin, y: D.y, z: D.x * z.sin + D.z * z.cos }; let s = 4;
    for (const c of z.col) if (c.on && c.ray) { const t = slab(o, d, c, 0); if (t > 0 && t < s) s = t; }
    near.push({ z, o, d, s });
  }
  const wall = Math.min(...near.map(n => n.s)) + 0.07; game.wall = wall;
  for (const g of [0.02, 0.13]) {
    let best = null, bs = 1e9, bt = 0;
    for (const { z, o, d } of near) for (const a of z.acts) { if (a.off) continue; for (const b of a.boxes) {
      const cx = (b.x0 + b.x1) / 2 - o.x, cz = (b.z0 + b.z1) / 2 - o.z; if (cx * cx + cz * cz > 14) continue;
      const t = slab(o, d, b, g); if (t < 0 || t > a.range || t > wall) continue; const cy = (b.y0 + b.y1) / 2 - o.y, p = cx * d.x + cy * d.y + cz * d.z, e = Math.sqrt(Math.max(0, cx * cx + cy * cy + cz * cz - p * p)), sc = t + e * 0.5 + (a.low || 0);
      if (sc < bs && a.label(game)) { bs = sc; best = a; bt = t; }
    } }
    if (best) { best.ht = bt; best.hg = g; return best; }
  }
  return null;
}

class Hand {
  constructor(game) { this.game = game; this.g = new THREE.Group(); game.cam.add(this.g); this.cur = null; this.t = 0; this.cache = {}; }
  set(obj, kind) { if (this.cur && this.cur.parent === this.g) this.g.remove(this.cur); this.cur = obj; this.kind = obj ? kind : null; this.t = 0; if (obj) { obj.position.set(0, 0, 0); obj.rotation.set(0, 0, 0); this.g.add(obj); } }
  busy() { return this.kind === 'noz' || this.kind === 'colis'; }
  product(t) { if (this.busy()) return; const o = this.cache[t] ||= productGroup(t); this.set(o, 'prod'); o.rotation.y = 0.35; o.position.y = -PRODUCTS[t].h / 2; clearTimeout(this.to); this.to = setTimeout(() => this.kind === 'prod' && this.set(null), 3200); }
  update(dt, pl) { this.t = Math.min(1, this.t + dt * 4.5); const e = 1 - (1 - this.t) ** 3, c = this.game.cam, hx = Math.tan(c.fov * Math.PI / 360) * c.aspect * 0.42, par = this.kind === 'colis', w = par ? (c.aspect < 1 ? -0.1 : -0.24) : Math.min(0.2, hx * 0.62), [sx, sy] = pl.sway || [0, 0]; this.g.position.set(w + sx * 0.5, (par ? (c.aspect < 1 ? -0.52 : -0.36) : -0.14) - (1 - e) * 0.22 + sy * 0.5, par ? (c.aspect < 1 ? -0.8 : -0.62) : -0.42); this.g.visible = !this.game.ph.on; this.g.rotation.set(pl.pitch * -0.05, 0, 0); }
}

function fuelSystem(game, ctx) {
  const mat = lit({ color: '#17161a', roughness: 0.55 }), V = new THREE.Vector3(), A = new THREE.Vector3(), rate = game.cfg.fuel.rate, price = game.cfg.fuel.sp95, find = s => ctx.pumps.find(p => p.state === s), inn = () => ctx.pumps.filter(p => p.tank);
  const dock = P => { ctx.dyn.add(P.noz); P.noz.position.copy(P.pos); P.noz.rotation.set(-1.15, Math.PI, 0); P.state = 'dock'; P.tank = null; }, draw = P => P.scr.forEach(m => m.userData.redraw());
  const hang = P => { if (game.hand.kind === 'noz') game.hand.set(null); dock(P); game.audio.clunk(); if (P.E > 0 && !P.paid) { P.paid = true; game.shop.litres(P.L); game.eco.fuel(P.lot, Math.round(P.E * 100) / 100); game.toast(`${P.L.toFixed(2).replace('.', ',')} L servis. ${euro(P.E)} à régler à la boutique.`); } draw(P); };
  for (const P of ctx.pumps) {
    P.hose = new Hose(ctx.dyn, mat); dock(P);
    ctx.act({ boxes: [{ x0: P.pos.x - 0.26, x1: P.pos.x + 0.26, y0: 0.72, y1: 1.5, z0: 3.22, z1: 3.66 }], range: 2.2, sure: () => game.cargo?.held?.t === 'jerrican', label: () => { const h = find('hand'); if (game.cargo?.held?.t === 'jerrican' && P.state === 'dock') return `Remplir le jerrycan (${euro(price * 10)})`; return h === P ? 'Raccrocher le pistolet' : !h && P.state === 'dock' ? (P.lock ? 'Pompe bloquée' : 'Prendre le pistolet') : null; }, use: () => { if (P.state === 'hand') return hang(P); if (P.lock) { game.audio.beep(false); return game.toast('Pompe bloquée depuis le terminal de la boutique.'); } const J = game.cargo.held; if (J?.t === 'jerrican') { const c = Math.round(price * 1000) / 100; if (game.eco.room() < c) { game.audio.beep(false); return game.toast('Solde insuffisant pour servir du carburant.'); } game.cargo.remove(J); game.cargo.hold(game.cargo.spawn('jerricanP')); P.L = 10; P.E = c; P.paid = true; game.shop.litres(10); game.eco.fuel(P.lot, c); game.audio.clunk(); game.toast(`Jerrycan rempli. ${euro(c)} à régler à la boutique.`); return draw(P); } if (game.hand.busy()) return game.toast('Mains prises : posez d’abord ce que vous portez.'); if (game.eco.room() < 1) { game.audio.beep(false); return game.toast('Solde insuffisant pour servir du carburant.'); } P.L = P.E = 0; P.paid = false; P.state = 'hand'; game.hand.set(P.noz, 'noz'); game.audio.clunk(); draw(P); } });
  }
  const label = T => { const u = inn().find(p => p.tank === T); if (u) return find('hand') ? null : 'Retirer le pistolet'; return find('hand') ? (T.v >= T.cap - 0.05 ? `Réservoir plein (${T.n})` : `Faire le plein (${T.n})`) : null; }, use = T => { const u = inn().find(p => p.tank === T); if (u) { u.tank = null; u.state = 'hand'; game.hand.set(u.noz, 'noz'); game.audio.clunk(); return draw(u); } const P = find('hand'); if (!P || T.v >= T.cap - 0.05) return game.audio.beep(false); game.hand.set(null); (T.mount || ctx.dyn).add(P.noz); P.noz.rotation.set(...T.dir); P.noz.position.copy(T.p).sub(V.set(0, -0.05, -0.3).applyEuler(P.noz.rotation)); P.state = 'in'; P.tank = T; game.audio.clunk(); draw(P); };
  for (const T of ctx.tanks) ctx.act({ boxes: [T.box], range: 2.1, label: () => label(T), use: () => use(T) }); (game.fuels ||= []).push({ label, use, hang: () => { const P = find('hand'); if (P) hang(P); }, used: T => inn().some(p => p.tank === T) });
  let acc = 0; const inv = new THREE.Matrix4();
  ctx.tick(dt => {
    acc += dt; let flow = false; inv.copy(ctx.root.matrixWorld).invert();
    for (const P of ctx.pumps) {
      if (P.state === 'in') { const T = P.tank, q = Math.min(rate * dt, T.cap - T.v, Math.max(0, (game.eco.room() - P.E) / price)); T.v += q; P.L += q; P.E = P.L * price; flow = true; if (q < rate * dt * 0.5) { P.state = 'full'; flow = false; game.audio.clunk(); game.toast(T.v >= T.cap - 0.1 ? 'Plein terminé. Retirez puis raccrochez le pistolet.' : 'Arrêt automatique : solde atteint.'); draw(P); } }
      if (P.state === 'hand') { A.copy(P.pos).applyMatrix4(ctx.root.matrixWorld); if (Math.hypot(A.x - game.player.pos.x, A.z - game.player.pos.z) > 4.8) { hang(P); game.toast('Le flexible est trop court : pistolet raccroché.'); } }
      if (P.state !== 'dock' || !P.set) { P.noz.updateWorldMatrix(true, false); V.set(0, -0.2, 0.215); P.noz.localToWorld(V).applyMatrix4(inv); P.hose.set(P.top, V, P.state === 'dock' ? 2.1 : Math.max(3.1, P.top.distanceTo(V) * 1.04), 0.1); P.set = P.state === 'dock'; }
    }
    if (acc > 0.07) { acc = 0; for (const P of ctx.pumps) if (P.state === 'in') draw(P); }
    if (flow !== ctx.flow) { ctx.flow = flow; game.audio.set('pumpL', flow ? 0.16 : 0); }
    return false;
  });
}

function phone(game) {
  let ong = 0; const k = new Kit(); k.box('gloss', 0, -0.079, -0.0045, 0.0765, 0.158, 0.008, '#26282b', { b: 0.0035 }); const g = k.group(false), s = screen(null, 0.0715, 0.152, 360, 765, (c, W, H) => {
    const E = game.eco, S = E.s, I = game.immo, pad = 26, bas = Object.entries(E.baskets).flatMap(([, b]) => b), due = Object.values(S.fuelDue).reduce((a, b) => a + b, 0) + Object.keys(E.baskets).reduce((a, l) => a + E.sum(l), 0), B = 641;
    if (ong) I.telephone(c, W, B); else {
      c.fillStyle = '#f3e7d0'; c.fillRect(0, 0, W, H); c.fillStyle = '#2f5a55'; c.fillRect(0, 0, W, 252); c.textBaseline = 'middle'; c.textAlign = 'left';
      text(c, I.date(), pad, 42, 40, '#fff', 800, 180); c.textAlign = 'right'; text(c, I.heure(), W - pad, 42, 52, '#ffd08a', 800); c.textAlign = 'left'; c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(pad, 78, W - pad * 2, 2);
      text(c, 'Banque du Désert', pad, 104, 24, '#d8ebe2', 500); text(c, euro(S.money), pad, 156, 62, '#fff', 700, W - pad * 2); text(c, (due ? `À régler : ${euro(due)}` : 'Aucun achat en attente') + (S.liq || S.pcs ? `, espèces ${euro((S.liq || 0) + (S.pcs || 0))}` : ''), pad, 216, 26, due ? '#ffd08a' : '#d8ebe2', 600, W - pad * 2);
      text(c, 'Activité', pad, 280, 22, '#8a6f50', 600); text(c, game.activities.name(), pad, 311, 32, '#33261a', 700, W - pad * 2);
      const w = game.activities.status().split(' '); let L = '', y = 344; for (const q of [...w, null]) { c.font = '500 24px sans-serif'; if (q === null || c.measureText(L + ' ' + q).width > (W - pad * 2) * 1.12) { if (y < 410) text(c, L, pad, y, 24, '#5d4a36', 500, W - pad * 2); y += 27; L = q || ''; } else L = L ? L + ' ' + q : q; }
      text(c, 'Possessions', pad, 436, 22, '#8a6f50', 600); const inv = Object.entries(S.inv); if (!inv.length) text(c, 'Rien pour le moment', pad, 465, 25, '#5d4a36', 500); inv.slice(0, 2).forEach(([t, n], i) => text(c, `${n} × ${PRODUCTS[t].n}`, pad, 465 + i * 29, 25, '#33261a', 600, W - pad * 2)); if (inv.length > 2) { c.textAlign = 'right'; text(c, `+ ${inv.length - 2} autres`, W - pad, 436, 21, '#8a6f50', 600); c.textAlign = 'left'; }
      text(c, 'Dernières opérations', pad, 536, 22, '#8a6f50', 600); if (!S.log.length) text(c, 'Aucune', pad, 567, 25, '#5d4a36', 500); S.log.slice(0, 2).forEach((l, i) => { text(c, l.n, pad, 567 + i * 33, 25, '#33261a', 500, Math.abs(l.v) > 9999 ? 148 : 172); c.textAlign = 'right'; text(c, (l.v > 0 ? '+' : '−') + euro(Math.abs(l.v)), W - pad, 567 + i * 33, 25, l.v > 0 ? '#2f7a52' : '#a5402b', 700, 150); c.textAlign = 'left'; });
    }
    c.fillStyle = '#e2cfa8'; c.fillRect(0, B, W, H - B); c.textAlign = 'center'; c.textBaseline = 'middle'; ['Accueil', 'Mes biens', 'Sauvegarde'].forEach((t, i) => { const x = i * W / 3, on = ong === i; c.fillStyle = on ? '#2f5a55' : '#f3e7d0'; c.beginPath(); c.roundRect(x + 5, B + 8, W / 3 - 10, H - B - 20, 14); c.fill(); text(c, t, x + W / 6, B + 46, 26, on ? '#fff' : '#33261a', 800, W / 3 - 18); const n = I.miens().length; text(c, ['Solde', `${n} bien${n > 1 ? 's' : ''}`, 'Ma partie'][i], x + W / 6, B + 80, 20, on ? '#d8ebe2' : '#8a6f50', 600, W / 3 - 18); }); if (S.immo.nl && !ong) { c.fillStyle = '#c84a2e'; c.beginPath(); c.arc(W * 2 / 3 - 16, B + 20, 17, 0, 7); c.fill(); text(c, String(S.immo.nl), W * 2 / 3 - 16, B + 21, 23, '#fff', 800); }
  }, 1.15); s.position.z = 0.0001; s.position.y = 0; g.add(s); game.cam.add(g); g.visible = false; const P = { on: false, t: 0, g, ecran: s, onglet: i => { ong = i; if (i) game.immo.lu(); s.userData.redraw(); }, toucher: (u, v) => { if (1 - v < 0.82) return; const i = Math.min(2, Math.floor(u * 3)); if (i === 2) { P.toggle(false); game.sauve?.ouvrir(); return; } if (i !== ong) { P.onglet(i); game.audio.tick(); } }, toggle: v => { const av = P.on; P.on = v ?? !P.on; if (P.on && !av) { if (game.eco.s.immo.nl) ong = 1; if (ong) game.immo.lu(); s.userData.net(1); s.userData.redraw(); } else if (!P.on && av) s.userData.net(0); document.body.classList.toggle('ph', P.on); game.audio.tick(); }, redraw: () => P.on && s.userData.redraw() };
  P.update = (dt, pl) => { P.t = Math.max(0, Math.min(1, P.t + (P.on ? dt : -dt) * 4.5)); g.visible = P.t > 0; if (!g.visible) return; const e = 1 - (1 - P.t) ** 3, c = game.cam, t = Math.tan(c.fov * Math.PI / 360), z = Math.max(0.158 / 0.8 / (2 * t), 0.0765 / 0.66 / (2 * t * c.aspect)), sd = c.aspect > 1 ? t * c.aspect * z * 0.42 : 0; g.position.set(sd + (pl.sway?.[0] || 0) * 0.1, -0.24 * (1 - e) + (pl.sway?.[1] || 0) * 0.1, -z); g.rotation.set(-0.5 * (1 - e), -0.12 * (sd ? 1 : 0), 0); };
  return P;
}

function terminal(game, ctx, x, y, z) {
  const W = 600, H = 760, jobs = () => [...game.activities.list, { id: '@bonus', n: `Bonus voiture propre : ${game.cfg.bonus.toLocaleString('fr-FR')} €`, d: game.eco.s.bonus ? 'Déjà versé sur votre compte' : 'Versé une seule fois, pour rouler électrique' }], btn = i => ({ x: 34, y: 348 + i * 101, w: W - 68, h: 90 });
  const m = screen(ctx, 0.66, 0.836, W, H, (c) => {
    const S = game.eco.s; c.fillStyle = '#f3e7d0'; c.fillRect(0, 0, W, H); c.fillStyle = '#2f5a55'; c.fillRect(0, 0, W, 292); c.textAlign = 'left'; c.textBaseline = 'middle';
    text(c, 'Mairie de ' + game.cfg.name, 34, 44, 32, '#d8ebe2', 600); text(c, 'Citoyen n° 0207', 34, 104, 46, '#fff', 700); text(c, 'Solde', 34, 164, 28, '#d8ebe2', 500); text(c, euro(S.money), 34, 206, 58, '#ffd08a', 700); text(c, `Missions accomplies : ${S.done}`, 34, 260, 28, '#d8ebe2', 500);
    c.fillStyle = '#c98a5c'; c.fillRect(W - 164, 78, 130, 150); c.fillStyle = '#f3e7d0'; c.beginPath(); c.arc(W - 99, 134, 32, 0, 7); c.fill(); c.beginPath(); c.ellipse(W - 99, 228, 52, 52, 0, Math.PI, 0); c.fill(); text(c, 'Choisir une activité', 34, 324, 30, '#5d4a36', 600);
    jobs().forEach((j, i) => { const b = btn(i), bo = j.id === '@bonus', on = S.job === j.id; c.fillStyle = on ? '#c84a2e' : bo ? S.bonus ? '#d9d0bb' : '#bfd8c4' : '#e2cfa8'; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 12); c.fill(); text(c, j.n, b.x + 22, b.y + 31, bo ? 32 : 36, on ? '#fff' : '#33261a', 700, b.w - 40); text(c, j.d, b.x + 22, b.y + 66, 25, on ? '#ffe6d0' : '#5d4a36', 500, b.w - 40); });
  }, 1.1);
  m.position.set(x, y, z); ctx.dyn.add(m); m.userData.redraw(); const F = { mesh: m, zone: ctx.zone, x, get y() { return y + (ctx.P?.y || 0); }, z, w: 0.66, h: 0.836, tap: (u, v) => { const px = u * W, py = (1 - v) * H; jobs().forEach((j, i) => { const b = btn(i); if (px > b.x && px < b.x + b.w && py > b.y && py < b.y + b.h) { if (j.id !== '@bonus') { game.activities.set(j.id); game.audio.beep(); } else if (game.eco.s.bonus) { game.audio.beep(false); game.toast('Bonus déjà versé.'); } else { game.eco.s.bonus = 1; game.eco.move(game.cfg.bonus, 'Bonus voiture'); game.audio.beep(); game.toast(`Bonus versé : +${euro(game.cfg.bonus)}. À dépenser chez Auto sans permis.`); } } }); } };
  ctx.act({ boxes: [{ x0: x - 0.4, x1: x + 0.4, y0: 1.2, y1: 2.4, z0: z - 0.1, z1: z + 0.05 }], range: 3, label: () => 'Utiliser la borne', use: () => game.focus(F) }); game.eco.on(() => m.userData.redraw());
}

function panel(game, ctx, o) {
  const m = screen(ctx, o.w, o.h, o.W, o.H, o.draw, o.k || 1.1); m.position.set(o.x, o.y, o.z); m.rotation.y = o.ry; ctx.dyn.add(m); const F = { mesh: m, zone: ctx.zone, x: o.x, get y() { return o.y + (ctx.P?.y || 0); }, z: o.z, ry: o.ry, w: o.w, h: o.h, tap: (u, v) => { const x = u * o.W, y = (1 - v) * o.H; for (const b of o.btns()) if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { game.audio.tick(); b.f(); m.userData.redraw(); break; } } }, s = Math.abs(Math.sin(o.ry)) > 0.7, a = o.w / 2 + 0.05; let t = 9;
  ctx.act({ boxes: [{ x0: o.x - (s ? 0.08 : a), x1: o.x + (s ? 0.08 : a), y0: o.y - o.h / 2 - 0.05, y1: o.y + o.h / 2 + 0.05, z0: o.z - (s ? a : 0.08), z1: o.z + (s ? a : 0.08) }], range: 2.7, label: () => game.hand.busy() ? null : o.label, use: () => game.focus(F) });
  ctx.tick(dt => { if ((t += dt) < (game.foc === F ? 0.3 : 1.2)) return; t = 0; if (game.foc === F || m.getWorldPosition(new THREE.Vector3()).distanceToSquared(game.cam.position) < 25) m.userData.redraw(); }); return F;
}

function flag(game, ctx, x, y, z) {
  const W = 2, H = 1.3, nx = 16, ny = 6, c = document.createElement('canvas'); c.width = 96; c.height = 8; const g = c.getContext('2d'); ['#27407f', '#f4efe4', '#b8322d'].forEach((q, i) => { g.fillStyle = q; g.fillRect(i * 32, 0, 32, 8); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const G = new THREE.PlaneGeometry(W, H, nx, ny); G.translate(W / 2, 0, 0); const B = G.attributes.position.array.slice(), m = new THREE.Mesh(G, lit({ map: t, side: THREE.DoubleSide, roughness: 0.85 })); m.position.set(x, y, z); m.receiveShadow = true; ctx.dyn.add(m); let T = 0;
  ctx.tick(dt => { T += dt; const P = G.attributes.position.array, gu = 0.8 + 0.25 * Math.sin(T * 0.6) + 0.12 * Math.sin(T * 1.7); for (let i = 0; i < P.length; i += 3) { const u = B[i] / W, w = B[i] * 2.6 - T * 5.2 + B[i + 1] * 0.6; P[i] = B[i] * (0.94 - 0.03 * Math.sin(w)); P[i + 1] = B[i + 1] - u * u * 0.32 * (1.25 - gu) + Math.sin(w * 0.7) * 0.03 * u; P[i + 2] = Math.sin(w) * 0.2 * u * gu + Math.sin(w * 0.47 + 1) * 0.16 * u; } G.attributes.position.needsUpdate = true; G.computeVertexNormals(); return false; });
}

const W$1 = 1024, H = 512, MW = 632, MH = 388, S = 4.6, C$1 = { bg: '#0b1015', pan: '#131b22', line: '#2a3742', tx: '#f4f7f8', mu: '#8fa0ab', acc: '#ff8a3d' };
const fr = (v, d = 0) => v.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
const POI = {
  station: ['Station', '#e2512f', g => { g.fillRect(-13, -14, 16, 28); g.fillRect(-16, 12, 22, 4); g.lineWidth = 3.4; g.beginPath(); g.moveTo(3, -2); g.lineTo(8, -2); g.lineTo(8, 8); g.quadraticCurveTo(12, 13, 15, 8); g.lineTo(15, -6); g.lineTo(9, -12); g.stroke(); }, g => g.fillRect(-9, -10, 8, 8)],
  mairie: ['Mairie', '#3f7fe0', g => { g.beginPath(); g.moveTo(-17, -5); g.lineTo(0, -16); g.lineTo(17, -5); g.fill(); for (const x of [-13, -4.5, 4, 12]) g.fillRect(x - 1.5, -2, 4.5, 13); g.fillRect(-17, 12, 34, 4); }],
  superette: ['Supérette', '#1fa06d', g => { g.lineWidth = 3.4; g.beginPath(); g.moveTo(-17, -12); g.lineTo(-11, -12); g.lineTo(-6, 6); g.lineTo(11, 6); g.stroke(); g.beginPath(); g.moveTo(-9, -8); g.lineTo(16, -8); g.lineTo(11, 3); g.lineTo(-6, 3); g.fill(); for (const x of [-4, 9]) { g.beginPath(); g.arc(x, 12, 3.4, 0, 7); g.fill(); } }]
};
POI.concession = ['Concession', '#4b535b', g => { g.beginPath(); g.moveTo(-17, 7); g.lineTo(-17, -1); g.lineTo(-10, -3); g.quadraticCurveTo(-7, -13, 1, -13); g.quadraticCurveTo(10, -13, 13, -3); g.lineTo(17, 0); g.lineTo(17, 7); g.fill(); for (const x of [-9, 9]) { g.beginPath(); g.arc(x, 8, 5, 0, 7); g.fill(); } }, g => { g.fillRect(-6, -9, 6, 6); g.fillRect(3, -9, 5, 6); for (const x of [-9, 9]) { g.beginPath(); g.arc(x, 8, 2.2, 0, 7); g.fill(); } }];
POI.depot = ['Dépôt', '#d6a21f', g => { g.lineWidth = 3.4; g.strokeRect(-14, -9, 28, 22); g.beginPath(); g.moveTo(-14, -1); g.lineTo(14, -1); g.moveTo(0, -9); g.lineTo(0, 4); g.stroke(); }];
POI.parking = ['Parking', '#2c62ad', g => { g.lineWidth = 6.4; g.beginPath(); g.moveTo(-7, 16); g.lineTo(-7, -14); g.lineTo(2, -14); g.quadraticCurveTo(12, -14, 12, -5); g.quadraticCurveTo(12, 4, 2, 4); g.lineTo(-7, 4); g.stroke(); }];
POI.parc = ['Parc', '#3f8a4d', g => { for (const [x, y, r] of [[-7, -3, 9], [7, -3, 9], [0, -10, 9]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillRect(-2.6, 0, 5.2, 16); }];
POI.custom = ['Garage', '#d9601f', g => { g.lineWidth = 6; g.beginPath(); g.moveTo(-13, 13); g.lineTo(3, -3); g.stroke(); g.lineWidth = 5; g.beginPath(); g.arc(8, -8, 8, 0.5, 5.2); g.stroke(); }];
POI.mode = ['Mode & Chaussures', '#8c3a6a', g => { g.beginPath(); g.moveTo(-7, -14); g.lineTo(-17, -7); g.lineTo(-12, 0); g.lineTo(-8, -3); g.lineTo(-8, 14); g.lineTo(8, 14); g.lineTo(8, -3); g.lineTo(12, 0); g.lineTo(17, -7); g.lineTo(7, -14); g.quadraticCurveTo(0, -8, -7, -14); g.fill(); }];
POI.entrepot = ['Grand Entrepôt', '#e2661e', g => { g.beginPath(); g.moveTo(-17, 13); g.lineTo(-17, -5); g.lineTo(0, -14); g.lineTo(17, -5); g.lineTo(17, 13); g.fill(); }, g => { g.fillRect(-11, -1, 22, 3); g.fillRect(-11, 5, 9, 8); g.fillRect(1, 5, 10, 8); }];
POI.meubles = ['Meubles & Maison', '#24453c', g => { g.beginPath(); g.roundRect(-13, -12, 26, 16, 6); g.fill(); g.beginPath(); g.roundRect(-18, -4, 8, 15, 4); g.roundRect(10, -4, 8, 15, 4); g.fill(); g.fillRect(-12, 3, 24, 8); g.fillRect(-14, 11, 4, 5); g.fillRect(10, 11, 4, 5); }, g => { g.fillRect(-10, 1, 20, 2.4); g.fillRect(-1, -9, 2, 10); }];
POI.bar = ['Bar Le Désert', '#c8641e', g => { g.beginPath(); g.moveTo(-15, -13); g.lineTo(15, -13); g.lineTo(2, 2); g.lineTo(2, 11); g.lineTo(9, 14); g.lineTo(-9, 14); g.lineTo(-2, 11); g.lineTo(-2, 2); g.fill(); }];
POI.tatoueur = ['Salon de tatouage', '#a5342a', g => { g.save(); g.rotate(0.7); g.fillRect(-4, -17, 8, 18); g.beginPath(); g.moveTo(-4, 3); g.lineTo(4, 3); g.lineTo(0, 17); g.fill(); g.fillRect(-7, -9, 14, 4); g.restore(); }];
POI.agence = ['Agence immobilière', '#1f6a72', g => { g.beginPath(); g.moveTo(-17, 0); g.lineTo(0, -15); g.lineTo(17, 0); g.lineTo(12, 0); g.lineTo(12, 14); g.lineTo(-12, 14); g.lineTo(-12, 0); g.fill(); }, g => { g.beginPath(); g.arc(0, 1, 4, 0, 7); g.fill(); g.fillRect(-1.6, 3, 3.2, 8); }];
POI.salon = ['Grand Concessionnaire', '#1f6fb5', g => { g.beginPath(); g.moveTo(-17, 6); g.lineTo(-17, -1); g.lineTo(-9, -4); g.quadraticCurveTo(-5, -12, 1, -12); g.quadraticCurveTo(9, -12, 12, -4); g.lineTo(17, -1); g.lineTo(17, 6); g.fill(); g.fillRect(-15, 12, 30, 3); }, g => { g.fillRect(-5, -8, 5, 5); g.fillRect(2, -8, 5, 5); for (const x of [-9, 9]) { g.beginPath(); g.arc(x, 6, 3.4, 0, 7); g.fill(); } }];
POI.hyper = ['Hypermarché', '#e0523c', g => { g.lineWidth = 3.4; g.beginPath(); g.moveTo(-17, -12); g.lineTo(-11, -12); g.lineTo(-5, 5); g.lineTo(12, 5); g.stroke(); g.beginPath(); g.moveTo(-9, -9); g.lineTo(17, -9); g.lineTo(12, 2); g.lineTo(-5, 2); g.fill(); for (const x of [-3, 10]) { g.beginPath(); g.arc(x, 12, 3.2, 0, 7); g.fill(); } }];
const BTN = [
  ['fx', () => '4x4', '#12a37a', g => { for (const x of [-15, 15]) for (const y of [-13, 13]) g.fillRect(x - 4, y - 7, 8, 14); g.fillRect(-13, -15, 26, 4); g.fillRect(-13, 11, 26, 4); g.fillRect(-2, -13, 4, 26); }],
  ['lights', t => t.lights === 2 ? 'Pleins' : 'Feux', '#2f7df0', g => { g.beginPath(); g.moveTo(1, -14); g.quadraticCurveTo(19, -12, 19, 0); g.quadraticCurveTo(19, 12, 1, 14); g.quadraticCurveTo(-6, 0, 1, -14); g.fill(); g.lineWidth = 3.6; for (const y of [-10, 0, 10]) { g.beginPath(); g.moveTo(-8, y); g.lineTo(-20, y + 4); g.stroke(); } }],
  ['warn', () => 'Détresse', '#f08a1c', g => { g.lineWidth = 4; g.beginPath(); g.moveTo(0, -16); g.lineTo(18, 14); g.lineTo(-18, 14); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(0, -4); g.lineTo(8, 9); g.lineTo(-8, 9); g.closePath(); g.stroke(); }],
  ['hb', () => 'Frein', '#e0322b', g => { g.lineWidth = 3.8; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.stroke(); for (const s of [0, Math.PI]) { g.beginPath(); g.arc(0, 0, 20, s - 0.75, s + 0.75); g.stroke(); } g.fillRect(-2, -7, 4, 9); g.fillRect(-2, 4, 4, 4); }]
];

function infotainment(game, w, h, sans4x4) {
  const BT = sans4x4 ? BTN.slice(1) : BTN, nb = BT.length;
  const cv = document.createElement('canvas'); const ech = taille(cv, W$1, H), g = cv.getContext('2d', { alpha: false }), tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = true; tex.anisotropy = Math.min(8, game.renderer.capabilities.getMaxAnisotropy());
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#fff', emissiveMap: tex, emissiveIntensity: 1.45, roughness: 0.55, metalness: 0 })); mesh.name = 'ecran_gps';
  const tx = (s, x, y, px, c, a = 'left', wt = 600, max) => { g.font = `${wt} ${px}px ${FONT}`; g.textAlign = a; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y, max); }, box = (x, y, a, b, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, a, b, r); g.fill(); };
  const BD = 96, map = t => {
    const G = game.gps, h = MH - BD; if (!G) return; G.dessin(g, MW, h, { s: S / G.zoom, u: 24, noms: true }); const e = G.et, c = e.k === 'maison' ? '#27c3ff' : e.k === 'depot' ? '#f0c24a' : C$1.line; box(14, 14, 44, 46, 22, 'rgba(11,16,21,.86)'); g.fillStyle = C$1.acc; g.beginPath(); g.moveTo(36, 17); g.lineTo(43, 28); g.lineTo(29, 28); g.fill(); tx('N', 36, 43, 24, C$1.tx, 'center', 700);
    g.fillStyle = C$1.bg; g.fillRect(0, h, MW, BD); g.fillStyle = c; g.fillRect(0, h, MW, 4); tx(e.l, 22, h + 32, 43, C$1.tx, 'left', 700, MW - 44); tx(e.s, 22, h + 73, 32, C$1.mu, 'left', 600, MW - 44);
  };
  const draw = t => { g.save(); g.scale(ech, ech);
    g.fillStyle = C$1.bg; g.fillRect(0, 0, W$1, H); map(t); g.fillStyle = C$1.pan; g.fillRect(MW, 0, W$1 - MW, MH); g.fillStyle = C$1.line; g.fillRect(MW, 0, 3, MH);
    const L = MW + 34, R = W$1 - 34, h4 = MH / 4, n = t.cargoCount(); [['Trajet', fr(t.trip / 1000, 1), 'km'], ['Autonomie', fr(t.range()), 'km'], ['Carburant', fr(t.tank.v), 'L', t.tank.v < t.tank.cap * 0.12], ['À bord', String(n), n > 1 ? 'objets' : 'objet']].forEach(([a, b, u, low], i) => { const y = h4 * (i + 0.5) + 2; if (i) { g.fillStyle = C$1.line; g.fillRect(L, h4 * i, R - L, 2); } tx(a, L, y, 34, C$1.mu, 'left', 500, 140); tx(u, R, y + 6, 30, C$1.mu, 'right', 500); const uw = g.measureText(u).width; tx(b, R - uw - 10, y, 58, low ? '#ff6a4d' : C$1.tx, 'right', 700, 130); });
    BT.forEach(([k, name, c, ic], i) => { const on = !!t[k], bw = (W$1 - (nb + 1) * 14) / nb, x = 14 + i * (bw + 14), y = MH + 14, bh = H - MH - 28, s = name(t); box(x, y, bw, bh, 18, on ? c : '#1d2830'); const col = on ? '#fff' : '#9babb5'; g.font = `700 40px ${FONT}`; const lw = Math.min(150, g.measureText(s).width), x0 = x + (bw - 46 - 14 - lw) / 2; g.save(); g.translate(x0 + 23, y + bh / 2); g.fillStyle = g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; ic(g); g.restore(); tx(s, x0 + 60, y + bh / 2 + 2, 40, col, 'left', 700, 150); });
    g.restore(); tex.needsUpdate = true;
  };
  let sig = '', age = 9;
  mesh.userData.refresh = (t, dt = 1, force) => { age += dt; if (!force && age < (game.slow ? 0.12 : 0.062)) return false; const s = [game.gps?.signe(), Math.round(t.trip / 100), Math.round(t.range()), Math.round(t.tank.v), t.cargoCount(), t.fx, t.lights, t.warn, t.hb].join(); if (s === sig && !force) return false; sig = s; age = 0; draw(t); return true; };
  mesh.userData.tap = (u, v) => v < 1 - MH / H ? BT[Math.max(0, Math.min(nb - 1, u * nb | 0))][0] : null; mesh.userData.canvas = cv;
  return mesh;
}

const CV = 0.25, X0 = -14, Z0 = -30, Y0 = 1.65, NX = 112, NZ = 176, NY = 24, NON = /^(ao|atlas|glow|cable|plante|feuil)/;
function relief(ctx, reg) {
  const N = new Uint8Array(NX * NZ * NY), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), n = new THREE.Vector3(), T = new THREE.Triangle(A, B, C), q = new THREE.Vector3(), b = new THREE.Vector3(), H = CV / 2;
  for (const [k, m] of Object.entries(ctx.mk)) {
    if (NON.test(k) && k !== 'atlasGlow') continue; const p = m.geometry.attributes.position.array, I = m.geometry.index.array, S = reg.props.filter(P => P.ctx === ctx && P.r?.[k] && P.b?.[k]).map(P => [P.b[k][1] + P.r[k][2], P.b[k][1] + P.r[k][3]]).sort((a, b) => a[0] - b[0]); let s = 0;
    for (let i = 0; i < I.length; i += 3) {
      while (s < S.length && i >= S[s][1]) s++; if (s < S.length && i >= S[s][0]) { i = S[s][1] - 3; continue; }
      const a = I[i] * 3, c = I[i + 1] * 3, e = I[i + 2] * 3, y1 = Math.max(p[a + 1], p[c + 1], p[e + 1]); if (y1 < Y0) continue; const x0 = Math.min(p[a], p[c], p[e]), x1 = Math.max(p[a], p[c], p[e]), y0 = Math.min(p[a + 1], p[c + 1], p[e + 1]), z0 = Math.min(p[a + 2], p[c + 2], p[e + 2]), z1 = Math.max(p[a + 2], p[c + 2], p[e + 2]);
      const i0 = Math.max(0, Math.floor((x0 - X0) / CV)), i1 = Math.min(NX - 1, Math.floor((x1 - X0) / CV)), j0 = Math.max(0, Math.floor((y0 - Y0) / CV)), j1 = Math.min(NY - 1, Math.floor((y1 - Y0) / CV)), k0 = Math.max(0, Math.floor((z0 - Z0) / CV)), k1 = Math.min(NZ - 1, Math.floor((z1 - Z0) / CV)); if (i1 < i0 || j1 < j0 || k1 < k0) continue;
      const gros = (i1 - i0 + 1) * (j1 - j0 + 1) * (k1 - k0 + 1) > 2; if (gros) { A.fromArray(p, a); B.fromArray(p, c); C.fromArray(p, e); T.getNormal(n); } const w = gros ? H * (Math.abs(n.x) + Math.abs(n.y) + Math.abs(n.z)) : 0;
      for (let j = j0; j <= j1; j++) for (let z = k0; z <= k1; z++) for (let x = i0; x <= i1; x++) { const o = x + NX * (z + NZ * j); if (N[o]) continue; if (gros) { q.set(X0 + (x + 0.5) * CV, Y0 + (j + 0.5) * CV, Z0 + (z + 0.5) * CV); if (Math.abs((q.x - A.x) * n.x + (q.y - A.y) * n.y + (q.z - A.z) * n.z) > w + 1e-4) continue; T.closestPointToPoint(q, b); if (b.distanceToSquared(q) > 0.047) continue; } N[o] = 1; }
    }
  }
  const F = []; for (let j = 0; j < NY; j++) for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) { const o = x + NX * (z + NZ * j); if (N[o] !== 1) continue; F.length = 0; F.push(o); N[o] = 2; let a = x, c = x, d = z, e = z; for (let i = 0; i < F.length; i++) { const f = F[i], X = f % NX, Z = Math.floor(f / NX) % NZ; a = Math.min(a, X); c = Math.max(c, X); d = Math.min(d, Z); e = Math.max(e, Z); for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const X2 = X + u, Z2 = Z + v; if (X2 < 0 || Z2 < 0 || X2 >= NX || Z2 >= NZ) continue; const g = X2 + NX * (Z2 + NZ * j); if (N[g] === 1) { N[g] = 2; F.push(g); } } } if (c - a < 3 && e - d < 3) for (const f of F) N[f] = 0; }
  return N;
}

function empreinte(ctx) {
  const N = ctx?.relief, r = [], P = new Uint8Array(NX * NZ); let a = 0, b = 0, n = 0, z1 = -1e9; if (N) for (let j = 1; j < NY; j++) for (let i = 0, o = NX * NZ * j; i < NX * NZ; i++) if (N[o + i]) P[i] = 1;
  const F = []; for (let i = 0; i < P.length; i++) { if (P[i] !== 1) continue; F.length = 0; F.push(i); P[i] = 2; for (let f = 0; f < F.length; f++) { const x = F[f] % NX; for (const [u, d] of [[-1, x > 0], [1, x < NX - 1], [-NX, 1], [NX, 1]]) if (d && P[F[f] + u] === 1) { P[F[f] + u] = 2; F.push(F[f] + u); } } if (F.length < 40) for (const f of F) P[f] = 0; }
  for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) { if (!P[x + NX * z]) continue; const s = x; while (x < NX && P[x + NX * z]) x++; const X = X0 + s * CV, Z = Z0 + z * CV, l = (x - s) * CV; r.push([X, Z, l]); a += (X + l / 2) * l; b += Z * l; n += l; z1 = Math.max(z1, Z + CV); }
  return { r, c: CV, m: n ? [a / n, b / n] : [0, 0], z1: n ? z1 : 0 };
}

const V$2 = new THREE.Vector3();

class Activities {
  constructor(game) {
    this.game = game; this.homes = []; this.file = []; const M = game.cfg.livreur; this.prix = M.prix; this.max = M.max; this.taille = -1;
    this.list = [{ id: 'livreur', n: 'Livreur', d: `Colis du dépôt aux maisons, ${M.prix[0]} à ${M.prix[2]} € pièce` }, { id: 'entretien', n: 'Agent d’entretien', d: 'Déchets à ramasser le long de la route, 4 € pièce' }, { id: 'aucune', n: 'Sans activité', d: 'Flâner librement dans le village' }]; for (const u of this.liv.q || []) this.file.push(u);
  }
  get liv() { return this.game.eco.s.liv ||= { n: 0, g: 0, i: 0 }; }
  get carry() { return this.game.cargo?.held?.colis ? this.game.cargo.held : null; }
  get target() { return this.carry?.target; }
  get job() { return this.game.eco.s.job; }
  name() { return (this.list.find(j => j.id === this.job) || this.list[2]).n; }
  tous() { return this.game.cargo?.items.filter(o => o.colis && !o.fini) || []; }
  attente() { return this.tous().length + this.file.length; }
  compte() { const r = {}; for (const o of this.tous()) r[o.colis[0]] = (r[o.colis[0]] || 0) + 1; for (const u of this.file) r[u[0]] = (r[u[0]] || 0) + 1; return r; }
  abord(l) { return this.tous().some(o => o.target.num === l.num && (o.car || o.st === 'hand')); }
  maj() { this.ecran?.mesh.userData.redraw(); }
  status() {
    if (this.job === 'livreur') { if (this.carry) return `Déposer ce colis devant la maison ${this.target.num} (${this.target.name.toLowerCase()}).`; const B = this.tous().filter(o => o.car).map(o => o.target.num).sort(), n = this.attente(); return B.length ? `À bord, colis pour : maison${B.length > 1 ? 's' : ''} ${[...new Set(B)].join(', ')}.` : n ? `${n} colis à livrer, à prendre au bout du tapis du dépôt.` : 'Commander des colis à la machine du dépôt.'; }
    if (this.job === 'entretien') return `Déchets restants : ${this.left()}. Suivre les trottoirs.`; return 'La borne de la mairie propose des missions rémunérées.';
  }
  left() { return this.litter ? this.litter.filter(l => l.on).length : 0; }
  set(id, muet) { if (id === this.job) return muet || this.game.toast(this.status()); if (this.job === 'livreur' && this.attente()) { this.file.length = 0; for (const o of this.tous()) this.game.cargo.remove(o); this.garde(); } this.game.eco.setJob(id); this.sync(); this.maj(); if (id !== 'aucune' && !muet) this.game.toast(this.status()); }
  garde() { this.liv.q = this.file.map(u => [...u]); this.game.eco.emit(); this.maj(); }
  colis(u) { const l = this.homes.find(h => h.num === u?.[0]); if (!l) return null; return this.game.cargo.make(`${NOMS[u[1] ?? 1]} colis Maison ${l.num}`.replace('moyen colis', 'colis moyen'), modeleColis(l, u[1] ?? 1), { k: 'colis', colis: [...u], target: l, pad: 0.045 }); }
  commander(n, l) {
    const g = this.game, r = this.max - this.attente(); if (n > r) { g.audio.beep(false); return g.toast(r > 0 ? `Encore ${r} colis possible${r > 1 ? 's' : ''} : ${this.max} au maximum.` : `Maximum de ${this.max} colis en cours. Livrez d’abord ceux-ci.`); }
    if (this.job !== 'livreur') this.set('livreur', true); const H = [...this.homes].sort(() => Math.random() - 0.5); for (let i = 0; i < n; i++) { const s = this.liv; s.i = (s.i || 0) + 1; this.file.push([(l || H[i % H.length]).num, this.taille < 0 ? Math.random() * TAILLES.length | 0 : this.taille, s.i]); } this.garde(); g.audio.beep(); g.toast(n > 1 ? `${n} colis commandés : ils arrivent sur le tapis.` : `Colis pour la maison ${this.file[this.file.length - 1][0]} : il arrive sur le tapis.`);
  }
  dropPoint(ctx, x, y, z) {
    const g = this.game, l = ctx.lot, k = ctx.kit, w = 0.86, d = 0.53; this.homes.push(l); for (const i of TAILLES.keys()) modeleColis(l, i); this.homes.sort((a, b) => a.num - b.num);
    k.box('flat', x, y, z, w, 0.016, d, '#4a3726', { b: 0.004 }); k.box('flat', x, y + 0.012, z, w - 0.05, 0.007, d - 0.05, '#5b4430', { b: 0.002 }); const e = y + 0.0196; k.quad('atlas', [[x - w / 2 + 0.035, e, z + d / 2 - 0.035], [x + w / 2 - 0.035, e, z + d / 2 - 0.035], [x + w / 2 - 0.035, e, z - d / 2 + 0.035], [x - w / 2 + 0.035, e, z - d / 2 + 0.035]], '#fff', { slot: paillasson(l) }); for (const s of [-1, 1]) for (let i = 0; i < 26; i++) k.box('flat', x - w / 2 + (i + 0.5) * w / 26, y, z + s * (d / 2 + 0.01), 0.018, 0.009, 0.03, '#6b5138');
    const m = new THREE.MeshBasicMaterial({ color: '#4fe39a', transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }), fr = new THREE.Shape([[-0.62, -0.46], [0.62, -0.46], [0.62, 0.46], [-0.62, 0.46]].map(p => new THREE.Vector2(...p))); fr.holes.push(new THREE.Path([[-0.55, -0.39], [-0.55, 0.39], [0.55, 0.39], [0.55, -0.39]].map(p => new THREE.Vector2(...p)))); const F = new THREE.Mesh(new THREE.ShapeGeometry(fr).rotateX(-Math.PI / 2), m); F.position.set(x, y + 0.024, z); F.renderOrder = 6; F.visible = false; ctx.dyn.add(F);
    if (!this.degr) { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const q = c.getContext('2d'), G = q.createLinearGradient(0, 0, 0, 64); G.addColorStop(0, 'rgba(255,255,255,0)'); G.addColorStop(1, 'rgba(255,255,255,.75)'); q.fillStyle = G; q.fillRect(0, 0, 4, 64); this.degr = new THREE.CanvasTexture(c); } const bm = new THREE.MeshBasicMaterial({ color: '#4fe39a', map: this.degr, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }), Bm = new THREE.Mesh(new THREE.BoxGeometry(1.17, 1.3, 0.85, 1, 1, 1), [bm, bm, new THREE.MeshBasicMaterial({ visible: false }), new THREE.MeshBasicMaterial({ visible: false }), bm, bm]); Bm.position.set(x, y + 0.67, z); Bm.renderOrder = 6; Bm.visible = false; ctx.dyn.add(Bm);
    const D = { lot: l, ctx, x, y, z, a: 0, on: false }; (this.depots ||= []).push(D); const W = () => { const Z = ctx.zone; return [Z.x + x * Z.cos + z * Z.sin, Z.z - x * Z.sin + z * Z.cos]; };
    ctx.act({ boxes: [{ x0: x - 0.62, x1: x + 0.62, y0: y - 0.02, y1: y + 0.35, z0: z - 0.46, z1: z + 0.46 }], range: 3, sure() { return true; }, low: -0.6, label: () => this.carry && this.target === l ? 'Déposer le colis' : null, use: () => { const C = g.cargo, o = C.release(), [a, b] = W(); C.set(o, false, new THREE.Vector3(a, y + 0.022 + o.h.y, b), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ctx.zone.rot)); o.sleep = true; g.audio.thud(0.5); C.count(); C.sync(); this.valide(o, D); } });
    let t = 0, T = 0; ctx.tick(dt => {
      T += dt; if ((t -= dt) < 0) { t = 0.2; const [a, b] = W(), P = g.cam.position; D.on = false; for (const o of this.tous()) { const mine = o.target === l; if (o.st === 'hand') { if (mine) D.on = true; continue; } const q = o.g.getWorldPosition(V$2), r = Math.hypot(q.x - a, q.z - b); if (mine && r < 16) D.on = true; if (o.st !== 'on' || o.car || r > 1.35 || Math.abs(o.p.y - o.h.y - y) > 0.9) { if (o.mal === l && r > 2) o.mal = null; continue; } const calme = o.sleep || Math.hypot(...o.v) < 0.25; if (!calme) continue; if (mine) this.valide(o, D); else if (o.mal !== l) { o.mal = l; g.audio.beep(false); g.toast(`Mauvaise adresse : ce colis va à la maison ${o.target.num}.`); } } D.loin = (P.x - a) ** 2 + (P.z - b) ** 2 > 8100; }
      D.a += ((D.on || D.fin > 0 ? 1 : 0) - D.a) * Math.min(1, dt * 5); if (D.fin > 0) D.fin -= dt; F.visible = Bm.visible = D.a > 0.02 && !D.loin; if (F.visible) { m.opacity = D.a * (0.62 + 0.3 * Math.sin(T * 4)); bm.opacity = D.a * (0.2 + 0.07 * Math.sin(T * 4)); } return false;
    });
  }
  valide(o, D) {
    if (o.fini) return; const g = this.game, s = this.liv, n = D.lot.num, prix = this.prix[o.colis[1]] ?? this.prix[1]; o.fini = o.busy = 1; o.sleep = true; o.v = [0, 0, 0]; g.cargo.unrest(o); s.n++; s.g += prix; g.eco.s.done++; g.eco.move(prix, `Livraison M${n}`); g.audio.beep(); g.toast(`Livraison Maison ${n} validée  +${prix} €`); D.fin = 1.2; this.maj(); this.game.ph?.redraw(); let t = 0; const p = o.g.position.clone(), c = o.c.clone();
    g.reg.fx.push(dt => { t += dt; const e = Math.min(1, Math.max(0, (t - 0.35) / 0.55)), q = 1 - e * e; o.g.scale.setScalar(Math.max(0.001, q)); o.g.position.set(p.x + c.x * (1 - q), p.y + e * 0.28, p.z + c.z * (1 - q)); o.g.rotation.y += dt * e * 5; if (e >= 1) { g.cargo.remove(o); g.shadowDirty = true; this.maj(); return false; } });
  }
  build(zone, scene) {
    const { cfg } = this.game, r = rnd(cfg.seed + 90), B = worldBounds(cfg), k = new Kit(); k.cyl('gloss', 0, 0, 0, 0.034, 0.034, 0.11, 10, '#c0392b', { rz: 1.45, y: 0.034 }); const q = new THREE.IcosahedronGeometry(0.075, 1), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const s = 0.75 + 0.35 * Math.abs(Math.sin(p.getX(i) * 90 + p.getY(i) * 60)); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s); } q.computeVertexNormals(); k.geo('flat', q, '#efe7d5', { x: 0.17, y: 0.06, z: 0.06 }); k.box('flat', -0.12, 0.002, 0.12, 0.16, 0.012, 0.11, '#d9a441', { ry: 0.5 });
    const L = this.litter = Array.from({ length: 10 }, (_, i) => { const s = r() < 0.5 ? -1 : 1, x = B.x0 + 4 + (B.x1 - B.x0 - 8) * (i + r() * 0.8) / 10, z = cfg.roads[0].at + s * (cfg.road.width / 2 + 0.5 + r() * 1.1); return { x, z, on: true, m: mat4(x, cfg.road.curb, z, 0, r() * 7, 0) }; });
    const I = this.im = k.meshes().map(m => { const e = new THREE.InstancedMesh(m.geometry, m.material, L.length); e.receiveShadow = true; e.frustumCulled = false; scene.add(e); return e; });
    this.sync = () => { const z = new THREE.Matrix4().makeScale(0, 0, 0); I.forEach(e => { e.visible = this.job === 'entretien'; L.forEach((l, i) => e.setMatrixAt(i, l.on ? l.m : z)); e.instanceMatrix.needsUpdate = true; }); };
    for (const l of L) zone.acts.push({ zone, range: 2.7, boxes: [{ x0: l.x - 0.28, x1: l.x + 0.28, y0: 0.1, y1: 0.5, z0: l.z - 0.28, z1: l.z + 0.28 }], label: () => this.job === 'entretien' && l.on ? 'Ramasser le déchet' : null, use: g => { l.on = false; g.audio.grab(); g.eco.s.done++; g.eco.move(4, 'Entretien'); if (!this.left()) { g.toast('Trottoirs propres. Nouvelle tournée dans un instant.'); setTimeout(() => { L.forEach(e => e.on = true); this.sync(); }, 25000); } this.sync(); } }); this.sync();
  }
}

class Sound {
  start() {
    if (this.c) return this.c.resume(); const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = this.c = new A(); this.out = c.createGain(); this.out.gain.value = 0.7; this.out.connect(c.destination);
    const n = c.sampleRate * 2, b = this.nb = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const w = this.loop(320, 0.5, 0.05), l = c.createOscillator(), g = c.createGain(); l.frequency.value = 0.11; g.gain.value = 0.028; l.connect(g).connect(w.g.gain); l.start(); this.wind = w; this.pumpL = this.loop(150, 6, 0); const h = c.createOscillator(); h.type = 'sawtooth'; h.frequency.value = 52; h.connect(this.pumpL.f); h.start(); this.room = this.loop(118, 9, 0);
  }
  loop(f, q, v) { const c = this.c, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nb; s.loop = true; F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; g.gain.value = v; s.connect(F).connect(g).connect(this.out); s.start(); return { f: F, g }; }
  hit(f, q, v, t, type = 'bandpass', at = 0) { const c = this.c; if (!c) return; const s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(), n = c.currentTime + at; s.buffer = this.nb; F.type = type; F.frequency.value = f; F.Q.value = q; g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(v, n + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, n + t); s.connect(F).connect(g).connect(this.out); s.start(n, Math.random() * 1.5, t + 0.05); }
  tone(f, v, t, at = 0, type = 'sine') { const c = this.c; if (!c) return; const o = c.createOscillator(), g = c.createGain(), n = c.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(v, n + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, n + t); o.connect(g).connect(this.out); o.start(n); o.stop(n + t + 0.05); }
  step(k, run) { const v = (run ? 0.34 : 0.2) * (0.8 + Math.random() * 0.4); k === 'dur' ? (this.hit(210 + Math.random() * 60, 1.4, v * 1.5, 0.09), this.hit(1900, 0.8, v * 0.22, 0.05)) : (this.hit(850 + Math.random() * 250, 0.7, v * 0.75, 0.17), this.hit(2600, 0.6, v * 0.2, 0.12, 'bandpass', 0.03)); }
  door(g) { if (g) { this.hit(500, 1, 0.22, 0.35); this.hit(1800, 3, 0.12, 0.08); } else { this.hit(1500, 5, 0.3, 0.05); this.tone(210, 0.02, 0.5, 0.08, 'sawtooth'); this.tone(247, 0.014, 0.35, 0.3, 'sawtooth'); this.hit(180, 2, 0.4, 0.16, 'bandpass', 0.5); } }
  brew(t) { for (let i = 0; i < 6; i++) this.hit(260 + i * 14, 2.5, 0.3, 0.15, 'bandpass', i * 0.1); this.tone(58, 0.09, t, 0.68, 'triangle'); this.tone(116, 0.035, t, 0.68, 'sawtooth'); this.hit(1500, 2, 0.1, t, 'bandpass', 0.7); for (let i = 0; i < t * 5; i++) this.hit(420 + i * 22 + Math.random() * 90, 6, 0.13, 0.16, 'bandpass', 0.8 + i * 0.2); this.hit(2600, 1.2, 0.09, 0.35, 'bandpass', 0.7 + t); }
  sugar() { this.hit(3800, 1.5, 0.16, 0.08); this.hit(5200, 1.2, 0.09, 0.6, 'bandpass', 0.3); }
  stir() { for (let i = 0; i < 7; i++) this.hit(1500 + (i % 3) * 260, 7, 0.1, 0.07, 'bandpass', i * 0.2); }
  slide(o) { this.hit(900, 1.2, 0.16, 0.16); this.hit(o ? 420 : 260, 3, 0.22, 0.07, 'bandpass', 0.14); }
  latch(o) { this.hit(1700, 5, 0.18, 0.04); this.hit(o ? 380 : 230, 2.5, 0.24, 0.09, 'bandpass', 0.03); }
  spray(d) { this.hit(3200, 0.7, 0.32, d); this.hit(6200, 0.8, 0.2, d); }
  water(d) { this.hit(1500, 0.8, 0.14, d); this.hit(3400, 1, 0.08, d); }
  shutter(d) { this.tone(84, 0.07, d, 0, 'sawtooth'); this.tone(126, 0.03, d, 0, 'triangle'); this.hit(620, 1.5, 0.12, d); for (let i = 0; i < d * 7; i++) this.hit(1300 + Math.random() * 500, 5, 0.12, 0.05, 'bandpass', i / 7); }
  clip() { this.hit(2300, 6, 0.3, 0.04); this.hit(900, 4, 0.25, 0.05, 'bandpass', 0.03); }
  sip() { this.hit(1900, 1.5, 0.1, 0.5, 'bandpass', 0.45); this.hit(240, 4, 0.22, 0.12, 'bandpass', 1); }
  splash() { this.hit(700, 1, 0.3, 0.2); this.hit(1900, 1.4, 0.16, 0.3, 'bandpass', 0.04); }
  thud(v) { if (v < 0.03) return; this.hit(150 + Math.random() * 50, 1.3, 0.9 * v, 0.13); this.hit(520 + Math.random() * 200, 2, 0.4 * v, 0.07); }
  clunk() { this.hit(420, 4, 0.5, 0.09); this.hit(1700, 6, 0.25, 0.06, 'bandpass', 0.05); }
  grab() { this.hit(1200, 1, 0.2, 0.08); }
  beep(ok = true) { ok ? (this.tone(1318, 0.1, 0.12), this.tone(1760, 0.1, 0.22, 0.12)) : (this.tone(330, 0.1, 0.16, 0, 'square'), this.tone(262, 0.1, 0.24, 0.17, 'square')); }
  tick() { this.tone(950, 0.05, 0.05); }
  car(o) { o ? (this.hit(900, 4, 0.3, 0.05), this.hit(300, 1.5, 0.2, 0.2, 'bandpass', 0.03)) : (this.hit(95, 1.2, 1.1, 0.2), this.hit(420, 2, 0.4, 0.09), this.hit(1500, 5, 0.12, 0.05, 'bandpass', 0.03)); }
  ratchet(o) { for (let i = 0; i < (o ? 5 : 1); i++) this.hit(1900, 7, 0.22, 0.03, 'bandpass', i * 0.045); if (!o) this.hit(260, 2, 0.35, 0.1); }
  relay(o) { this.hit(o ? 2100 : 1600, 9, 0.16, 0.03); }
  crash(v) { this.hit(120, 0.8, 1.2 * v, 0.3); this.hit(700, 1, 0.7 * v, 0.2); this.hit(2600, 1.5, 0.35 * v, 0.28, 'bandpass', 0.03); }
  horn(on, aigu) { const c = this.c; if (!c) return; if (!this.hg) { this.hg = c.createGain(); this.hg.gain.value = 0; const F = c.createBiquadFilter(); F.type = 'lowpass'; F.frequency.value = 2200; this.hg.connect(F).connect(this.out); this.ho = [392, 494].map(f => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(this.hg); o.start(); return o; }); } this.ho.forEach((o, i) => o.frequency.value = (aigu ? [523, 622] : [392, 494])[i]); this.hg.gain.setTargetAtTime(on ? 0.16 : 0, c.currentTime, 0.012); }
  belt(k) { const c = this.c; if (!c) return; if (!this.bt) { if (!k) return; const l = this.loop(210, 2.2, 0), o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = 62; o.connect(l.f); o.start(); this.bt = l; } this.bt.g.gain.setTargetAtTime(k * 0.12, c.currentTime, 0.08); }
  ev(on, v, load, k, slip) {
    const c = this.c; if (!c) return; if (!this.eg) { const g = c.createGain(), F = c.createBiquadFilter(); g.gain.value = 0; F.type = 'lowpass'; F.frequency.value = 900; F.connect(g).connect(this.out); this.eg = { g, F, o: [[1, 'sine', 0.6], [1.5, 'triangle', 0.22], [6, 'sine', 0.1]].map(([m, t, a]) => { const q = c.createOscillator(), w = c.createGain(); q.type = t; w.gain.value = a; q.frequency.value = 150 * m; q.connect(w).connect(F); q.start(); return [q, m]; }), r: this.loop(240, 0.6, 0) }; }
    const E = this.eg, t = c.currentTime; for (const [q, m] of E.o) q.frequency.setTargetAtTime((118 + v * 27 + load * 26) * m, t, 0.07); E.F.frequency.setTargetAtTime(420 + v * 130 + load * 500, t, 0.08); E.g.gain.setTargetAtTime(on ? (v > 0.15 || load ? 0.018 + load * 0.034 + Math.min(0.022, v * 0.0022) : 0) : 0, t, 0.09); E.r.f.frequency.setTargetAtTime(k === 'dur' ? 210 + v * 14 : 430 + v * 18, t, 0.1); E.r.g.gain.setTargetAtTime(on || v > 0.2 ? Math.min(0.24, v * 0.017) : 0, t, 0.1);
  }
  evOn() { this.tone?.(660, 0.09, 0.1); setTimeout(() => this.tone?.(990, 0.09, 0.16), 110); }
  evOff() { this.tone?.(740, 0.07, 0.1); setTimeout(() => this.tone?.(494, 0.07, 0.16), 110); }
  engine() { const c = this.c; if (!c || this.en) return this.en; const g = c.createGain(), F = c.createBiquadFilter(), o = [[1, 'sawtooth', 0.5], [0.5, 'square', 0.32], [2, 'triangle', 0.25]].map(([k, t, v]) => { const q = c.createOscillator(), a = c.createGain(); q.type = t; q.frequency.value = 27 * k; a.gain.value = v; q.connect(a).connect(F); q.start(); return [q, k]; }); F.type = 'lowpass'; F.frequency.value = 300; F.Q.value = 1.2; g.gain.value = 0; F.connect(g).connect(this.out); const am = c.createOscillator(), ag = c.createGain(); am.frequency.value = 13; ag.gain.value = 0.03; this.roll = this.loop(240, 0.6, 0); this.skid = this.loop(900, 2.5, 0); return this.en = { g, F, o }; }
  engineOn() { this.engine(); for (let i = 0; i < 5; i++) this.hit(180 + i * 12, 3, 0.45, 0.09, 'bandpass', i * 0.1); this.hit(130, 1.2, 0.8, 0.45, 'bandpass', 0.5); }
  engineOff() { if (this.en) this.hit(90, 1.5, 0.5, 0.35); }
  drive(on, rpm, load, v, k, slip, seat, d) { const e = this.en, c = this.c; if (!e || !c) return; const t = c.currentTime, far = seat ? 1 : 1 / (1 + d * d * 0.03); for (const [q, m] of e.o) q.frequency.setTargetAtTime(Math.max(8, rpm / 60 * 2 * m), t, 0.04); e.F.frequency.setTargetAtTime((seat ? 190 : 340) + rpm * 0.1 + load * 420, t, 0.06); e.g.gain.setTargetAtTime(on ? (0.075 + load * 0.075) * far : 0, t, 0.08); this.roll.f.frequency.setTargetAtTime(k === 'dur' ? 190 + v * 9 : 420 + v * 14, t, 0.1); this.roll.g.gain.setTargetAtTime(Math.min(0.34, v * 0.017) * far, t, 0.1); this.skid.g.gain.setTargetAtTime(slip > 0.9 ? Math.min(0.2, slip * 0.05) * (k === 'dur' ? 1 : 0.5) : 0, t, 0.06); }
  set(l, v) { if (this.c) this[l].g.gain.setTargetAtTime(v, this.c.currentTime, 0.12); }
}

const cle = l => l.num ?? l.id;

const C = { sol: '#18222a', lot: '#23313b', bord: '#31434f', acces: '#51636e', bati: '#5f7482', ombre: '#0f171d', trot: '#3b4a55', route: '#c9d3d8', axe: '#7f8d96', fil: '#27c3ff', noir: '#07131b', moi: '#ff8a3d', ambre: '#d6a21f' }, clamp$1 = (v, a, b) => Math.min(b, Math.max(a, v)), ang = a => Math.atan2(Math.sin(a), Math.cos(a)), H2 = Math.hypot;
const metres = d => (d < 30 ? Math.round(d) : Math.round(d / 5) * 5) + ' m';
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };

class Gps {
  constructor(game) { this.game = game; this.S = {}; this.T = 0; this.x = this.z = this.a = 0; this.neuf = 1; this.but = null; this.tr = []; this.et = { k: 'libre', n: 0, q: 0 }; this.refaire(); }

  refaire() {
    const g = this.game, cfg = g.cfg, RS = this.R = g.reseau; this.L = [];
    for (const l of cfg.lots) {
      const [w, d] = (l.size || [cfg.grid.w, cfg.grid.d]).map(e => e / 2), R = l.bati;
      const t = lotTransform(l, cfg), c = Math.cos(t.rot), s = Math.sin(t.rot), W = (x, z) => [t.x + x * c + z * s, t.z - x * s + z * c], ctx = g.ctxs.find(q => q.lot === l), D = g.activities.depots?.find(q => q.lot === l), b = g.bays?.find(q => q.lot === l.id && q.type === 'quai'), bx = b && ((b.x - t.x) * c - (b.z - t.z) * s), ex = l.acces ?? D?.x ?? bx ?? 0, B = R ? { r: Array.from({ length: Math.round((R[3] - R[2]) * 4) }, (_, i) => [R[0], R[2] + i / 4, R[1] - R[0]]), c: 0.25, m: [(R[0] + R[1]) / 2, (R[2] + R[3]) / 2], z1: R[3] } : empreinte(ctx);
      const col = (ctx?.zone.col || []).filter(q => q.on && q.y1 > 0.5 && q.z1 > d - 2 && q.z0 < d + 0.2), pris = x => col.some(q => q.x0 < x + 0.8 && q.x1 > x - 0.8); let gx = ex; for (let i = 0; i < 60 && pris(gx); i++) gx = ex + (i % 2 ? 1 : -1) * Math.ceil((i + 1) / 2) * 0.4;
      const G = W(gx, d - 0.6), but = D ? W(D.x, D.z) : b ? W(bx, 3.4) : W(ex, Math.min(d - 3, B.z1 + 1)), d0 = -d - (l.extend || 0); this.L.push({ l, t, c, s, W, w, d0, d1: d, G, but, B, p: W(...(l.icone || B.m)), j: this.proj(...G), num: l.num, dans: (x, z) => { const X = x - t.x, Z = z - t.z, a = X * c - Z * s, b = X * s + Z * c; return Math.abs(a) < w && b > d0 && b < d; } });
    }
    this.nb = this.L.length; for (const l of cfg.espaces || []) { const p = l.pos; this.L.push({ l, p, G: p, but: p, libre: 1, j: this.proj(...p), dans: (x, z) => RS.cl(x, z) > 2 }); }
    for (const q of RS.pk) this.L.push({ l: { type: 'parking', name: q.nom }, p: q.c, G: q.c, but: q.c, libre: 1, Z: q.Z, j: this.proj(...q.c), dans: (x, z) => { let o = false; for (let i = 0, P = q.Z, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) o = !o; return o; } });
    this.N = RS.R.map((r, i) => { const P = r.n.map(({ s, n }) => [s, 'c' + n.i]); this.L.slice(0, this.nb).forEach((L, k) => L.j.r === i && P.push([L.j.t, 'l' + k])); return P.sort((a, b) => a[0] - b[0]); });
    this.depot = this.L.find(L => L.l.type === 'depot'); this.fond();
  }
  proj(x, z) { let b = null; this.R.R.forEach((q, r) => { if (q.cl === 'bret' || q.cl === 'acc') return; const p = q.proj(x, z, b ? b.d : 1e9); if (p && (!b || p.d < b.d)) b = { r, ...p }; }); return b; }
  chez(x, z) { return this.L.find(L => L.dans(x, z)); }

  fond() {
    const g2 = this.game, b = etendue(g2.cfg), RS = this.R, M = 6, x0 = b.x0 - M, z0 = b.z0 - M, w = b.x1 - b.x0 + M * 2, h = b.z1 - b.z0 + M * 2, k = Math.min(4, 2800 / Math.max(w, h)), c = toile(w * k, h * k), g = c.getContext('2d'); this.F = { c, x0, z0, w, h, k }; g.scale(k, k); g.translate(-x0, -z0);
    const aire = (A, f, e) => { g.beginPath(); for (const P of A) { P.forEach((p, i) => i ? g.lineTo(p.X / 1000, p.Y / 1000) : g.moveTo(p.X / 1000, p.Y / 1000)); g.closePath(); } g.fillStyle = f; g.fill('evenodd'); if (e) { g.lineWidth = 0.5; g.strokeStyle = e; g.stroke(); } };
    g.fillStyle = C.sol; g.fillRect(x0, z0, w, h); g.lineJoin = g.lineCap = 'round'; aire(RS.W, C.trot); aire(RS.pelouse, '#2f5a3c', '#3f7350'); aire(RS.allees, '#8f8a70'); const L0 = this.L.slice(0, this.nb);
    for (const L of L0) { const P = [L.W(-L.w + 0.5, L.d0), L.W(L.w - 0.5, L.d0), L.W(L.w - 0.5, L.d1), L.W(-L.w + 0.5, L.d1)]; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = C.lot; g.fill(); g.lineWidth = 0.5; g.strokeStyle = C.bord; g.stroke(); g.lineWidth = 3.4; g.strokeStyle = C.acces; g.beginPath(); g.moveTo(...L.but); g.lineTo(...L.G); g.lineTo(...L.j.p); g.stroke(); }
    aire(RS.PK, '#46545f', '#5d6d78'); g.lineWidth = 0.3; g.strokeStyle = '#93a1aa'; for (const p of RS.places) { g.save(); g.translate(p.x, p.z); g.rotate(p.a); g.strokeRect(-p.w / 2, -2.5, p.w, 5); g.restore(); }
    aire(RS.chaussee, C.route); this.traits(g, C.axe, 0.5, [3, 4], r => r.cl !== 'bret' && r.cl !== 'acc'); for (const q of RS.ponts) { let P = q.sous(q.po - 64, q.po + 64); const tr = l => { g.lineWidth = l; g.lineCap = 'butt'; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); }; g.strokeStyle = C.trot; tr(q.h * 2 + 2); g.strokeStyle = C.route; tr(q.h * 2); P = q.sous(q.po - 14, q.po + 14); g.strokeStyle = C.noir; tr(q.h * 2 + 3); g.strokeStyle = '#eef3f5'; tr(q.h * 2 + 0.4); }
    for (const l of g2.cfg.espaces || []) if (l.jeu) { const t = lotTransform(l), [x, z, a, b] = l.jeu; g.save(); g.translate(t.x, t.z); g.rotate(-t.rot); g.translate(x, z); g.fillStyle = '#b3573a'; g.fillRect(-a / 2, -b / 2, a, b); g.strokeStyle = '#f3ede0'; g.lineWidth = 0.5; g.strokeRect(-a / 2 + 1.2, -b / 2 + 1.2, a - 2.4, b - 2.4); g.beginPath(); g.moveTo(-a / 2 + 1.2, 0); g.lineTo(a / 2 - 1.2, 0); g.moveTo(2.2, 0); g.arc(0, 0, 2.2, 0, 7); for (const e of [-1, 1]) { g.moveTo(3.6, e * (b / 2 - 1.2)); g.arc(0, e * (b / 2 - 1.2), 3.6, 0, Math.PI, e > 0); } g.stroke(); g.restore(); }
    for (const L of L0) { g.save(); g.translate(L.t.x, L.t.z); g.rotate(-L.t.rot); for (const [e, f] of [[0.45, C.ombre], [0, C.bati]]) { g.fillStyle = f; for (const [x, z, n] of L.B.r) g.fillRect(x - e, z - e, n + 2 * e, L.B.c + 2 * e + 0.2); } g.restore(); }
    const n = RS.id.n10; this.ec = [160, 700, 1080, 1560].map(x => { const p = n.proj(...m([x, 760])); return n.at(p.t); });
  }
  traits(g, f, l, T, ok) { g.strokeStyle = f; g.lineWidth = l; g.lineCap = 'butt'; if (T) g.setLineDash(T); g.beginPath(); for (const r of this.R.R) if (ok(r)) r.P.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.setLineDash([]); g.lineCap = 'round'; }
  routes(g) { for (const r of this.R.dehors) this.traits(g, C.route, r.h * 2, null, q => q === r); this.traits(g, C.axe, 0.5, [3, 4], q => this.R.dehors.includes(q)); }

  dist(x, z) {
    const ici = this.chez(x, z), D = new Map(), de = new Map(); let d0, A, pre = [[x, z]]; if (ici && !ici.libre && (x - ici.t.x) * ici.s + (z - ici.t.z) * ici.c < ici.d1 - 2.5) { A = ici.j; d0 = H2(ici.G[0] - x, ici.G[1] - z) + A.d; pre.push(ici.G); } else { A = this.proj(x, z); d0 = A.d; } pre.push(A.p);
    const F = [], vu = new Set(), pose = (n, c, v) => { if (c < (D.get(n) ?? 1e9) - 1e-6) { D.set(n, c); de.set(n, v); F.push(n); } }; for (const [t, n] of this.N[A.r]) pose(n, d0 + Math.abs(t - A.t), [null, A.r, A.t, t]);
    while (F.length) { let i = 0; F.forEach((n, k) => { if (D.get(n) < D.get(F[i])) i = k; }); const n = F.splice(i, 1)[0]; if (vu.has(n)) continue; vu.add(n); this.N.forEach((P, r) => { const e = P.find(q => q[1] === n); if (e) for (const [t, o] of P) if (o !== n) pose(o, D.get(n) + Math.abs(t - e[0]), [n, r, e[0], t]); }); }
    return { ici, pre, D, de, x, z };
  }
  ligne(q, L) {
    const direct = H2(L.but[0] - q.x, L.but[1] - q.z); if (q.ici === L) return { d: direct, p: [[q.x, q.z], L.but] }; const k = 'l' + this.L.indexOf(L), S = []; let e = q.de.get(k); while (e) { S.unshift(this.R.R[e[1]].sous(e[2], e[3])); e = e[0] ? q.de.get(e[0]) : null; }
    const p = [...q.pre, ...S.flat(), L.j.p, L.G, L.but].filter((e, i, a) => !i || H2(e[0] - a[i - 1][0], e[1] - a[i - 1][1]) > 0.05); return { d: (q.D.get(k) ?? 1e9) + L.j.d + H2(L.G[0] - L.but[0], L.G[1] - L.but[1]), p };
  }

  calcul() {
    const g = this.game, A = g.activities, q = this.dist(this.px, this.pz), main = A.carry || (g.cargo?.held?.log ? g.cargo.held : null), B = new Map(), sol = []; let n = 0, nd = 0; for (const o of g.logi ? [...A.tous(), ...g.logi.tous()] : A.tous()) { if (o.car || o.st === 'hand') { n++; B.set(cle(o.target), (B.get(cle(o.target)) || 0) + 1); if (!o.log) nd++; } else if (o.st === 'on') { const p = o.g.getWorldPosition(V$1), H = this.chez(p.x, p.z); if (H !== this.depot && !(o.log && H?.l.type === 'entrepot')) sol.push([p.x, p.z]); } }
    this.du = B; this.sol = sol; const C2 = this.L.filter(L => L.l && B.has(cle(L.l)) && (!main || cle(main.target) === cle(L.l))).map(L => ({ L, ...this.ligne(q, L) })).sort((a, b) => a.d - b.d); let R = C2[0]; const garde = C2.find(e => e.L === this.but); if (R && garde && garde.d < R.d + 6) R = garde; const att = A.attente() - nd; this.ici = q.ici;
    if (R) { this.but = R.L; this.tr = R.p; this.et = { k: 'maison', n, q: att, d: R.d, t: R.L.num ? 'Maison ' + R.L.num : g.logi?.nom(R.L.l.id) || R.L.l.name }; } else { this.but = null; const D = this.depot, lm = g.logi?.restants() && !sol.length ? this.L.find(L => L.l.type === 'entrepot') : null, DD = lm || D, r = DD && (lm || A.job === 'livreur' && !sol.length) && q.ici !== DD ? this.ligne(q, DD) : null; this.tr = r ? r.p : []; this.et = r ? { k: 'depot', n, q: att, d: r.d, t: lm ? 'Entrepôt' : 'Dépôt', L: DD } : { k: 'libre', n, q: att, t: sol.length ? 'Colis au sol' : (q.ter = !q.ici && g.immo?.ou(this.px, this.pz)) ? q.ter.nom : q.ici ? q.ici.num ? 'Maison ' + q.ici.num : q.ici.l.name : this.R.nom(this.px, this.pz) || g.cfg.name }; }
    const e = this.et, pl = e.n > 1 ? 's' : ''; e.dl = e.d ? metres(e.d) : ''; e.l = e.k === 'maison' ? `Prochaine : ${e.t} — ${e.dl}` : e.k === 'depot' ? `Retour : ${e.t} — ${e.dl}` : e.t; e.s = e.k === 'maison' ? `${e.n} colis restant${pl}` + (e.q ? `, ${e.q} au dépôt` : '') : sol.length ? `${sol.length} colis à ramasser` : e.q ? `${e.q} colis à charger` : A.job === 'livreur' ? 'Aucun colis à livrer' : this.quart(e.t);
  }

  quart(t) { const q = this.R.quartier(this.px, this.pz); return q && q !== t ? q : 'Carte libre'; }
  update(dt) {
    const g = this.game, v = g.veh, p = g.player.pos, y = g.player.yaw; this.T += dt; this.px = v ? v.x : p.x; this.pz = v ? v.z : p.z; const a = v ? -v.yaw : Math.atan2(-Math.cos(y), -Math.sin(y)), k = this.neuf || H2(this.px - this.x, this.pz - this.z) > 8 ? 1 : 1 - Math.exp(-dt * 13); this.neuf = 0; this.x += (this.px - this.x) * k; this.z += (this.pz - this.z) * k; this.a += ang(a - this.a) * k; if ((this.ct = (this.ct || 0) - dt) < 0) { this.ct = 0.12; this.calcul(); }
    this.zoom = (this.zoom ?? 1) + ((v ? 1 + clamp$1(Math.abs(v.u) * 0.03, 0, 0.45) : 0.95) - (this.zoom ?? 1)) * (1 - Math.exp(-dt * 2)); this.hud(dt);
  }
  signe() { return [this.x.toFixed(1), this.z.toFixed(1), this.a.toFixed(2), this.et.l, this.et.s, this.game.immo?.v, this.et.k === 'maison' ? (this.T * 15 | 0) : 0].join(); }

  badge(k, u, on) {
    const id = k + u + on; if (this.S[id]) return this.S[id]; const c = toile(u * 2 + 6, u * 2 + 6), g = c.getContext('2d'), m = c.width / 2, P = POI[k], bx = (r, f, q) => { g.fillStyle = f; g.beginPath(); g.roundRect(m - r, m - r, 2 * r, 2 * r, q); g.fill(); }; bx(u + 2, C.noir, u * 0.5);
    if (P) { bx(u, P[1], u * 0.42); g.translate(m, m); g.scale(u / 24, u / 24); g.fillStyle = g.strokeStyle = '#fff'; g.lineJoin = g.lineCap = 'round'; P[2](g); if (P[3]) { g.fillStyle = P[1]; P[3](g); } } else { bx(u, on ? C.fil : '#eef3f5', u * 0.3); g.textAlign = 'center'; g.textBaseline = 'middle'; text(g, k, m, m + u * 0.08, u * 1.62, C.noir, 800); } return this.S[id] = c;
  }

  dessin(g, W, H, { s = 4, u = 16, noms = false, plan: pl = 0 } = {}) {
    const F = this.F, cx = W / 2, cy = H / 2, ox = pl ? F.x0 + F.w / 2 : this.x, oz = pl ? F.z0 + F.h / 2 : this.z, X = x => cx + (x - ox) * s, Y = z => cy + (z - oz) * s; g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip(); g.fillStyle = C.sol; g.fillRect(0, 0, W, H);
    g.save(); g.translate(X(0), Y(0)); g.scale(s, s); this.routes(g); g.restore(); g.drawImage(F.c, X(F.x0), Y(F.z0), F.w * s, F.h * s); this.game.immo?.carte(g, X, Y, s, u);
    if (this.tr.length) { const P = this.tr, mais = this.et.k === 'maison', tr = () => { g.beginPath(); g.moveTo(X(this.x), Y(this.z)); for (let i = 1; i < P.length; i++) g.lineTo(X(P[i][0]), Y(P[i][1])); g.stroke(); }; g.lineJoin = g.lineCap = 'round'; if (mais) { g.strokeStyle = C.noir; g.lineWidth = u * 0.72; tr(); g.strokeStyle = C.fil; g.lineWidth = u * 0.42; tr(); } else { g.strokeStyle = C.noir; g.lineWidth = u * 0.42; g.setLineDash([u * 0.5, u * 0.75]); tr(); g.strokeStyle = C.ambre; g.lineWidth = u * 0.24; tr(); g.setLineDash([]); } const e = P[P.length - 1]; g.fillStyle = C.noir; g.beginPath(); g.arc(X(e[0]), Y(e[1]), u * 0.42, 0, 7); g.fill(); g.fillStyle = mais ? C.fil : C.ambre; g.beginPath(); g.arc(X(e[0]), Y(e[1]), u * 0.26, 0, 7); g.fill(); }
    for (const p of pl ? this.ec.filter((e, i) => i % 3 === 0) : this.ec) { const x = X(p.x), y = Y(p.z), w = u * 1.5, h = u * 0.95; if (x < -w || x > W + w || y < -h || y > H + h) continue; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x - w - 1.5, y - h - 1.5, 2 * w + 3, 2 * h + 3, h * 0.4); g.fill(); g.fillStyle = '#b3261e'; g.beginPath(); g.roundRect(x - w, y - h, 2 * w, 2 * h, h * 0.35); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; text(g, 'N10', x, y + 1, u * 1.35, '#fff', 800); }
    for (const [x, z] of this.sol || []) { g.fillStyle = C.noir; g.fillRect(X(x) - u * 0.42, Y(z) - u * 0.42, u * 0.84, u * 0.84); g.fillStyle = '#e8b36a'; g.fillRect(X(x) - u * 0.3, Y(z) - u * 0.3, u * 0.6, u * 0.6); }
    const m$1 = u + 5, put = [], O = this.L.map(L => { const du = !!L.l && !!this.du?.has(cle(L.l)), but = L === this.but || this.et.k === 'depot' && L === (this.et.L || this.depot), x = X(L.p[0]), y = Y(L.p[1]), hors = x < m$1 || x > W - m$1 || y < m$1 || y > H - m$1; if (!hors) put.push([x, y]); return { L, du, but, x, y, hors, o: but ? 2 : du ? 1 : 0 }; }).sort((a, b) => a.o - b.o);
    if (pl) for (const [n, a, b] of plan.noms) { const [x, z] = m([a, b]); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = u * 0.8; g.strokeStyle = C.noir; g.font = `700 ${u * 2.3}px ${FONT}`; g.strokeText(n, X(x), Y(z)); text(g, n, X(x), Y(z), u * 2.3, '#f4f7f8', 700); }
    for (const { L, du, but, o, hors, ...q } of O) {
      if (pl && !L.libre && !o && !/^(agence|tatoueur|bar|entrepot|meubles)$/.test(L.l.type)) continue;
      let { x, y } = q; if (hors && !o) { const e = Math.max(m$1 - x, x - W + m$1, m$1 - y, y - H + m$1); if (e > u * 2.2 && (!noms || L.num || !POI[L.l.type])) continue; } if (hors) { x = clamp$1(x, m$1, W - m$1); y = clamp$1(y, m$1, H - m$1); const y0 = y, sens = y > H / 2 ? -1 : 1; for (let i = 1; i < 6 && put.some(q => Math.abs(q[0] - x) < u * 2.2 && Math.abs(q[1] - y) < u * 2.2); i++) y = clamp$1(y0 + sens * i * u * 1.1, m$1, H - m$1); put.push([x, y]); }
      if (but && (L.num || du)) { const f = 0.5 + 0.5 * Math.sin(this.T * 4.2); g.fillStyle = `rgba(39,195,255,${0.34 - 0.22 * f})`; g.beginPath(); g.arc(x, y, u * (1.45 + 0.55 * f), 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = u * 0.16; g.beginPath(); g.roundRect(x - u - 1, y - u - 1, 2 * u + 2, 2 * u + 2, u * 0.34); g.stroke(); }
      const b = this.badge(L.num ? String(L.num) : POI[L.l.type] ? L.l.type : (L.l.name || '?')[0], u, du); g.drawImage(b, Math.round(x - b.width / 2), Math.round(y - b.height / 2)); if (L.num) this.game.immo?.maisons(g, x, y, u, L.l.id); if (noms && !hors && !L.num) { g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 7; g.strokeStyle = C.noir; g.font = `700 27px ${FONT}`; const n = POI[L.l.type]?.[0] || L.l.name; const yn = y < u + 40 ? y + u + 18 : y - u - 18, xn = clamp$1(x, g.measureText(n).width / 2 + 8, W - g.measureText(n).width / 2 - 8); g.strokeText(n, xn, yn); text(g, n, xn, yn, 27, '#f4f7f8', 700); }
    }
    g.translate(X(this.x), Y(this.z)); g.rotate(this.a); g.scale(u / 17, u / 17); g.beginPath(); g.moveTo(20, 0); g.lineTo(-14, 14); g.lineTo(-7, 0); g.lineTo(-14, -14); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = C.noir; g.stroke(); g.lineWidth = 4.5; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = C.moi; g.fill(); g.restore();
  }

  brancher(el) {
    this.el = el; this.cv = el.querySelector('canvas'); this.g2 = this.cv.getContext('2d'); [this.e1, this.e2, this.e3, this.e4] = ['.gt', '.gd', '.gs', '.gb'].map(q => el.querySelector(q)); this.ht = 0; const non = e => { e.preventDefault(); e.stopPropagation(); };
    for (const n of ['touchstart', 'touchmove', 'touchend', 'mousedown', 'click', 'pointerup', 'pointermove']) el.addEventListener(n, non, { passive: false }); el.addEventListener('pointerdown', e => { non(e); const b = el.getBoundingClientRect(); this.basculer(!this.gr || !this.pl && !(e.clientX > b.right - 44 && e.clientY > b.bottom - 44)); }); addEventListener('resize', () => this.vo = '');
  }
  mode() { const v = this.game.veh; return v && !v.vue.dehors ? 'min' : 'mini'; }
  basculer(o = !this.gr) { this.pl = o && this.gr ? 1 : 0; this.gr = o ? this.pl ? 20 : 12 : 0; this.game.audio.tick(); this.ht = 0; this.hud(0); }
  hud(dt) {
    if (!this.el || !this.game.on) return; const md = this.mode(); if (md !== this.md) { this.md = md; this.gr = 0; this.ht = 0; } if (this.gr) this.gr = Math.max(0, this.gr - dt); if ((this.ht -= dt) > 0) return; this.ht = this.game.slow ? 0.1 : 0.06;
    const o = this.gr ? this.pl ? 'grand plan' : 'grand' : md, e = this.et, B = document.body.classList; if (o !== this.vo) { this.vo = o; this.el.className = o + (e.k === 'maison' ? ' act' : ''); B.toggle('gps', o !== 'min'); B.toggle('gpsg', !!this.gr); this.el.setAttribute('aria-expanded', !!this.gr); this.hs = this.ht1 = ''; const r = Math.min(2, devicePixelRatio || 1), w = Math.round(this.cv.clientWidth * r), h = Math.round(this.cv.clientHeight * r); if (w && (this.cv.width !== w || this.cv.height !== h)) { this.cv.width = w; this.cv.height = h; } this.r = r; } if (B.contains('ph') || B.contains('foc')) return;
    const t = [e.t, e.dl, e.s, e.k, e.n].join(); if (t !== this.ht1) { this.ht1 = t; this.e1.textContent = e.t; this.e2.textContent = e.dl; this.e3.textContent = e.k === 'maison' && e.q ? `${e.n} colis + ${e.q} au dépôt` : e.s; this.e4.textContent = e.n || ''; this.el.setAttribute('aria-label', `Carte du village. ${e.l}. ${e.s}. Toucher pour ${this.gr ? this.pl ? 'réduire' : 'voir toute la ville' : 'agrandir'}.`); this.el.classList.toggle('act', e.k === 'maison'); } if (o === 'min') return;
    const s = this.signe(); if (s === this.hs) return; this.hs = s; const r = this.r, G = !!this.gr, W = this.cv.width, H = this.cv.height; this.dessin(this.g2, W, H, this.pl ? { s: Math.min(W / this.F.w, H / this.F.h), u: 6 * r, plan: 1 } : { s: (G ? e.k === 'maison' ? 1.7 : 1.05 : 1.4) * r / this.zoom, u: (G ? 10 : 7.5) * r });
  }
}
const V$1 = new THREE.Vector3();

function ecranNav(game, w, h) {
  const W = 512, H = Math.round(512 * h / w), B = 118, cv = toile(W, H), g = cv.getContext('2d', { alpha: false }), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.35, 1.35, 1.35) })); m.name = 'ecran_gps'; let t = 0, on = 1, sg = ''; const off = () => { g.fillStyle = '#05080a'; g.fillRect(0, 0, W, H); tex.needsUpdate = true; };
  m.userData.refresh = (dt, act) => { if (!act) { if (on) { on = 0; sg = ''; off(); } return; } if ((t -= dt) > 0 || !game.gps) return; t = game.slow ? 0.12 : 0.062; const G = game.gps, e = G.et, s = G.signe(); if (s === sg) return; sg = s; on = 1; G.dessin(g, W, H - B, { s: 3.3 / G.zoom, u: 21 }); g.fillStyle = '#0b1015'; g.fillRect(0, H - B, W, B); g.fillStyle = e.k === 'maison' ? C.fil : e.k === 'depot' ? C.ambre : '#2a3742'; g.fillRect(0, H - B, W, 4); g.textBaseline = 'middle'; g.textAlign = 'left'; const d = e.dl; text(g, e.k === 'maison' ? `Prochaine : ${e.t}` : e.k === 'depot' ? 'Retour : ' + e.t : e.t, 18, H - B + 40, 45, '#fff', 700, d ? 346 : 476); text(g, e.s, 18, H - 27, 35, '#a9b8c1', 600, 476); if (d) { g.textAlign = 'right'; text(g, d, W - 18, H - B + 40, 47, e.k === 'maison' ? C.fil : '#f0c24a', 800, 116); } tex.needsUpdate = true; };
  m.userData.canvas = cv; off(); return m;
}

const V = new THREE.Vector3(), W = new THREE.Vector3(), N = [0, 0, 0], UP = new THREE.Vector3(0, 1, 0), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-'), low = s => /^[A-ZÉ]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const mark = g => Object.fromEntries(Object.entries(g).map(([k, b]) => [k, [b.p.length / 3, b.i.length]]));
const span = (g, a) => { const r = {}; for (const [k, b] of Object.entries(g)) { const [v, i] = a[k] || [0, 0]; if (b.i.length > i) r[k] = [v, b.p.length / 3, i, b.i.length]; } return r; };
const bounds = (g, r) => { const b = { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, z0: 1e9, z1: -1e9 }; for (const k in r) { if (/^(ao|drift)/.test(k)) continue; const p = g[k].p; for (let i = r[k][0] * 3; i < r[k][1] * 3; i += 3) { b.x0 = Math.min(b.x0, p[i]); b.x1 = Math.max(b.x1, p[i]); b.y0 = Math.min(b.y0, p[i + 1]); b.y1 = Math.max(b.y1, p[i + 1]); b.z0 = Math.min(b.z0, p[i + 2]); b.z1 = Math.max(b.z1, p[i + 2]); } } return b; };
const grow = (b, e) => ({ x0: b.x0 - e, x1: b.x1 + e, y0: b.y0 - e, y1: b.y1 + e, z0: b.z0 - e, z1: b.z1 + e });
const box = b => Object.assign(b, { ly0: b.y0, ly1: b.y1 });

class InteractionRegistry {
  constructor(game) {
    this.game = game; this.props = []; this.ids = new Map(); this.run = new Set(); this.mv = null; this.vt = 0; this.fx = [];
    this.pad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#7dffc4', transparent: true, opacity: 0.32, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 })); this.pad.visible = false; this.pad.renderOrder = 6; game.scene.add(this.pad);
    this.putAct = { label: () => this.mv && !this.mv.fige ? 'Poser' : null, use: () => this.drop() };
  }
  registerProp(ctx, n, x, y, z, ry, fn, o = {}) { return this.register(ctx, n, x, y, z, ry, fn, { pickable: true, movable: false, ...o }); }
  registerFurniture(ctx, n, x, y, z, ry, fn, o = {}) { return this.register(ctx, n, x, y, z, ry, fn, { pickable: false, movable: true, ...o }); }
  id(ctx, n) { const s = `${ctx.lot.id}:${slug(n)}`, c = (ctx.pn ||= {})[s] = (ctx.pn[s] || 0) + 1; return s + c; }

  register(ctx, n, x, y, z, ry, fn, o) {
    const L = new Kit(), T = ctx.kit.T.clone().multiply(mat4(x, y, z, 0, ry, 0)), P = { ...o, id: this.id(ctx, n), n, ctx, L, T, parts: [], kids: [], stores: [], acts: [], items: [], gone: false, live: null, open: 0 };
    L.int = ctx.kit.int || !!o.in; L.z = ctx.kit.z; L.al = ctx.kit.al; P.zone = { id: P.id, P, x: 0, z: 0, rot: 0, cos: 1, sin: 0, r: 4, col: L.col, acts: P.acts }; fn(L, this.api(P)); P.r = span(L.g, {}); P.box = bounds(L.g, P.r); if (!Number.isFinite(P.box.x0)) throw new Error('objet vide : ' + n);
    if (!P.wall && !P.free) { const d = P.box.y0; if (Math.abs(d) > 1e-5) { T.multiply(mat4(0, -d, 0)); } }
    P.box = grow(P.box, 0); for (const c of L.col) { c.ly0 = c.y0; c.ly1 = c.y1; c.P = P; }
    if (P.pickable) { const U = P.use?.label ? P.use : null; if (!P.silent) this.api(P).raw({ boxes: [grow(P.box, P.pad ?? 0.012)], range: 2.5, own: !U, label: U ? () => this.txt(P.use.label, P) : () => this.free() ? `Prendre : ${low(P.n)}` : null, use: U ? () => P.use.run(P, null) : () => this.grab(P) }); }
    else if (P.use) this.api(P).raw({ boxes: [grow(P.use.box || P.box, 0.01)], range: 2.5, label: () => this.txt(P.use.label, P), use: () => P.use.run(P, null) });
    this.props.push(P); this.ids.set(P.id, P); (ctx.props ||= []).push(P); return P;
  }
  txt(l, a) { return typeof l === 'function' ? l(a) : l; }
  free() { const g = this.game; return !g.cargo?.held && !g.hand.busy(); }

  api(P) {
    if (P.api) return P.api; const R = this, g = this.game, L = P.L, p = P.api = {
      P, game: g, zone: P.zone, lot: P.ctx.lot,
      get dyn() { return R.root(P); },
      off: [0, 0, 0], sh(b) { const [x, y, z] = p.off; return { x0: b.x0 + x, x1: b.x1 + x, y0: b.y0 + y, y1: b.y1 + y, z0: b.z0 + z, z1: b.z1 + z }; },
      act(a) { a.boxes = a.boxes.map(p.sh); return p.raw(a); },
      raw(a) { a.range ??= 2.3; a.P = P; a.zone = P.zone; a.lb = (a.boxes || []).map(b => box({ ...b })); if (!Object.getOwnPropertyDescriptor(a, 'boxes')?.get) Object.defineProperty(a, 'boxes', { get: () => a.lb, configurable: true }); P.acts.push(a); return a; },
      tick: f => P.ctx.tick(f),
      part(o, fn) { const m = mark(L.g); fn(L); const q = { t: 0, to: 0, sp: 2.4, ...o, P, r: span(L.g, m) }; q.b = bounds(L.g, q.r); q.at = (q.at || [0, 0, 0]).map((v, i) => q.at ? v + p.off[i] : 0); P.parts.push(q); R.partAct(q); return q; },
      child(n, fn, o = {}) { const m = mark(L.g); fn(L); const c = { ...o, n, P, r: span(L.g, m), id: P.idc = (P.idc || 0) + 1, gone: false }; c.b = bounds(L.g, c.r); c.id = `${P.id}/${c.id}`; P.kids.push(c); R.ids.set(c.id, c); p.raw({ boxes: [grow(c.b, c.pad ?? 0.006)], range: 2.3, kid: c, label: () => !c.gone && (!c.in || c.in.some(q => q.t > 0.5)) && R.free() ? `Prendre : ${low(n)}` : null, use: () => R.grabKid(c) }); return c; },
      store(b, o = {}) { b = p.sh(b); const S = { b, list: [], P, doors: [], ...o, i: P.stores.length }; P.stores.push(S); S.act = p.raw({ boxes: [b], range: 2.4, low: -0.7, sure() { return this.hg < 0.1; }, label: () => { const h = g.cargo?.held; return h && R.reach(S) && !h.busy && !h.unpaid && !h.target && !h.L ? `Ranger : ${low(h.n)}` : null; }, use: () => R.stow(S, g.cargo.held) }); return S; },
      seat(x, y, z, ry, o = {}) { const e = o.eye ?? 0.72, w = o.w || 0.5; x += p.off[0]; y += p.off[1]; z += p.off[2]; p.raw({ boxes: [{ x0: x - w / 2, x1: x + w / 2, y0: y - 0.1, y1: y + (o.up ?? 0.42), z0: z - w / 2, z1: z + (o.d ?? w / 2) }], range: 2.3, low: 0.2, label: () => g.player.chair || g.cargo?.held || g.hand.busy() ? null : o.label || 'S’asseoir', use: () => { const Z = P.zone; g.player.sit({ x: Z.x + x * Z.cos + z * Z.sin, y: P.y + y + e, z: Z.z - x * Z.sin + z * Z.cos, yaw: Z.rot + ry + Math.PI, pitch: o.pitch, P, pose: o.pose, eye: o.eye }); o.apres?.(); } }); },
      item(t, x, y, z, ry, on, jit = 0, lock) { const l = L.T.clone().multiply(mat4(x, y, z, 0, ry + jit, 0)); P.items.push({ t, l, on, lock }); },
      panel(o) { o.x += p.off[0]; o.y += p.off[1]; o.z += p.off[2]; const f = p.off; p.off = [0, 0, 0]; const r = g.addPanel(p, o); p.off = f; return r; }, get y() { return P.y; }
    }; return p;
  }

  partAct(q) {
    const P = q.P, g = this.game, b = q.b, c = grow(b, 0.012); let o;
    if (q.slide) { const [x, y, z] = q.slide; o = { x0: b.x0 + x, x1: b.x1 + x, y0: b.y0 + y, y1: b.y1 + y + 0.03, z0: b.z1 + z - 0.05, z1: b.z1 + z + 0.05 }; if (Math.abs(x) > 0.05 || q.flat) o = grow({ x0: b.x0 + x, x1: b.x1 + x, y0: b.y0 + y, y1: b.y1 + y, z0: b.z0 + z, z1: b.z1 + z }, 0.02); }
    else { const m = this.motion(q, 1), B = new THREE.Box3(); for (const x of [b.x0, b.x1]) for (const y of [b.y0, b.y1]) for (const z of [b.z0, b.z1]) B.expandByPoint(V.set(x - q.at[0], y - q.at[1], z - q.at[2]).applyMatrix4(m)); o = grow({ x0: B.min.x, x1: B.max.x, y0: B.min.y, y1: B.max.y, z0: B.min.z, z1: B.max.z }, 0.02); }
    const C = [box(c)], O = [box(o)], l = q.l || 'la porte'; const a = this.api(P).raw({ boxes: [], range: 2.4, label: () => q.lock?.() ? null : q.noms ? q.noms[q.to ? 1 : 0] : q.to ? `Fermer ${l}` : `Ouvrir ${l}`, use: () => this.toggle(q) }); a.lb = [...C, ...O]; Object.defineProperty(a, 'boxes', { get: () => q.to ? O : C, configurable: true });
    if (q.store) { q.store.doors.push(q); if (q.slide) { const S = q.store, A = S.act, c = A.lb[0], [x, y, z] = q.slide, o = box({ x0: S.b.x0 + x, x1: S.b.x1 + x, y0: S.b.y0 + y, y1: S.b.y1 + y, z0: S.b.z0 + z, z1: S.b.z1 + z }), C = [c], O = [o]; S.on = q; A.lb = [c, o]; Object.defineProperty(A, 'boxes', { get: () => S.on?.to ? O : C, configurable: true }); } }
  }
  motion(q, t) { const e = ease(t), m = new THREE.Matrix4().makeTranslation(q.at[0], q.at[1], q.at[2]); if (q.slide) return m.multiply(new THREE.Matrix4().makeTranslation(q.slide[0] * e, q.slide[1] * e, q.slide[2] * e)); const a = q.max * e; return m.multiply(q.ax === 'x' ? new THREE.Matrix4().makeRotationX(a) : q.ax === 'z' ? new THREE.Matrix4().makeRotationZ(a) : new THREE.Matrix4().makeRotationY(a)); }
  toggle(q, snd = true) { const P = q.P; q.to ^= 1; if (!q.live) { q.live = this.extract(P, q.r, q.at); q.live.matrixAutoUpdate = false; this.root(P).add(q.live); this.hide(P, q.r); this.variant(P); for (const S of P.stores) if (S.doors.includes(q)) this.fill(S); } this.run.add(q); if (snd) q.snd === 'metal' ? this.game.audio.relay(q.to) : q.slide ? this.game.audio.slide(q.to) : this.game.audio.latch(q.to); this.game.shadowDirty = true; this.pose(q); }
  pose(q) { q.live.matrix.copy(this.motion(q, q.t)); q.live.matrixWorldNeedsUpdate = true; q.on?.(q.t); }
  shut(P) { for (const q of P.parts) if (q.live) { q.t = q.to = 0; this.pose(q); this.close(q); this.run.delete(q); } }
  close(q) { const P = q.P; for (const S of P.stores) if (S.doors.includes(q) && !S.doors.some(d => d !== q && d.live)) for (const o of S.list) o.g.removeFromParent(); q.live.traverse(m => m.geometry?.dispose()); q.live.removeFromParent(); q.live = null; this.show(P, q.r); this.game.shadowDirty = true; }

  bake(ctx) {
    const solid = ctx.kit.col, Z = ctx.zone, g = this.game;
    for (const P of [...ctx.props || []].sort((a, b) => a.T.elements[13] - b.T.elements[13])) {
      const e = P.T.elements, px = e[12], pz = e[14]; P.rl = Math.atan2(e[8], e[0]);
      if (!P.wall && !P.free) { let h = null; const y = e[13], test = (c, a, b, o) => { if (c.on && a > c.x0 && a < c.x1 && b > c.z0 && b < c.z1 && o + c.y1 < y + 0.07 && o + c.y1 > y - 0.25 && (h === null || o + c.y1 > h)) h = o + c.y1; }; const m = V.set((P.box.x0 + P.box.x1) / 2, 0, (P.box.z0 + P.box.z1) / 2).applyMatrix4(P.T), mx = m.x, mz = m.z; for (const c of solid) test(c, mx, mz, 0); for (const Q of ctx.props) if (Q !== P && !Q.wall) { const q = Q.T.elements, dx = mx - q[12], dz = mz - q[14], r = Math.atan2(q[8], q[0]), C = Math.cos(r), S = Math.sin(r); for (const c of Q.zone.col) { const a = dx * C - dz * S, b = dx * S + dz * C; if (a > c.x0 && a < c.x1 && b > c.z0 && b < c.z1) test({ on: c.on, y1: c.ly1, x0: -1e9, x1: 1e9, z0: -1e9, z1: 1e9 }, 0, 0, q[13]); } } const wx = Z.x + mx * Z.cos + mz * Z.sin, wz = Z.z - mx * Z.sin + mz * Z.cos, t = g.height(wx, wz); if (t < y + 0.12 && t > y - 0.3 && (h === null || t > h)) h = t; if (h === null) { P.odd = 1; h = y; } e[13] = h + (P.flat ? 0.002 : 0.0008); }
      P.y = P.y0 = e[13]; P.x = Z.x + px * Z.cos + pz * Z.sin; P.z = Z.z - px * Z.sin + pz * Z.cos; P.rot = Z.rot + P.rl; P.b = {}; P.I = {};
      for (const [k, b] of Object.entries(P.L.g)) { const G = ctx.kit.g[k] ||= { p: [], n: [], u: [], c: [], i: [] }, v0 = G.p.length / 3, i0 = G.i.length, C = Math.cos(P.rl), S = Math.sin(P.rl); P.b[k] = [v0, i0]; for (let i = 0; i < b.p.length; i += 3) { const x = b.p[i], z = b.p[i + 2], nx = b.n[i], nz = b.n[i + 2]; G.p.push(x * C + z * S + px, b.p[i + 1] + P.y, -x * S + z * C + pz); G.n.push(nx * C + nz * S, b.n[i + 1], -nx * S + nz * C); } for (const a of b.u) G.u.push(a); for (const a of b.c) G.c.push(a); for (const a of b.i) G.i.push(a + v0); P.I[k] = (b.p.length > 196605 ? Uint32Array : Uint16Array).from(b.i); }
      P.lx = px; P.lz = pz; P.int = P.L.int; P.L.g = {}; P.L = null; const R = Math.hypot(Math.max(-P.box.x0, P.box.x1), Math.max(-P.box.z0, P.box.z1)); P.zone.r = R + 3; P.R = R; this.sync(P); g.zones.push(P.zone); if (P.root) this.place(P);
      for (const e of P.items) (ctx.items[e.t] ||= []).push(Object.assign(e, { P, m: mat4(px, P.y, pz, 0, P.rl, 0).multiply(e.l) }));
    }
  }
  link(ctx, meshes) { ctx.mk = meshes; }
  sync(P) { const z = P.zone; z.x = P.x; z.z = P.z; z.rot = P.rot; z.cos = Math.cos(P.rot); z.sin = Math.sin(P.rot); for (const c of z.col) { c.y0 = P.y + c.ly0; c.y1 = P.y + c.ly1; } for (const a of P.acts) for (const b of a.lb) { b.y0 = P.y + b.ly0; b.y1 = P.y + b.ly1; } }
  root(P) { if (!P.root) { P.root = new THREE.Group(); P.root.name = P.id; this.game.scene.add(P.root); if (P.y !== undefined) this.place(P); } return P.root; }
  place(P) { P.root.position.set(P.x, P.y, P.z); P.root.quaternion.setFromAxisAngle(UP, P.rot); P.root.updateMatrixWorld(true); }

  extract(P, r, at = [0, 0, 0], idx) {
    const G = new THREE.Group(), C = Math.cos(P.rl), S = Math.sin(P.rl);
    for (const k in r) {
      const [v0, v1, i0, i1] = r[k], s = P.ctx.mk[k].geometry, a = s.attributes, o = P.b[k][0] + v0, n = v1 - v0, cs = a.color.itemSize, p = new Float32Array(n * 3), q = new Float32Array(n * 3), A = a.position.array, B = a.normal.array;
      for (let i = 0; i < n; i++) { const j = (o + i) * 3, x = A[j] - P.lx, z = A[j + 2] - P.lz; p[i * 3] = x * C - z * S - at[0]; p[i * 3 + 1] = A[j + 1] - P.y0 - at[1]; p[i * 3 + 2] = x * S + z * C - at[2]; q[i * 3] = B[j] * C - B[j + 2] * S; q[i * 3 + 1] = B[j + 1]; q[i * 3 + 2] = B[j] * S + B[j + 2] * C; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(q, 3)); g.setAttribute('uv', new THREE.BufferAttribute(a.uv.array.slice(o * 2, (o + n) * 2), 2)); g.setAttribute('color', new THREE.BufferAttribute(a.color.array.slice(o * cs, (o + n) * cs), cs)); const I = new (n > 65000 ? Uint32Array : Uint16Array)(i1 - i0); for (let i = 0; i < I.length; i++) I[i] = P.I[k][i0 + i] - v0; g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, P.ctx.mk[k].material); m.userData.k = k; flags(m, k, true); G.add(m); if (idx) idx[k] = m;
    } return G;
  }
  write(P, r, on) { for (const k in r) { const [, , i0, i1] = r[k], L = P.live, m = L ? L[k] : P.ctx.mk[k], ix = m.geometry.index, v = L ? 0 : P.b[k][0], o = (L ? 0 : P.b[k][1]) + i0, s = P.I[k]; for (let i = i0; i < i1; i++) ix.array[o + i - i0] = on ? s[i] + v : v; ix.addUpdateRange(o, i1 - i0); ix.needsUpdate = true; } this.game.shadowDirty = true; }
  hide(P, r) { this.write(P, r, false); }
  show(P, r) { this.write(P, r, true); }
  lift(P) { if (P.live) return; const L = {}, G = this.extract(P, P.r, undefined, L); G.name = 'corps'; this.root(P); this.write(P, P.r, false); P.live = L; P.body = G; P.root.add(G); for (const q of P.parts) if (q.live) this.hide(P, q.r); for (const c of P.kids) if (c.gone) this.hide(P, c.r); this.variant(P); }
  indoor(x, y, z) { for (const c of this.game.ctxs) { if (!c.rooms) continue; const [a, b] = toZone(c.zone, x, z); if (c.rooms.some(r => a > r.x0 && a < r.x1 && b > r.z0 && b < r.z1 && y < r.y1)) return true; } return false; }
  variant(P, g = P.root, p) { const w = p || P, int = this.indoor(w.x, w.y, w.z); g?.traverse(m => { const k = m.userData.k; if (!k) return; const q = k.split('#')[0], b = q.replace(/I$/, ''), n = int && q !== b ? q : b; m.material = M(!P.moved && !p ? k : n); flags(m, !P.moved && !p ? k : n, true); }); }

  detach(P) { const Z = this.game.zones, i = Z.indexOf(P.zone); if (i >= 0) Z.splice(i, 1); }
  attach(P) { if (!this.game.zones.includes(P.zone)) this.game.zones.push(P.zone); }
  grab(P, hold = true) {
    const C = this.game.cargo; let o; if (P.as) { this.hide(P, P.r); P.gone = true; this.detach(P); if (P.root) P.root.visible = false; o = C.spawn(P.as); P.as && this.game.shop.day && (C.dirty = 1); } else o = this.adopt(P); if (hold) { C.hold(o); this.game.audio.grab(); } else this.lay(o, P); return o;
  }
  lay(o, P) { const C = this.game.cargo, q = new THREE.Quaternion().setFromAxisAngle(UP, P.rot); rot(q, o.c.x, o.c.y, o.c.z, N); C.set(o, false, new THREE.Vector3(P.x + N[0], P.y + N[1], P.z + N[2]), q); o.sleep = true; }
  adopt(P) { this.shut(P); this.lift(P); P.moved = true; P.gone = true; this.detach(P); for (const a of P.acts) if (a.own) a.off = true; P.root.quaternion.identity(); P.root.position.set(0, 0, 0); const o = this.game.cargo.make(low(P.n), P.root, { k: '@' + P.id, P, use: P.use, pad: P.pad ?? 0.012, mu: P.mu, core: P.core }); P.item = o; return o; }
  grabKid(c, hold = true) {
    const P = c.P, C = this.game.cargo; this.hide(P, c.r); c.gone = true; let o; if (c.as) { o = C.spawn(c.as); } else { const b = c.b, at = [(b.x0 + b.x1) / 2, b.y0, (b.z0 + b.z1) / 2], g = this.extract(P, c.r, at), Z = P.zone; this.variant({ moved: true }, g, { x: P.x, y: P.y, z: P.z }); g.name = c.id; o = C.make(low(c.n), g, { k: '@' + c.id, kid: c, use: c.use, pad: c.pad ?? 0.012 }); o.home = [Z.x + at[0] * Z.cos + at[2] * Z.sin, P.y + at[1], Z.z - at[0] * Z.sin + at[2] * Z.cos]; }
    if (hold) { C.hold(o); this.game.audio.grab(); } return o;
  }
  take(id) { const e = this.ids.get(id); if (!e || e.gone) return null; return e.P ? this.grabKid(e, false) : this.adopt(e); }
  rest(o) { const P = o.P, z = P.zone; if (o.car) return; const u = 1 - 2 * (o.q.x ** 2 + o.q.z ** 2); if (u < 0.97) return; const g = o.g; P.x = g.position.x; P.y = g.position.y; P.z = g.position.z; P.rot = Math.atan2(2 * (o.q.w * o.q.y + o.q.x * o.q.z), 1 - 2 * (o.q.y ** 2 + o.q.x ** 2)); this.sync(P); z.item = true; z.soft = o.R < 0.5; for (const c of z.col) c.ray = false; this.attach(P); }
  wakeItem(o) { this.detach(o.P); }

  reach(S) { return S.open || S.doors.some(d => d.t > 0.55); }
  spot(S, o) {
    const b = S.b, w = b.x1 - b.x0, h = b.y1 - b.y0, d = b.z1 - b.z0, r = [[0, 0, 0], [0, Math.PI / 2, 0], [Math.PI / 2, 0, 0], [0, 0, Math.PI / 2], [Math.PI / 2, 0, Math.PI / 2]];
    for (const e of r) { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...e)), X = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(a => { const i = irot(q, ...a, [0, 0, 0]); return Math.abs(i[0]) * o.h.x + Math.abs(i[1]) * o.h.y + Math.abs(i[2]) * o.h.z; }); if (X[0] * 2 > w || X[1] * 2 > h || X[2] * 2 > d) continue; for (let z = b.z1 - X[2]; z >= b.z0 + X[2] - 1e-6; z -= 0.02) for (let x = b.x0 + X[0]; x <= b.x1 - X[0] + 1e-6; x += 0.02) if (!S.list.some(a => Math.abs(a.sp[0] - x) < a.sx[0] + X[0] - 1e-4 && Math.abs(a.sp[2] - z) < a.sx[2] + X[2] - 1e-4)) return { p: [x, b.y0 + X[1] + 0.001, z], q, x: X }; } return null;
  }
  stow(S, o, quiet) {
    const C = this.game.cargo, s = this.spot(S, o); if (!s) { if (!quiet) { this.game.audio.beep(false); this.game.toast('Ça ne rentre pas ici.'); } return false; } if (C.held === o) C.release(); else if (o.st === 'on') C.unrest(o); o.st = 'in'; o.car = false; o.S = S; o.sp = s.p; o.sq = s.q; o.sx = s.x; S.list.push(o); o.g.removeFromParent(); const P = S.P, X = s.x, b = { x0: s.p[0] - X[0], x1: s.p[0] + X[0], y0: s.p[1] - X[1], y1: s.p[1] + X[1], z0: s.p[2] - X[2], z1: s.p[2] + X[2] }; if (S.on) for (const [k, i] of [['x', 0], ['y', 1], ['z', 2]]) { b[k + '0'] += S.on.slide[i]; b[k + '1'] += S.on.slide[i]; }
    o.act = this.api(P).raw({ boxes: [grow(b, 0.012)], range: 2.4, low: -0.12, label: () => this.reach(S) && this.free() ? `Prendre : ${low(o.n)}` : null, use: () => { C.hold(o); this.game.audio.grab(); } }); this.sync(P); if (S.open || S.doors.some(d => d.live)) this.fill(S); if (!quiet) { this.game.audio.thud(0.3); C.sync(); C.dirty = 1; } return true;
  }
  fill(S) { const P = S.P; for (const o of S.list) { const at = S.on ? S.on.at : [0, 0, 0]; o.g.scale.setScalar(1); o.g.visible = true; rot(o.sq, o.c.x, o.c.y, o.c.z, N); o.g.position.set(o.sp[0] - N[0] - at[0], o.sp[1] - N[1] - at[1], o.sp[2] - N[2] - at[2]); o.g.quaternion.copy(o.sq); (S.on ? S.on.live : this.root(P)).add(o.g); } }
  unstow(o) { const S = o.S; S.list.splice(S.list.indexOf(o), 1); const A = S.P.acts; A.splice(A.indexOf(o.act), 1); o.S = o.act = null; o.g.removeFromParent(); }

  look(act) {
    const g = this.game, H = g.cargo.held; if (H) return H.use?.held && !H.busy ? { label: () => this.txt(H.use.held, H), use: () => H.use.run(H.P || H.kid, H) } : null; if (g.hand.busy() || g.player.chair) return null;
    if (act === g.cargo.pickAct) { const o = g.cargo.sel; if (!o || o.car) return null; let S = null; for (const Q of this.props) { if (!Q.movable || Q.gone || Q.wall || Q.item) continue; const z = Q.zone, dx = o.p.x - z.x, dz = o.p.z - z.z; if (dx * dx + dz * dz > z.r * z.r) continue; const a = dx * z.cos - dz * z.sin, b = dx * z.sin + dz * z.cos, B = Q.box; if (a > B.x0 && a < B.x1 && b > B.z0 && b < B.z1 && o.p.y - o.h.y > Q.y + 0.035 && o.p.y - o.h.y < Q.y + B.y1 + 0.04 && (!S || Q.y > S.y)) S = Q; } if (S) this.vu = S; return S ? { label: () => 'Déplacer', use: () => this.move(S) } : null; } let P = act?.P; if (act && !P) return null; if (P?.item) return { label: () => `Prendre : ${P.item.n}`, use: () => { g.cargo.hold(P.item); g.audio.grab(); } };
    if (!P) { g.cam.getWorldPosition(V); g.cam.getWorldDirection(W); let b = Math.min(2.7, (g.wall || 9) + 0.1); for (const z of g.zones) { const q = z.P; if (!q || q.item || !q.movable && !q.pickable) continue; const dx = V.x - z.x, dz = V.z - z.z; if (dx * dx + dz * dz > z.r * z.r) continue; const t = slabHit({ x: dx * z.cos - dz * z.sin, y: V.y - q.y, z: dx * z.sin + dz * z.cos }, { x: W.x * z.cos - W.z * z.sin, y: W.y, z: W.x * z.sin + W.z * z.cos }, q.box, 0.01); if (t >= 0 && t < b) { b = t; P = q; } } }
    if (!P) return null; this.vu = P; if (P.movable) return { label: () => 'Déplacer', use: () => this.move(P) }; return P.pickable && P.use && act?.own !== true ? { label: () => `Prendre : ${low(P.n)}`, use: () => this.grab(P) } : null;
  }

  move(P) {
    const g = this.game, C = g.cargo; if (this.mv || !this.free()) return; if (g.player.chair?.P === P) g.player.stand(); const Z = P.zone, inn = (x, z) => { const [a, b] = toZone(Z, x, z); return a > P.box.x0 - 0.02 && a < P.box.x1 + 0.02 && b > P.box.z0 - 0.02 && b < P.box.z1 + 0.02; }, R = [];
    if (!P.wall) { for (const Q of [...this.props]) if (Q !== P && !Q.gone && !Q.wall && Q.pickable && inn(Q.x, Q.z) && Q.y > P.y + 0.04 && Q.y < P.y + P.box.y1 + 1.2) this.grab(Q, false); for (const o of C.items) if (o.st === 'on' && !o.car && inn(o.p.x, o.p.z) && o.p.y - o.h.y > P.y + 0.035 && o.p.y < P.y + P.box.y1 + 1.4) R.push(o); }
    this.lift(P); this.detach(P); P.moved = true; const from = { x: P.x, y: P.y, z: P.z, rot: P.rot }, b = P.box, h = new THREE.Vector3((b.x1 - b.x0) / 2, (b.y1 - b.y0) / 2, (b.z1 - b.z0) / 2), pts = []; const n = [h.x, h.y, h.z].map(e => clamp(Math.ceil(e * 2 / 0.22), 1, 14)); for (let i = 0; i <= n[0]; i++) for (let j = 0; j <= n[1]; j++) for (let k = 0; k <= n[2]; k++) if (i % n[0] === 0 || j % n[1] === 0 || k % n[2] === 0) pts.push([(i / n[0] * 2 - 1) * h.x, (j / n[1] * 2 - 1) * h.y, (k / n[2] * 2 - 1) * h.z]);
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2; this.mv = { P, from, turn: 0, tr: P.rot, h, pts, R: h.length(), cx, cz, cy: (b.y0 + b.y1) / 2, ok: true, vx: 0, vz: 0, q: new THREE.Quaternion(), d0: Math.hypot(P.x - g.player.pos.x, P.z - g.player.pos.z), ride: R.map(o => { const [a, c] = toZone(Z, o.p.x, o.p.z), q = o.q.clone().premultiply(new THREE.Quaternion().setFromAxisAngle(UP, -P.rot)); C.unrest(o); o.st = 'ride'; o.v = [0, 0, 0]; o.w = [0, 0, 0]; return { o, l: [a, o.p.y - P.y, c], q }; }) };
    this.pad.scale.set(h.x * 2 + 0.06, 1, h.z * 2 + 0.06); document.body.classList.add('mov'); document.body.classList.toggle('mur', !!P.wall); g.audio.slide(1); g.lab = null; for (const o of C.items) if (o.st === 'on' && o.sleep) o.near = null;
  }
  spin(s) { if (!this.mv || this.mv.P.wall || this.mv.fige) return; this.mv.tr += s * Math.PI / 12; this.game.audio.tick(); }
  drive(dt) {
    const m = this.mv; if (!m || m.fige) return; const g = this.game, C = g.cargo, P = m.P, pl = g.player, s = Math.sin(pl.yaw), c = Math.cos(pl.yaw), ox = P.x, oz = P.z, k = 1 - Math.exp(-dt * 11); let why = '';
    P.rot += Math.atan2(Math.sin(m.tr - P.rot), Math.cos(m.tr - P.rot)) * k; const ctr = () => { const C1 = Math.cos(P.rot), S1 = Math.sin(P.rot); return [m.cx * C1 + m.cz * S1, -m.cx * S1 + m.cz * C1]; };
    if (P.wall) { const R = C.cast(), w = R.wn && Math.abs(R.wn[1]) < 0.3 && R.wt < 3.4; if (w) { m.tr = P.rot = Math.atan2(R.wn[0], R.wn[2]); const y = R.wo[1] + R.wd[1] * R.wt, [x, z] = this.face(R.wo[0] + R.wd[0] * R.wt, y, R.wo[2] + R.wd[2] * R.wt, R.wn, pl.pos); P.x = x + R.wn[0] * 0.003; P.z = z + R.wn[2] * 0.003; P.y = Math.max(y - m.cy, C.top(P.x, P.z, pl.pos.y) + 0.02 - P.box.y0); if (P.kit) why = g.mb.gene(m); } else { why = 'Visez un mur.'; P.x += (pl.pos.x - s * 1.3 - P.x) * k; P.z += (pl.pos.z - c * 1.3 - P.z) * k; P.y += (pl.pos.y + 1.3 - m.cy - P.y) * k; } }
    else {
      const rr = Math.max(0.8, Math.min(m.h.x, m.h.z) + 0.62), far = Math.max(rr + 0.5, 2.6 + Math.min(m.h.x, m.h.z) * 0.6), t = Math.tan(Math.max(0.02, -pl.pitch)), d = clamp(1.66 / t, rr, far), [ax, az] = ctr(), X = pl.pos.x - s * d, Z = pl.pos.z - c * d; let x = ox + ax, z = oz + az; x += (X - x) * k; z += (Z - z) * k; let y = C.top(x, z, pl.pos.y); m.q.setFromAxisAngle(UP, P.rot);
      const o = m, p = new THREE.Vector3(x, y + m.h.y + 0.012, z), L = C.near(p, m.R + 0.5, true), w = {}; let e = C.pen(o, p, m.q, L, [], w); for (let i = 0; i < 12 && e > 0.008; i++) { const nx = w.n[0], nz = w.n[2], q = Math.hypot(nx, nz); if (q < 0.3) { if (w.n[1] > 0) { const B = w.b; let a = 1e9, bx = 0, bz = 0; const zn = B.zn, [lx, lz] = zn ? toZone(zn, p.x, p.z) : [p.x, p.z]; for (const [v, i1, i2] of [[lx - B.x0, -1, 0], [B.x1 - lx, 1, 0], [lz - B.z0, 0, -1], [B.z1 - lz, 0, 1]]) if (v < a) { a = v; bx = i1; bz = i2; } const mx = zn ? bx * zn.cos + bz * zn.sin : bx, mz = zn ? -bx * zn.sin + bz * zn.cos : bz; p.x += mx * 0.08; p.z += mz * 0.08; } else break; } else { p.x += nx * (e + 0.004); p.z += nz * (e + 0.004); } e = C.pen(o, p, m.q, L, [], w); }
      const S = [[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => { const u = a * m.h.x * 0.85, v = b * m.h.z * 0.85, C1 = Math.cos(P.rot), S1 = Math.sin(P.rot); return C.top(p.x + u * C1 + v * S1, p.z - u * S1 + v * C1, pl.pos.y); }), hi = Math.max(...S), lo = Math.min(...S); if (e > 0.02) why = 'Pas assez de place ici.'; else if (hi - lo > 0.16) why = 'Le sol n’est pas assez plat ici.'; y = hi - lo > 0.05 ? (hi + S[0]) / 2 : hi; const T = P.keep && (P.ctx.garde || P.ctx.till?.box); if (T) { const [a, b] = toZone(P.ctx.zone, p.x, p.z); if (a < T.x0 || a > T.x1 || b < T.z0 || b > T.z1) why = 'Ce meuble de vente reste dans la boutique.'; }
      P.x = p.x - ax; P.z = p.z - az; P.y = y + 0.001;
    }
    m.ok = !why; m.why = why; this.place(P); this.sync(P); if (P.items.length) this.goods(P); const vx = (P.x - ox) / dt, vz = (P.z - oz) / dt, sp = Math.hypot(vx, vz), ac = Math.hypot(vx - m.vx, vz - m.vz) / dt; m.vx += (vx - m.vx) * 0.5; m.vz += (vz - m.vz) * 0.5; const C1 = P.zone.cos, S1 = P.zone.sin; m.age = (m.age || 0) + dt;
    for (const r of [...m.ride]) { const o = r.o; o.p.set(P.x + r.l[0] * C1 + r.l[2] * S1, P.y + r.l[1], P.z - r.l[0] * S1 + r.l[2] * C1); o.q.setFromAxisAngle(UP, P.rot).multiply(r.q); if (m.age > 0.45 && (sp > 4.2 || ac > 60 && sp > 2.4)) { m.ride.splice(m.ride.indexOf(r), 1); o.st = 'on'; o.near = null; o.v = [clamp(vx, -4, 4), 0.4, clamp(vz, -4, 4)]; C.wake(o); if (!m.fell) { m.fell = 1; g.toast('Trop brusque : un objet est tombé du meuble.'); } } else C.draw(o); }
    const pd = this.pad; pd.visible = true; V.set(m.cx, 0, m.cz).applyAxisAngle(UP, P.rot); pd.position.set(P.x + V.x, (P.wall ? C.top(P.x, P.z, pl.pos.y) : P.y) + 0.012, P.z + V.z); pd.quaternion.setFromAxisAngle(UP, P.rot); pd.material.color.set(m.ok ? '#7dffc4' : '#ff8a4a'); if (P.R > 0.3) g.shadowDirty = true;
  }
  drop(back) {
    const m = this.mv; if (!m || m.fige) return; const g = this.game, C = g.cargo, P = m.P; if (!back && !m.ok) { g.audio.beep(false); return g.toast(m.why); } if (back) Object.assign(P, m.from); else P.rot = m.tr; this.mv = null; this.pad.visible = false; document.body.classList.remove('mov', 'mur'); this.place(P); this.sync(P); this.attach(P); if (P.items.length) this.goods(P, true); this.variant(P);
    for (const r of m.ride) { const o = r.o; o.p.set(P.x + r.l[0] * P.zone.cos + r.l[2] * P.zone.sin, P.y + r.l[1], P.z - r.l[0] * P.zone.sin + r.l[2] * P.zone.cos); o.q.setFromAxisAngle(UP, P.rot).multiply(r.q); o.st = 'on'; o.near = null; o.v = [0, 0, 0]; o.w = [0, 0, 0]; C.draw(o); C.wake(o); } P.on?.(P, back); g.audio.thud(P.wall ? 0.3 : 0.7); g.shadowDirty = true; g.lab = null; C.dirty = 1;
  }
  goods(P, end) { const Z = P.ctx.zone, m = mat4(0, 0, 0), [x, z] = toZone(Z, P.x, P.z); m.copy(mat4(x, P.y, z, 0, P.rot - Z.rot, 0)); const s = new Set(); for (const e of P.items) { e.m.multiplyMatrices(m, e.l); if (e.im) for (const q of e.im) { if (e.it?.vis !== false) q.setMatrixAt(e.ix, e.m); q.instanceMatrix.needsUpdate = true; s.add(q); } } if (end) for (const q of s) q.computeBoundingSphere(); else for (const q of s) q.boundingSphere.radius = 60; }

  update(dt) {
    if (!(dt > 0)) return; const g = this.game; for (const q of [...this.run]) { q.t = q.to > q.t ? Math.min(1, q.t + dt * q.sp) : Math.max(0, q.t - dt * q.sp); this.pose(q); if (q.P.R > 0.5) g.shadowDirty = true; if (q.t === q.to) { this.run.delete(q); if (!q.t) this.close(q); } }
    this.drive(dt); for (const f of [...this.fx]) if (f(dt) === false) this.fx.splice(this.fx.indexOf(f), 1);
    if ((this.vt -= dt) < 0) { this.vt = 0.4; const c = g.cam.position; for (const P of this.props) if (P.root && !P.item && !(P.gone)) { const d = (P.x - c.x) ** 2 + (P.z - c.z) ** 2, r = this.indoorOf(P) ? 34 : 30 + P.R * 45; P.root.visible = d < r * r; } }
  }
  face(x, y, z, n, e) { for (const c of this.game.ctxs) for (const r of c.rooms || []) { const Z = c.zone, [px, pz] = toZone(Z, e.x, e.z); if (px < r.x0 || px > r.x1 || pz < r.z0 || pz > r.z1 || y > r.y1 || y < c.zone.y) continue; let [a, b] = toZone(Z, x, z); for (const [k, v] of [[0, r.x0 + 0.2], [0, r.x1 - 0.2], [1, r.z0 + 0.2], [1, r.z1 - 0.2]]) if (Math.abs((k ? b : a) - v) < 0.09) k ? b = v : a = v; return [Z.x + a * Z.cos + b * Z.sin, Z.z - a * Z.sin + b * Z.cos]; } return [x, z]; }
  indoorOf(P) { return P.moved ? this.indoor(P.x, P.y, P.z) : P.int; }
  save(S) { const r = v => Math.round(v * 1000) / 1000, D = S.props = {}; for (const P of this.props) { const e = {}; if (P.gone && !P.item) e.g = 1; else if (P.moved && !P.item && P !== this.mv?.P) e.p = [r(P.x), r(P.y), r(P.z), r(P.rot)]; const st = P.stores.filter(s => s.list.length).map(s => [s.i, s.list.map(o => this.game.cargo.pack(o))]); if (st.length) e.s = st; const k = P.kids.filter(c => c.gone && (c.as || c.lost)).map(c => c.id.split('/')[1]); if (k.length) e.k = k; if (Object.keys(e).length) D[P.id] = e; } }
  restore() {
    const S = this.game.eco.s.props || {}, C = this.game.cargo; for (const id in S) { const P = this.ids.get(id), e = S[id]; if (!P || P.P) continue; if (e.g) { this.hide(P, P.r); P.gone = true; this.detach(P); if (P.root) P.root.visible = false; continue; } if (Array.isArray(e.p) && e.p.every(Number.isFinite)) { this.lift(P); P.moved = true; [P.x, P.y, P.z, P.rot] = e.p; this.place(P); this.sync(P); if (P.items.length) this.goods(P, true); this.variant(P); } for (const k of e.k || []) { const c = this.ids.get(`${id}/${k}`); if (c && !c.gone) { this.hide(P, c.r); c.gone = true; } } }
    for (const id in S) for (const [i, L] of S[id].s || []) { const P = this.ids.get(id), s = P?.stores?.[i]; if (s) for (const e of L) { const o = C.spawn(e.k, e.u ? { u: e.u } : {}); if (o && !this.stow(s, o, true)) C.remove(o); } }
  }
}

export { Activities, CAB, CARTONS, CV, Coffee, DRINKS, EXTRAS, Economy, FONT, FOOD, G, GROUPES, Gps, H2$2 as H2, HOLD, Hand, Hose, InteractionRegistry, Kit, M, NOMS, NX, NY, NZ, PB, PRODUCTS, SUB, Shopping, Sound, T$1 as T, TAILLES, TANKS, TILE, X0, Y0, Z0, ac, addMat, affiche, aim, armchair, barrel, bin, buildEnvironment, caisseCarton, caisson, carMats, carton, clarte, coffeeTable, computer, crate, desk, door, ecranNav, euro, extincteur, fence, flag, fridge, fuelSystem, furn, gable, gondola, gutter, hip, hitPoint, infotainment, initMaterials, irot, lamp, letters, lit, lotTransform, mailbox, makeSky, mat4, nozzle, officeChair, panel, parapet, parc, phone, planche, plate, poignee, porte, productGroup, pump, reach, register, relief, rnd, rot, sbox, screen, seg7, setEnv, shape, shell, signaux, slabHit, slot, solve, sunDir, tag, terminal, text, tiroir, tiroirArr, toZone, tyres, vegetation, vehicle, wallLamp, weathered, win, worldBounds, worldConfig };
