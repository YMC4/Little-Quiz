import type { IQuestion } from "../question";
declare global{
    namespace Express{
        interface Request{
            responsePackage?: IQuestion[];
        }
    }
}


export {}