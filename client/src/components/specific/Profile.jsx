import { Avatar, Stack, Typography } from '@mui/material';
import React from 'react'
import { Face as FaceIcon,AlternateEmail as UserNameIcon,CalendarMonth as CalenderIcon } from '@mui/icons-material';
import moment from "moment";

 
const Profile = () => {
  return (
   <Stack spacing={"2rem"} direction={"column"} alignItems={"center"}>
    <Avatar
        sx={{
          width:200,
          height:200,
          objectFit:"contain",
          marginBottom:"1rem",
          border:"5px solid white"
        }}
    />
    <ProfileCard heading={"Bio"} text={"Alaways Keep your smile!!"}/>
    <ProfileCard heading={"userName"} text={"mauryanidhi1610 " } Icon={<UserNameIcon/>}/>
    <ProfileCard heading={"Name"} text={"Nidhi Maurya"} Icon={<FaceIcon/>}/>
    <ProfileCard heading={"joined"}text={moment('2024-12-11T18:30:00.000Z').fromNow()}  Icon={<CalenderIcon/>}/>
   </Stack>
  );
};

const ProfileCard=({text,Icon,heading})=>(
  <Stack
    direction={"row"}
    alignItems={"center"}
    spacing={"1rem"}
    color={"white"}
    textAlign={"center"}>
      {Icon && Icon}
     <Stack>
      <Typography varient="body1">{text}</Typography>
      <Typography color={"gray"}varient="caption">{heading}</Typography>
     </Stack>
  </Stack>
)

export default Profile
