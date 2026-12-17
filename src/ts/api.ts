export interface RequestPackage {
    url: string,
    body : string,
    headers: HeadersInit,
    method: ("POST" | "GET" | "PUT")
}


export const api = {

    baseUrl : "http://localhost:3000",

    fetch : async (pckg : RequestPackage) =>{


        const completeUrl : string = api.baseUrl+pckg.url;

        const response = await fetch(
            completeUrl, 
            {
                method:pckg.method,
                body:pckg.body,
                headers:pckg.headers,

            });
        if(response.ok){
            const responseContent = await response.json();
            if(responseContent.status === 200){
                return responseContent;
            }

        }

        

        }
        
      




}