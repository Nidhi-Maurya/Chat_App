import {body, param, validationResult} from 'express-validator'
import { ErrorHandler } from '../utils/utility.js';



 
const validateHandler=(req,res,next)=>{

  const errors=validationResult(req);

const errorMessages=errors.array().map((error)=>error.msg).join(",");

 console.log(errorMessages);
if(errors.isEmpty()) return next();
else next (new ErrorHandler(errorMessages,400));
};


// validation in registertration ........
const registerValidator=()=>[

 body("name","please Enter Name").notEmpty(),
 body("username","please Enter Username").notEmpty(),
 body("bio","please Enter Bio").notEmpty(),
 body("password","please Enter Pawssword").notEmpty(),
//  check("avatar","Please Upload Avatar").notEmpty(),
];

// valiadation in login time .............
const loginValidator=()=>[
  body("username","please Enter Username").notEmpty(),
  body("password","please Enter Pawssword").notEmpty(),
 ];

 // validation when we make group for chat............
 const newGroupValidator =()=>[
  body("name","please Enter Name").notEmpty(),
  body("members").notEmpty().withMessage("please Enter Members").isArray({min:2,max:100}).withMessage("members must be between 2-100"),
 ];

 // validation when add members in groups............
 
 const addMemberValidator =()=>[
  body("chatId","please Enter Chat ID").notEmpty(),
  body("members").notEmpty().withMessage("please Enter Members").isArray({min:1,max:97}).withMessage("members must be between 1-97"),
 ];

 // Validation when admin remove members from group
 const removeMemberValidator =()=>[
  body("chatId","please Enter Chat ID").notEmpty(),
  body("userId","please Enter User ID").notEmpty(),
  
 ];

 // validation for leaving a group 
//  const leaveGroupValidator =()=>[
//   param("id","please Enter Chat ID").notEmpty(),
 
  
//  ];

 // validation for sending attachments

  const sendAttachmentsValidator =()=>[
    body("name","please Enter Name").notEmpty(),
    // check("files").notEmpty().withMessage("Please Upload Attachments").isArray({min:1,max:5}).withMessage("attachments must be between 1-5"),
 ];

 // getting message validation

 // here we use chatId validator becuase its only wants id from params so we validate it one time and use many time 
  const chatIdValidator =()=>[
    param("id","please Enter Chat ID").notEmpty(),
  
 ];

 //renaming validation
 const renameValidator=()=>[
  param("id","please Enter Chat ID").notEmpty(),
  body("name","please Enter new Name  of Group").notEmpty(),
 ]

 // sending request validations
 const sendReuestValidator=()=>[
 
  body("userId","please Enter User Id ").notEmpty(),
 ]

 // Accept request validations
 const acceptReuestValidator=()=>[
 
  body("requestId","please Enter Request Id").notEmpty(),
  body("accept").notEmpty().withMessage("  Accept Request ").isBoolean().withMessage("Accept must be boolean"),
 ];

 // Addmin Login validator
 const adminLoginValidator=()=>[
 
  body("secretKey","please Enter Secret Key").notEmpty(),
 
 ];



export{registerValidator,validateHandler,loginValidator,newGroupValidator,addMemberValidator,removeMemberValidator,sendAttachmentsValidator,chatIdValidator,renameValidator,sendReuestValidator,acceptReuestValidator,adminLoginValidator};
