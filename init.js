const mongoose=require('mongoose');
const Chat=require('./models/chat.js');

main()
    .then(()=>{
        console.log("Connection successfull");
    })
    .catch((err)=>{
        console.log(err); 
    })
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/mongochat');
}

let newChats = [
    {
      from: "eve",
      to: "adam",
      message: "send me notes!",
      created_at: new Date(),
    },
    {
      from: "adam",
      to: "eve",
      message: "sure, sending now",
      created_at: new Date(),
    },
    {
      from: "john",
      to: "eve",
      message: "did you complete the assignment?",
      created_at: new Date(),
    },
    {
      from: "eve",
      to: "john",
      message: "almost done, will share soon",
      created_at: new Date(),
    },
    {
      from: "sara",
      to: "adam",
      message: "can you explain the last topic?",
      created_at: new Date(),
    },
    {
      from: "adam",
      to: "sara",
      message: "yes, let's discuss in the evening",
      created_at: new Date(),
    },
    {
      from: "mike",
      to: "eve",
      message: "are you joining the meeting?",
      created_at: new Date(),
    },
    {
      from: "eve",
      to: "mike",
      message: "yes, I’ll be there",
      created_at: new Date(),
    },
    {
      from: "alex",
      to: "john",
      message: "share the project repo link",
      created_at: new Date(),
    },
    {
      from: "john",
      to: "alex",
      message: "sent it on email",
      created_at: new Date(),
    },
    {
      from: "sara",
      to: "eve",
      message: "thanks for the help yesterday",
      created_at: new Date(),
    },
    {
      from: "eve",
      to: "sara",
      message: "no problem at all 😊",
      created_at: new Date(),
    },
    {
      from: "adam",
      to: "mike",
      message: "did you push the latest changes?",
      created_at: new Date(),
    },
    {
      from: "mike",
      to: "adam",
      message: "yes, just pushed to main",
      created_at: new Date(),
    },
    {
      from: "alex",
      to: "eve",
      message: "can you review my PR?",
      created_at: new Date(),
    },
  ];

  Chat.insertMany(newChats);