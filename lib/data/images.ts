/** Unsplash photographs (free licence), served from images.unsplash.com. Swap any id for a full URL or a /public path. */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const img = {
  // Exteriors
  whiteDusk: u("1748063578185-3d68121b11ff"), desertPool: u("1707189856923-46dd41ea2bdc"), desertGarden: u("1707189855423-83548a34cd59"),
  longPool: u("1707190205530-ca42118cb43f"), longPoolFire: u("1707190205003-a0e210376dcf"), longPoolNight: u("1707190205120-228c6656086c"), longPoolRocks: u("1707190205232-021701d343a9"),
  stoneLantern: u("1747258818911-dfde27ecabba"), courtyardPool: u("1706164971293-2d58eb66242b"), brickWhite: u("1580587771525-78b9dba3b914"),
  whiteCube: u("1600596542815-ffad4c1539a9"), ribbon: u("1670589953882-b94c9cb380f5"), ribbonDeck: u("1670589953903-b4e2f17a70a9"),
  lawnPavilion: u("1783125127199-860da9744dcc"), pinePool: u("1706808849780-7a04fbac83ef"), pineEntry: u("1706808849777-96e0d7be3bb7"),
  meadowDusk: u("1757524492552-d47a66a2b63e"), casaWhite: u("1613977257363-707ba9348227"), casaWhiteB: u("1613977257592-4871e5fcd7c4"),
  cornerPool: u("1512917774080-9991f1c4c750"), glassPavilion: u("1582268611958-ebfd161ef9cf"), darkGable: u("1591474200742-8e512e6f98f8"),
  whiteFrame: u("1613490493576-7fde63acd811"), entryWater: u("1758448756362-e323282ccbcc"), archHouse: u("1688653802629-5360086bf632"),
  glassFrame: u("1781795414968-8ece31826420"), bayPool: u("1543489822-c49534f3271f"), palmPool: u("1596178067639-5c6e68aea6dc"),
  junglePool: u("1582610116397-edb318620f90"), roofPool: u("1757924330358-a48d65664dac"), bougainvillea: u("1606819422797-74627f4dac0b"),
  jungleDeck: u("1721989519334-40923a0ee1c0"), jungleHall: u("1721989517058-ea332276a832"), pineWhite: u("1680874261352-ed1ee3d1cf01"),
  cactus: u("1622015663084-307d19eabbbf"), forestConcrete: u("1797327350439-76d52ecd6760"), timberBox: u("1756706718604-ef4af3970e33"),
  skyPool: u("1776363497229-616cc7a541fe"), skyLounge: u("1776363284806-873eeef565a7"), skyBalcony: u("1776363116182-51694a04a1d5"),
  balconies: u("1624204386084-dd8c05e32226"), darkBlock: u("1515263487990-61b07816b324"), coastBlock: u("1512915922686-57c11dde9b6b"),
  curveGlass: u("1621831337128-35676ca30868"), gridWhite: u("1587994990528-14263e4ee443"), cornerOffice: u("1543892607-04657ef3a279"),
  wedge: u("1792767970720-bd5db5c28b4b"), greenOffice: u("1783705094622-f2c01a9787b5"), infinityDusk: u("1642329873136-81cde64ee3e3"),
  mirrorHouse: u("1549091087-a183414c5c2e"), deckSunset: u("1544890603-cf0ce2d65561"), cardModel: u("1624066969616-69b0b0301d4d"),
  // Interiors
  livingWarm: u("1618221195710-dd6b41faaea6"), livingLong: u("1758448511322-8bfc73daf606"), livingPanel: u("1768144092684-c1a5dd6c7aad"), livingRattan: u("1781794902242-f8578908d640"),
  livingSoft: u("1682184805271-11671b7ecf4c"), lobby: u("1621293954908-907159247fc8"), seaGlass: u("1707484687082-9493754d389f"), atrium: u("1776362355123-ca966d36e29c"),
  livingLeather: u("1780257562963-3389a4105371"), livingView: u("1758448511320-05d7d28f4298"), skylineRoom: u("1568115286680-d203e08a8be6"),
  kitchenMarble: u("1671197244266-73129c97c096"), kitchenDark: u("1759147960461-b74a7e9a75d4"), kitchenStone: u("1644395175647-7fc09bdae7c1"), kitchenOpen: u("1628745277862-bc0b2d68c50c"),
  bedSoft: u("1778731525620-ae459167c176"), bedSlat: u("1566665797739-1674de7a421a"), bedWave: u("1731336478850-6bce7235e320"), bedWood: u("1757344454333-cc666252e596"), bedMoss: u("1699800900071-ae073285ca02"),
  bathGarden: u("1733426107854-ee00a25d72a7"), bathLight: u("1771372012124-f7696f374a5a"), bathStone: u("1742134131017-44d377a611b1"), bathPlaster: u("1507652313519-d4e9174996dd"),
  stairWood: u("1758801306823-61a81ee3ede5"), stairUnder: u("1758800601206-11fe50fb1da8"), stairDark: u("1782755640432-86fcbbb34094"), stairGlow: u("1529160638848-c6c71fee1cb7"), stairSpiral: u("1526573059328-179b147e1b42"),
  doorWood: u("1574588822710-475a38fe3371"), doorShadow: u("1566550023687-585a9c11eed0"),
  // Places
  dubai: u("1768463852019-4881a17a1c0e"), dubaiSun: u("1725958977969-f6c5c3d42fbc"), lisbon: u("1748279944004-f1d733dc711b"), lisbonNight: u("1688297483354-3057315926a1"),
  marbella: u("1589642073293-d0d511afb66e"), athens: u("1632776702728-1ef495c275a7"),
};
