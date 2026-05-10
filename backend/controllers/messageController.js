const Conversion = require("../models/conversionModel");
const Message = require("../models/messageModel");
const { getReceiverSocketId, io } = require("../socket/socket");

const sendMessage = async (request, response) => {
  try {
    const senderId = request.id;
    const receiverId = request.params.id;
    const { message } = request.body;

    let getConversation = await Conversion.findOne({
      participants: { $all: [senderId, receiverId] },
    });

    if (!getConversation) {
      getConversation = await Conversion.create({
        participants: [senderId, receiverId],
      });
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      message,
    });

    if (newMessage) {
      getConversation.messages.push(newMessage._id);
    }

    await Promise.all([getConversation.save(), newMessage.save()]);
    // SOCKET IO
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    return response.status(201).json({ newMessage });
  } catch (error) {
    console.log(error);
  }
};

const getMessage = async (request, response) => {
  try {
    const receiverId = request.params.id;
    const senderId = request.id;
    const conversation = await Conversion.findOne({
      participants: { $all: [senderId, receiverId] },
    }).populate("messages");
    return response.status(200).json(conversation?.messages);
  } catch (error) {
    console.log(error);
  }
};


module.exports = {sendMessage,getMessage}


