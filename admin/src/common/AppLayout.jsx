import { Outlet } from "react-router"

const AppLayout = () => {
  return (
    <div className="w-screen h-screen bg-accent-foreground flex justify-center items-center">
      <Outlet />
    </div>
  )
}

export default AppLayout