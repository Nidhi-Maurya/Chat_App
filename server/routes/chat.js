import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import { addMembrs, delteChat, getChatDetails, getMessages, getMyChats, getMyGroups, leaveGroup, newGroupChat, removeMember, renameGroup, sendAttachments } from "../controllers/chat.js";
import { attachmentMulter } from "../middlewares/multer.js";
import { addMemberValidator, chatIdValidator,   newGroupValidator, removeMemberValidator, renameValidator, sendAttachmentsValidator, validateHandler } from "../lib/validators.js";

const app = express.Router();



//After here user must be logged in to access the routes

app.use(isAuthenticated);

app.post("/new",newGroupValidator(),validateHandler, newGroupChat);
app.get("/my",getMyChats);
app.get("/my/groups",getMyGroups);

app.put("/addmembers", addMemberValidator(),validateHandler, addMembrs);
app.put("/removemember", removeMemberValidator(),validateHandler, removeMember);

app.delete("/leave/:id", chatIdValidator(),validateHandler,leaveGroup);

//send attachment
app.post("/message",attachmentMulter,sendAttachmentsValidator(),validateHandler, sendAttachments);


//get message

app.get("/message/:id",chatIdValidator(),validateHandler, getMessages);


// get chat Details,rename,delete
app.route("/:id").get(chatIdValidator(),validateHandler,getChatDetails).put(renameValidator(),validateHandler, renameGroup).delete(chatIdValidator(),validateHandler, delteChat);

export default app;
