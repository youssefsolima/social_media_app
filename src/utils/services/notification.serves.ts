import firebaseapp from "./notification";

export class NotificationService {
   
    async sendnotification({token, data}:{token:string , data:{title:string , body:string}})
    {const message = {
        token,
        data,
    };
    return await firebaseapp.messaging().send(message);
    }

    async sendnotifications({tokens, data}:{tokens:string[] , data:{title:string , body:string}})
    {const message = {
        tokens,
        data,
    };
    return await Promise.allSettled(tokens.map((token)=> {
     return this.sendnotification({token, data})
    }));
    }
}

export const notificationService = new NotificationService();
