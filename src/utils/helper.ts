import redisClient  from "../lib/redis";
export function isValidUrl(str:string): boolean {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

export function formatData(data: any): any {
  if(data){
    return {...data}
  }
  return {}
}

export async function isKeyExist(key:string): Promise<boolean> {
  if(key && key.trim() !== ""){
    return Boolean(await redisClient.exists(key));
  }
  return false;
}

export async function getValueByKey(key:string): Promise<any> {
  if(key && key.trim() !== ""){
    const value = await redisClient.get(key);
    if(value){
      return JSON.parse(value);
    }
  }
  return null;
}

export async function setValueByKey(key:string, value:any, expireInSeconds?:number): Promise<void> {
  if(key && key.trim() !== ""){
    const stringValue = JSON.stringify(value);
    if(expireInSeconds && expireInSeconds > 0){
      await redisClient.set(key, stringValue, {
        EX: expireInSeconds,
      });
    }
    else{
      await redisClient.set(key, stringValue);
    }
  }
}

export async function connectRedis() {
  try {
    await redisClient.connect();
  } catch (error) {
    console.error("Error connecting to Redis:", error);
  }
}

export async function setAttempt(ipAddress:string,attemptCount:number){
  if(ipAddress && ipAddress.trim() !== ""){
    await setValueByKey(ipAddress,{
      latestAttempt: new Date(),
      attemptCount
    });
  }
}