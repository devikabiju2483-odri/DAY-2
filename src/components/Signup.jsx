import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <h3>Signup page</h3>
        <TextField label="Name" variant ="outlined"/> <br />
        <TextField label="Age" variant ="outlined"/> <br />
        <TextField label="Address" variant ="outlined"/> <br />
        <TextField label="City" variant ="outlined"/> <br />
        <Button variant="contained">Contained</Button>
        
    </div>
  )
}

export default Signup