import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter, Route, Routes} from "react-router";
import './index.css'
import GamePage from "@/pages/GamePage.tsx"
import ErrorPage from "./pages/ErrorPage.tsx";
import LobbyView from "./features/lobby/LobbyView.tsx";
import IndexPage from "@/pages/IndexPage.tsx";
import { WebSocketProvider } from "@/shared/ws/WebSocketProvider.tsx";

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <WebSocketProvider>
            <Routes>
                <Route path="/" element={<IndexPage/>}/>
                <Route path="/test" element={<GamePage/>}/>
                <Route path="/lobby/:lobbyId" element={<LobbyView/>}/>
                <Route path="/lobby" element={<LobbyView/>}/>
                <Route path="/game/:gameId" element={<GamePage/>}/>
                <Route path='/*' element={<ErrorPage/>}/>
            </Routes>
        </WebSocketProvider>
    </BrowserRouter>
    ,
)
