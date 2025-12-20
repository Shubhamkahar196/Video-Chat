

import { createContext } from 'react';
import SocketIoClient from 'socket.io-client'


const WS_Server = "http://localhost:5500";

const SocketContext = createContext<any | null>(null);
const socket = SocketIoClient(WS_Server)

interface Props{
  children: React.ReactNode;
}

const SocketProvider: React.FC<Props> =({children})=>{
  return (
    <SocketContext.Provider value={{ socket }}>
       {children}
     </SocketContext.Provider>
  )
}

export default SocketProvider



