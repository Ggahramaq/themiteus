const key="themiteus-sync-tab-v1";
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function tabSlot():string {const current=sessionStorage.getItem(key);if(current && uuid.test(current))return current;return renewTabSlot();}
export function renewTabSlot():string {const value=crypto.randomUUID();sessionStorage.setItem(key,value);return value;}
