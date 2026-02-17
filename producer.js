import { Queue } from "bullmq";



const notificationQueue = new Queue("notification-queue",
    {
        host: '172.18.0.2',
        port: '6379'
    }
)



async function init(){
    const res = await notificationQueue.add("email to be send",{
        email: "me@gmail.com",
        message: "autopay is tommorrow",
        from: "applemedia",
    });

    console.log("message pushed",res.id)
}

init()


