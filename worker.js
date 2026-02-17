import {Worker } from "bullmq";


const complete = () => new Promise((resolve,reject)=> setTimeout(()=> resolve(),5*1000))


const worker = new Worker("notification-queue", async(job)=>{
    console.log(`Message recv is ${job.id}`);
    console.log(`Processing message ${job.id}`);
    console.log(`Sending email to ${job.data.email}`);
    await complete()
    console.log("Email Sent");
},
    {connection:{
        host: "172.18.0.2",
        post: "6379",
    }
},
);