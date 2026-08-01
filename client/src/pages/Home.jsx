import React from 'react'
import AppLayout from '../components/layout/AppLayout'
import { Box, Typography } from '@mui/material';
import { grayColor } from '../constants/color';

function Home() {
  return (
  <Box  >
 <Typography p={"2rem"} variant="h5" textAlign={"center"}  bgcolor={grayColor}>Select a friend to Chat</Typography>
  </Box>
  )
}

export default AppLayout()(Home);


// bgcolor={grayColor} height={"100%"}