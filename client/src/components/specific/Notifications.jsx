import { Avatar, Button, Dialog, DialogTitle, IconButton, ListItem, Stack, Typography } from '@mui/material'
import React, { memo } from 'react'
import { sampleNotifications } from '../../constants/SampleData'

const Notifications = () => {

  const friendRequestHandler=({_id,accept})=>{

  }
  return (
    <Dialog open>
    <Stack p={{xs:"1rem",sm:"2rem"}} maxWidth={"25rem"}>
      <DialogTitle>Notifications</DialogTitle>

   {
    sampleNotifications.length>0
?(sampleNotifications.map(({sender,_id})=> <NotificationsItems sender={sender} _id={_id} handler={friendRequestHandler} key={_id}/>)):(<Typography textAlign={"center"}>No notifications</Typography>   )}     
    </Stack>
    </Dialog>
  );
};

const NotificationsItems= memo(({sender,_id,handler})=>{
  const  {name,avatar}=sender;
  return (
    <ListItem>
     <Stack direction={"row"}
     alignItems={"center"}
     spacing={"1rem"}
     width={"100%"}>
      <Avatar />
      <Typography
       varient="body1"
       sx={{
        flexGlow:1,
        display:"-webkit-box" ,
        WebkitLineClamp:1,
        WebkitBoxOrient:"vertical",
        overflow:"hidden",
        textOverflow:"ellipsis",
        width:"200%",
}}
      
      
      >{`${name}`}</Typography>
      <Stack direction={{
        xs:"column",
        sm:"row"
      }}>
        <Button onClick={()=>handler({_id,accept:true})}>Accept</Button>
   
        <Button color="error" onClick={()=>handler({_id,accept:false})}>Reject</Button>
   

      </Stack>
     </Stack>
  </ListItem>
  )
}
);

export default Notifications
