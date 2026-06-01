import { Outlet } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import Topbar from "../components/Topbar"


export default function DashboardLayout() {
    return (
        <div className="flex h-screen bg-[#020e17] text-white overflow-hidden">
            {/* SIDEBAR */}
            <Sidebar />
            {/* MAIN */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* TOPBAR */}
                <div className="shrink-0">
                    <Topbar />
                </div>
                {/* CONTENT */}
                <div className="flex-1 overflow-y-auto">
                    {/* CENTER + WIDTH CONTROL */}
                    <div className="max-w-[1400px] mx-auto w-full px-4 py-4">
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    )
}