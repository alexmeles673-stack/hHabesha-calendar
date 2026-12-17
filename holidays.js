const HolidayData = (() => {
  function orthodoxEasterGregorian(year) {
    // Julian Easter computus, converted to Gregorian for modern dates.
    const a=year%4,b=year%7,c=year%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7;
    const month=Math.floor((d+e+114)/31), day=((d+e+114)%31)+1;
    const julian=new Date(Date.UTC(year,month-1,day));
    julian.setUTCDate(julian.getUTCDate()+13);
    return julian;
  }
  function list(year) {
    const fixed=[
      {name:"Enkutatash",am:"እንቁጣጣሽ",month:1,day:1,desc:"Ethiopian New Year — a season of renewal, flowers and fresh beginnings.",icon:"🌼"},
      {name:"Meskel",am:"መስቀል",month:1,day:17,desc:"The Finding of the True Cross, celebrated with the Demera bonfire.",icon:"🔥"},
      {name:"Genna",am:"ገና",month:4,day:29,desc:"Ethiopian Christmas, celebrated with worship and family gatherings.",icon:"🕯️"},
      {name:"Timket",am:"ጥምቀት",month:5,day:11,desc:"Epiphany, commemorating the baptism of Jesus Christ.",icon:"💧"},
      {name:"Adwa Victory Day",am:"የዓድዋ ድል በዓል",month:6,day:23,desc:"Commemorates the victory at the Battle of Adwa.",icon:"🇪🇹"},
      {name:"Labour Day",am:"የሠራተኞች ቀን",month:8,day:23,desc:"A day recognizing workers and their contributions.",icon:"✊"},
      {name:"Patriots' Victory Day",am:"የአርበኞች ድል ቀን",month:8,day:27,desc:"Honors Ethiopian patriots.",icon:"🇪🇹"}
    ];
    const easter=orthodoxEasterGregorian(year+8);
    const ethEaster=EthCalendar.gregorianToEth(easter);
    fixed.push({name:"Fasika (Easter)",am:"ፋሲካ",month:ethEaster.month,day:ethEaster.day,desc:"Ethiopian Orthodox Easter, celebrating the resurrection of Jesus Christ.",icon:"🕊️"});
    fixed.push({name:"Good Friday",am:"ስቅለት",month:ethEaster.month,day:Math.max(1,ethEaster.day-2),desc:"The Friday before Fasika.",icon:"✝️"});
    return fixed.map(h=>({...h,year}));
  }
  return {list};
})();