import { randomUUID } from 'node:crypto';

class Uuid{
    static getUuid(){
        return randomUUID();
    }
}

export {Uuid};