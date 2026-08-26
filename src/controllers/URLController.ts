import { Request, Response } from 'express';
import { isValidUrl } from '../utils/helper';
import { URLService } from '../services';

export default function urlCongtroller(app:any){
    const urlService = new URLService();

    app.get('/us/:shortCode',async (req:Request,res:Response)=>{
        const shortCode = req.params.shortCode;
        const {doesShortCodeExist,longUrl}=await urlService.getLongURL(String(shortCode));
        if(doesShortCodeExist) return res.redirect(longUrl);

        res.status(404).json({message:"URL does not exist!"});

    })
    
    app.post('/api/set-url', async (req: Request, res: Response)=> {
        try{
            const data= req.body;
            if(!data || Object.keys(data).length === 0){
                return res.status(400).json({ message: 'No data provided' });
            }
            if(data.url && typeof data.url !== 'string'){
                return res.status(400).json({ message: 'Invalid URL format' });
            }
            if(isValidUrl(data.url) === false){
                return res.status(400).json({ message: 'Invalid URL' });
            }

            const urlData = await urlService.setURL(data.url);

            res.status(200).json(urlData);

        }
        catch(error){
            console.error('Error in setURL:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    })
}