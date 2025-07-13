import { Button } from '@/components/ui/button'
import React from 'react'
import toast from 'react-hot-toast'

const AppLayout = () => {
  return (
    <Button variant={'secondary'} onClick={()=>toast.success("DONE")}>Hit Me</Button>
  )
}

export default AppLayout