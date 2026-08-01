

export const sampleChats=[{

  avatar:["https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"],
  name:"Nidhi",
  _id:"1",
  groupChat:"false",
  members:["1","2","3"],
},
{
  avatar:["https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"],
  name:"Nidhiiii",
  _id:"2",
  groupChat:"false",
  members:["1","2","3"],
},



];

export const sampleUsers=[

  {
    avatar:["https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"],
    name:"Nidhi",
    _id:"1",
    
  },
  {
    avatar:["https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"],
    name:"SK",
    _id:"2",
   
  }
]
export const sampleNotifications=[

  {
   sender:{
    avatar:["https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"],
    name:"Nidhi",
   },
    _id:"1",
    
  },
  {
    sender:{
      avatar:["https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"],
    name:"SK",
    },
    _id:"2",
   
  }
];

export const sampleMessage=[

  {
    attachments:[],
    content:"hellooEvery one!!!",
    _id:"sdfghjk",
    sender:{
      _id:"user._id",
      name:"Nidhi",
    },
    chat:"chatId",
    createAt:" 2024-12-11T18:30:00.000Z"
    
    },
    
    {
      attachments:[
        {
          public_id:"asdfg2",
          url:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        },
      ],
      content:"",
      _id:"sdfghjk589",
      sender:{
        _id:"asdfghjk",
        name:"Nidhi2",
      },
      chat:"chatId",
      createAt:" 2024-12-11T18:30:00.000Z"
      
      },



      
]

export const dashboardData={
  user:[
    {
      name:"Srgm",
      avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      _id:"1",
      username:"srgm123",
      friends:20,
      groups:5,
    },
    {
      name:"Sim",
      avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      _id:"2",
      username:"ssim123",
      friends:25,
      groups:10,
    },
  ],

  chats:[{
    name:"3Idiots",
    avatar:["https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"],
    _id:"1",
    groupChat:false,
    members:[{_id:"1",avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"},{_id:"2",avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"},],
    totalMembers:2,
    totalMessages:20,
    creator:{
      name:"srgm",
      avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
  },
  {
    name:"3Idiots part 2",
    avatar:["https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"],
    _id:"2",
    groupChat:false,
    members:[{_id:"1",avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"},{_id:"2",avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"},],
    totalMembers:5,
    totalMessages:20,
    creator:{
      name:"sim",
      avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
  },

],

messages:[
  {
    attachments:[],
    content:"learners group",
    _id:"sdfghjk",
    sender:{
      avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name:"Nidhi",
    },
    chat:"chatId",
    groupChat:false,
    createAt:" 2024-12-11T18:30:00.000Z"
    
    },
    
    {
      attachments:[
        {
          public_id:"asdfg2",
          url:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        },
      ],
      content:"",
      _id:"sdfghjk589",
      sender:{
        avatar:"https://images.pexels.com/photos/3792581/pexels-photo-3792581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        name:"Nidhi2",
      },
      chat:"chatId",
      groupChat:true,
      createAt:" 2024-12-11T18:30:00.000Z"
      
      },

]

}