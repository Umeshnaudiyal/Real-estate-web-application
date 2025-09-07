import { BASE_URL } from "../../constant/api";
import axios from "axios";

export const get_listing = async () => {
     try{
        const response = await axios.get(`${BASE_URL}/properties/PropertyListing`)
        return response;
     }
     catch(err){
        console.log(err);
        return null;

     }
}