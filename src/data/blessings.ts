// Daily blessing entries. Mantra lines are widely attested short mantras.
// Reflections are original editorial text by DAIVA NAADAM, NOT scripture quotations.
export const blessings=[
{mantra:'ఓం నమో నారాయణాయ',mantraEn:'Om Namo Narayanaya',deityTe:'శ్రీమన్నారాయణుడు',deityEn:'Sri Narayana',reflectionTe:'ప్రశాంతమైన మనసుతో చేసే చిన్న సేవ కూడా ఈ రోజును పవిత్రం చేస్తుంది.',reflectionEn:'Even a small act of service, done with a calm mind, can make this day sacred.',link:'/content/om-namo-narayanaya'},
{mantra:'ఓం నమః శివాయ',mantraEn:'Om Namah Shivaya',deityTe:'శ్రీ శివుడు',deityEn:'Sri Shiva',reflectionTe:'నిశ్శబ్దంలో కొన్ని క్షణాలు గడిపి, మీ శ్వాసను గమనించండి; ప్రార్థన అక్కడే ప్రారంభమవుతుంది.',reflectionEn:'Spend a few moments in silence and notice your breath; prayer can begin there.',link:'/content/om-namah-shivaya'}
];
export function blessingFor(date=new Date()){const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);return blessings[day%blessings.length]}
