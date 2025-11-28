const conversations = require("../models/conversations");
const socket_chat = (io) => {
  //this object will store all users online
  let onlineUsers = {};

  // on if i want to read event ("connection,disconnect...")
  // and emit to transfer from the backend server to the frontend server or from the frontend to the backend
  io.on("connection", (socket) => {
    console.log("user connected: ", socket.id);
    //when user send an id that mean i have socket.id
    //i will add this user to my onlineUsers list
    socket.on("addUser", (userID) => {
      onlineUsers[userID] = socket.id; //{1:'123',2:'234'...}
      //onlineUsers.push({userID:socket.id})
      console.log("onlineUsers: ", onlineUsers);
    });

    socket.on("sendMessage", async (data) => {
      // data: senderID,receiverID,message
      const existConversation = await conversations.findOne({
        "users.userID": { $all: [data.senderID, data.receiverID] },
      });
      console.log("exist conversation", existConversation);
      if (!existConversation) {
        const newConversation = new conversations({
          users: [{ userID: data.senderID }, { userID: data.receiverID }],
          messages: [
            {
              message: data.text,
              senderID: data.senderID,
              receiverID: data.receiverID,
            },
          ],
        });
        await newConversation.save();
        console.log("new conversation", newConversation);
      } else {
        existConversation.messages.push({
          message: data.text,
          senderID: data.senderID,
          receiverID: data.receiverID,
        });
        await existConversation.save();
      }
      const receiverSocketID = onlineUsers[data.receiverID];
      console.log("receiver socket id: ", receiverSocketID);
      if (receiverSocketID) {
        //that mean the receiver is connecting now
        io.to(receiverSocketID).emit("receiveMessage", data);
      }
    });
    socket.on("disconnect", () => {
      console.log("user disconnect: ", socket.id);

      //search in the object online users for the user that disconnect and remove it from the object
      for (let key in onlineUsers) {
        if (onlineUsers[key] == socket.id) {
          delete onlineUsers[key];
        }
      }
    });
  });
};
module.exports = socket_chat;
