import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter, Route, Routes} from "react-router";
import './index.css'
import App from './app/App.tsx'
import ErrorPage from "./pages/ErrorPage.tsx";
import LobbyView from "./features/lobby/LobbyView.tsx";
import IndexPage from "@/pages/IndexPage.tsx";
import { WebSocketProvider } from "@/shared/ws/WebSocketProvider.tsx";

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <WebSocketProvider>
            <Routes>
                <Route path="/" element={<IndexPage/>}/>
                <Route path="/test" element={<App/>}/>
                <Route path="/lobby/:lobbyId" element={<LobbyView/>}/>
                <Route path="/lobby" element={<LobbyView/>}/>
                <Route path="/game/:gameId" element={<App/>}/>
                <Route path='/*' element={<ErrorPage/>}/>
            </Routes>
        </WebSocketProvider>
    </BrowserRouter>
    ,
)
