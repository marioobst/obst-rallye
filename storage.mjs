export const RECORD_KEY='obst-rallye-records-v1';
const trackIds=['erdbeer','zitrone','markt'];
export function validRecords(value){
  if(!value||value.version!==1||!value.records||typeof value.records!=='object'||Array.isArray(value.records))return null;
  const records={};
  for(const [id,r] of Object.entries(value.records)){
    if(!trackIds.includes(id)||!r||!Number.isFinite(r.time)||r.time<40||r.time>3600||!Number.isSafeInteger(r.fruits)||r.fruits<0||r.fruits>1000||!Number.isSafeInteger(r.crashes)||r.crashes<0||r.crashes>200||!['Gold','Silber','Bronze'].includes(r.medal))return null;
    records[id]={time:r.time,fruits:r.fruits,crashes:r.crashes,medal:r.medal};
  }
  return records;
}
export function readRecords(storage){try{const raw=storage.getItem(RECORD_KEY);if(!raw)return null;const result=validRecords(JSON.parse(raw));if(!result)storage.removeItem(RECORD_KEY);return result;}catch{return null;}}
export function writeRecords(storage,records){try{if(!validRecords({version:1,records}))return false;storage.setItem(RECORD_KEY,JSON.stringify({version:1,records}));return true;}catch{return false;}}
export function eraseRecords(storage){try{storage.removeItem(RECORD_KEY);return true;}catch{return false;}}
