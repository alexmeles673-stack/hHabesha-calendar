// Ethiopian calendar conversion. Ethiopian epoch JDN: 1724221.
const EthCalendar = (() => {
  const EPOCH = 1724221;
  const MONTHS = ["Meskerem","Tikimt","Hidar","Tahsas","Tir","Yekatit","Megabit","Miazia","Ginbot","Sene","Hamle","Nehasse","Pagume"];
  const AM_MONTHS = ["መስከረም","ጥቅምት","ህዳር","ታህሳስ","ጥር","የካቲት","መጋቢት","ሚያዝያ","ግንቦት","ሰኔ","ሐምሌ","ነሐሴ","ጳጉሜ"];
  const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const AM_DAYS = ["እሑድ","ሰኞ","ማክሰኞ","ረቡዕ","ሐሙስ","ዓርብ","ቅዳሜ"];
  function isLeapYear(y) { return y % 4 === 3; }
  function daysInMonth(y,m) { return m === 13 ? (isLeapYear(y) ? 6 : 5) : 30; }
  function toJdn(y,m,d) {
    if (!Number.isInteger(y)||!Number.isInteger(m)||!Number.isInteger(d)||y<1||m<1||m>13||d<1||d>daysInMonth(y,m)) throw new Error("Invalid Ethiopian date.");
    return EPOCH + 365*(y-1) + Math.floor(y/4) + 30*(m-1) + d-1;
  }
  function fromJdn(jdn) {
    let y = Math.floor((jdn-EPOCH)/365.2425)+1;
    while (toJdn(y+1,1,1) <= jdn) y++;
    while (toJdn(y,1,1) > jdn) y--;
    const dayOfYear = jdn-toJdn(y,1,1);
    return {year:y, month:Math.floor(dayOfYear/30)+1, day:dayOfYear%30+1};
  }
  function gregorianToEth(date) {
    const d = date instanceof Date ? date : new Date(date+"T00:00:00");
    if (Number.isNaN(d.getTime())) throw new Error("Invalid Gregorian date.");
    const jdn = Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000 + 2440588);
    return fromJdn(jdn);
  }
  function ethToGregorian(y,m,d) {
    const jdn = toJdn(Number(y),Number(m),Number(d));
    const date = new Date((jdn-2440588)*86400000);
    return date;
  }
  function formatEth(x, lang="en") {
    return `${x.day} ${lang==="am"?AM_MONTHS[x.month-1]:MONTHS[x.month-1]} ${x.year}`;
  }
  function formatGreg(d, lang="en") {
    return new Intl.DateTimeFormat(lang==="am"?"am-ET":"en-GB",{day:"numeric",month:"long",year:"numeric"}).format(d);
  }
  function today() { return gregorianToEth(new Date()); }
  return {MONTHS,AM_MONTHS,DAYS,AM_DAYS,isLeapYear,daysInMonth,toJdn,fromJdn,gregorianToEth,ethToGregorian,formatEth,formatGreg,today};
})();