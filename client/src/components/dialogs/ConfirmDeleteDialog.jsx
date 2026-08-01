import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'
import React from 'react'

const ConfirmDeleteDialog = ({open,handleClose,delteHandler}) => {
  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Confirm Delete </DialogTitle>
      <DialogContent>
        <DialogContentText>
        Are you sure do you want to Delete this group?
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button color="error" onClick={handleClose}>No</Button>
        <Button onClick={delteHandler} color="success">Yes</Button>
      </DialogActions>
    </Dialog>
  )
}

export default ConfirmDeleteDialog
