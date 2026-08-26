import { getValueByKey, isKeyExist, setAttempt } from "../utils/helper";
import redisClient from "../lib/redis";

export default function globalMiddleware(app:any){
    // app.use(async (req:any, res:any, next:any) => {
    //     const ipAddress = req.ip || req.connection.remoteAddress;
    //     console.log(`Incoming request from IP: ${ipAddress},${req.ip},${req.connection.remoteAddress}`);
    //     const currentTime = new Date();
    //     const timeWindow = 60 * 1000; 
    //     const maxAttempts = 5;
    //     const ipExists = await isKeyExist(ipAddress);
    //     if(ipExists){
    //         const data = await getValueByKey(ipAddress);
    //         if(data){
    //             const {latestAttempt, attemptCount} = data;
    //             const timeDifference = currentTime.getTime() - new Date(latestAttempt).getTime();
    //             if(timeDifference < timeWindow && attemptCount >= maxAttempts){
    //                 return res.status(429).json({ message: 'Too many requests' });
    //             }
    //             else if(timeDifference >= timeWindow){
    //                 await setAttempt(ipAddress, 1);
    //                 next();
    //                 return;
    //             }
    //             await setAttempt(ipAddress, attemptCount + 1);
    //             next();
    //             return;
    //         }
    //     }
    //     await setAttempt(ipAddress, 1);
    //     next();
    // })

    app.use(async (req:any, res:any, next:any) => {
        const ipAddress= req.ip || req.connection.remoteAddress || 'unknown';

        const key = `rate-limit:${ipAddress}`;

        const requestCount= await redisClient.incr(key);

        if(requestCount === 1){
            await redisClient.expire(key, 60);
        }

        if(requestCount > 5){
            return res.status(429).json({ message: 'Too many requests' });
        }

        next();

    });
}