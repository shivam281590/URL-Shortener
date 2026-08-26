import generateShortCode from "../lib/uniqueCode";
import { URLRepository } from "../repositories";
import { formatData,isKeyExist,getValueByKey,setValueByKey } from "../utils/helper";

export default class URLService{

    private urlRepository: URLRepository;

    constructor() {
        this.urlRepository = new URLRepository();
    }
    
    async setURL(url: string): Promise<any> {
        let shortCode: string;
        do{
            shortCode = generateShortCode(6);
        }while(await this.urlRepository.isShortCodeExists(shortCode))
        
        const urlData = await this.urlRepository.createURL(url, shortCode);
        return formatData(urlData);
    }

    async getLongURL(shortCode:string){
        const haveKeyInRedis = await isKeyExist(shortCode)
        if(haveKeyInRedis){
            const data= await getValueByKey(shortCode);
            if(data)
            return formatData({doesShortCodeExist:true,...data});
        }
        const data=await this.urlRepository.getLongURL(shortCode);
        if(data){
            await setValueByKey(shortCode,data);
        }
        return formatData({doesShortCodeExist:true,...data});
    }
}