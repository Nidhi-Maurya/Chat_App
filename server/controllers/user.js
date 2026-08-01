import { compare } from "bcrypt";
import { User } from "../models/user.js";
import { cookieOptions, emitEvent, sendToken } from "../utils/features.js";
import { ErrorHandler } from "../utils/utility.js";
import { TryCatch } from "../middlewares/error.js";
import { Chat } from "../models/chat.js";
import { Request } from "../models/request.js";
import { NEW_REQUEST, REFETCH_CHATS } from "../constants/event.js";
import { getOtherMember } from "../lib/helper.js";

// Create a new User and save it to the database and save  token in cookie
const newUser = TryCatch(async (req, res,next) => {
  const { name, username, password, bio } = req.body;


  const file= req.file;
  // console.log(file);

if(!file) return next(new ErrorHandler("Please Upload Avatar"));



  const avatar = {
    public_id: "wertyu",
    url: "ertyui",
  };
  const user = await User.create({
    name,
    bio,
    username,
    password,
    avatar,
  });
  sendToken(res, user, 201, "User created");
});
// Login User and Save token in cookie
const login = TryCatch(async (req, res, next) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username }).select("+password");

  if (!user) return next(new ErrorHandler("Invalid Username Or Password", 404));

  const isPasswordMatch = await compare(password, user.password);

  if (!isPasswordMatch)
    return next(new ErrorHandler("Invalid Username Or Password", 404));

  sendToken(res, user, 200, `Welcome Back ,${user.name}`);
});

// getting profile
const getMyProfile = TryCatch(async (req, res, next) => {
  const user = await User.findById(req.user);

  if (!user) return next(new ErrorHandler("User not found", 404));
  res.status(200).json({
    success: true,
    user,
  });
});

// logout function

const logout = TryCatch(async (req, res) => {
  return res
    .status(200)
    .cookie("chat-token", "", { ...cookieOptions, maxAge: 0 })
    .json({
      success: true,
      message: "LogOut Successfully",
    });
});

/// Search User

const searchUser = TryCatch(async (req, res) => {
  const { name = " " } = req.query;
  const myChats = await Chat.find({ groupChat: false, members: req.user });

  // all user from my chat that is my friend and people I have taked with them
  const allUsersFromMyChats = myChats.map((chat) => chat.members).flat();
  //flat or we use .flatMap()
  //without  flat method we got out put as like arrays ke ander array  but after using flat method we get a object array;

  const allUsersExceptMeAndFriends = await User.find({
    _id: { $in: allUsersFromMyChats },
    name: { $regex: name, $options: "i" },

    //$regex method is used to find the mathching pattern from search bar like== nidhi--dhi its patternmatched
  });

  const users = allUsersExceptMeAndFriends.map(({ _id, name, avatar }) => ({
    _id,
    name,
    avatar: avatar.url,
  }));

  return res.status(200).json({
    success: true,
    // message: name,

    users,
  });
});

// sending request

const sendFriendRequest = TryCatch(async (req, res, next) => {
  const { userId } = req.body;
  const request = await Request.findOne({
    $or: [
      { sender: req.user, receiver: userId },
      { sender: userId, receiver: req.user },
    ],
  });

  if (request) return next(new ErrorHandler("Request already Sent", 400));

  await Request.create({
    sender: req.user,
    receiver: userId,
  });

  emitEvent(req, NEW_REQUEST, [userId]);

  return res.status(200).json({
    success: true,
    message: "Friend Request Sent",
  });
});

// accept Request

const acceptFriendRequest = TryCatch(async (req, res, next) => {
  const { requestId, accept } = req.body;

  const request = await Request.findById(requestId)
    .populate("sender", "name")
    .populate("receiver", "name");

  if (!request) return next(new ErrorHandler("Request not Found", 404));

  if (request.receiver._id.toString() !== req.user.toString())
    return next(
      new ErrorHandler("You are not authorized to accept this request", 401)
    );

  if (!accept) {
    await request.deleteOne();

    return res.status(200).json({
      success: true,
      message: " Friend Request Rejected ",
    });
  }

  const members = [request.sender._id, request.receiver._id];

  await Promise.all([
    Chat.create({
      members,
      name: `${request.sender.name}-${request.receiver.name}`,
    }),
    request.deleteOne(),
  ]);

  emitEvent(req, REFETCH_CHATS, members);

  return res.status(200).json({
    success: true,
    message: "Friend Request Accepted",
    senderId: request.sender._id,
  });
});

const getAllNotifications = TryCatch(async (req, res) => {
  const requests = await Request.find({ receiver: req.user }).populate(
    "sender",
    "name avatar"
  );

  const allRequests = requests.map(({ _id, sender }) => ({
    _id,
    sender: {
      _id: sender._id,
      name: sender.name,
      avatar: sender.avatar.url,
    },
  }));

  return res.status(200).json({
    success: true,
     allRequests,
  });
});


//friend request
const getMyFriends = TryCatch(async (req, res) => {


  const chatId=req.query.chatId;
  const chats=await Chat.find({members:req.user,groupChat:false}).populate("members","name avatar");
  
  const friends=chats.map(({members})=>{
const otherUser =getOtherMember(members,req.user);


return {
  _id:otherUser._id,
  name:otherUser.name,
  avatar:otherUser.avatar.url,
}

  });

  if(chatId){

const chat=await Chat.findById(chatId);

const availableFriends=friends.filter((friend)=>!chat.members.includes(friend._id));

return res.status(200).json({
  success:true,
  friends:availableFriends,
})
  }else{
    return res.status(200).json({
      success:true,
      friends
    });
  }


});





export {
  login,
  newUser,
  getMyProfile,
  logout,
  searchUser,
  sendFriendRequest,
  acceptFriendRequest,
  getAllNotifications,
  getMyFriends
};
