import express from "express";
import { acceptFriendRequest, getAllNotifications, getMyFriends, getMyProfile, login, logout, newUser, searchUser, sendFriendRequest } from "../controllers/user.js";
import { singleAvatar } from "../middlewares/multer.js";
import { isAuthenticated } from "../middlewares/auth.js";
import { acceptReuestValidator, loginValidator, registerValidator, sendAttachmentsValidator, sendReuestValidator, validateHandler } from "../lib/validators.js";

const app = express.Router();

app.post("/new", singleAvatar, registerValidator(),validateHandler,newUser);
app.post("/login",loginValidator(),validateHandler, login);

//After here user must be logged in to access the routes

app.use(isAuthenticated);

app.get("/me", getMyProfile);

app.get("/logout",logout);

app.get("/search",searchUser);

app.put("/sendrequest",sendReuestValidator(), 
validateHandler, sendFriendRequest);

app.put("/acceptrequest", acceptReuestValidator(), validateHandler,acceptFriendRequest );

app.put("/notifications",  getAllNotifications);


app.get("/friends", getMyFriends);



export default app;
