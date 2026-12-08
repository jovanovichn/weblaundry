import { dbObject } from "./object.js";


class Page extends dbObject{

    constructor(uuid){
        super("Pages",uuid);
        this.sk = "website";
    }
    static getPages(websiteId){
        return dbObject.scan("Pages",{
            website: websiteId
        });
    }
}

export {Page}