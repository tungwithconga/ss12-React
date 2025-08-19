import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Bai1 from './component/ListCourse.tsx'
import Calculation from './component/Caculation.tsx'
import ColorBox from './component/ColorBox.tsx'
import UserInfo from './component/UserInfo.tsx'
import FormatName from './component/FormatName.tsx'
import AdminIndex from './component/AdminIndex/AdminIndex.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Bai1 />
    <Calculation />
    <ColorBox/>
    <UserInfo />
    <FormatName />
    <AdminIndex />
  </StrictMode>,
)
