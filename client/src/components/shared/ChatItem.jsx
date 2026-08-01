import { Box, Stack, Typography } from '@mui/material'
import { Link } from '../styles/StyledComponents'
import React, { memo } from 'react'
import AvatarCard from './AvatarCard'

const ChatItem = ({avatar=[],
  name,
  _id,
  groupChat=false,
  sameSender,
  isOnline,
  newMessageAlert,
  index=0,
  handleDeleteChat,
}) => {
   

  return <Link
  sx={{
          padding:"0",
  }}
  
  to={`/chat/${_id}`} onContextMenu={(e)=>handleDeleteChat(e,_id,groupChat)}>

    <div style={{
      display:"flex",
      alignItems:"center",
      padding:"1rem",
      gap:"1rem",
      backgroundColor: sameSender? "black":"unset",
     // borderBottom:"1px solid #f0f0f0",
     color:sameSender?"white":"unset",
     position:"relative",
     
    }}>

{/* Avatar Card */}
<AvatarCard avatar={avatar}/>

<Stack>
  <Typography>
    {name}
  </Typography>
  {
    newMessageAlert &&(
      <Typography>{newMessageAlert.count} New Message</Typography>
    )
  }
</Stack>

{
  isOnline && <Box
  sx={{
    width:"10px",
    height:"10px",
    backgroundRadius:"50%",
    backGroundColor:"green",
    position:"absolute",
    top:"50%",
    right:"1rem",
    transform:"translatey(-50%)",
  }}
  
  />
}

    </div>
  </Link>
}

export default memo(ChatItem);
