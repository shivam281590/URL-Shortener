import {prisma} from "../lib/prisma";

export default class URLRepository {

    async isShortCodeExists(shortCode: string): Promise<boolean> {
        const result = await prisma.url.findUnique({
            where: {
                shortUrl: shortCode
            }
        });
        return !!result;
    }

    async createURL(url: string, shortCode: string): Promise<any> {
        const existingUrl = await prisma.url.findFirst({
            where: {
                longUrl: url
            }
        });
        if(existingUrl){
            return existingUrl;
        }
        const result = await prisma.url.create({
            data: {
                longUrl: url,
                shortUrl: shortCode
            }
        });
        return result;
    }

    async getLongURL(shortCode:string){
        const data=await prisma.url.findUnique({
            where:{
                shortUrl:shortCode
            }
        })
        return data;
    }
}

