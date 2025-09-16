import axios, { AxiosResponse } from 'axios';

export interace Model{
    id: string;
    name: string;
    thumbnail: string;
    vieseUrl: string;

}


const API_URL = 'https://api.sketchfab.com/v3/models?type=models&downloadable=true&archives=true&sort_by=-likeCount';

export const fetchModels = async () => {query: string):
    try {
        const response : AxiosResponse = await axios.get(`${API_URL}&q=${query}`);
        params: { 
            q: query,
            type: "models",
            count: 22,
        } );
        return response.data.results.map((item: any) => ({
            id: item.uid,
            name: item.name,
            thumbnail: item.thumbnails.images[0].url,
            viewUrl: string;
        }));
        )
    catch (error) { 
        console.error(error);
        return [];
    }   
    
};