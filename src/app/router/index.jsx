import { BrowserRouter, Routes, Route,} from "react-router-dom"
import DashboardLayout from "../../layouts/DashboardLayout"
import Dashboard from "../../pages/Dashboard"
import Marketting from "../../pages/Marketting"
import OrderLive from "../../pages/OrderLive"
import Customer from "../../pages/Customer"
import Transaction from "../../pages/Transaction"
import Portfolio from "../../pages/Portfolio"
import Commission from "../../pages/Commission"
import Report from "../../pages/Report"
import VerifyKYC from "../../pages/VerifyKYC"
import Notification from "../../pages/Notification"
import Audit from "../../pages/Audit"
import SystemHealth from "../../pages/SystemHealth"
import Settings from "../../pages/Settings"


export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<DashboardLayout />}
                >
                    <Route
                        index
                        element={<Dashboard />}
                    />
                    <Route
                        path="marketting"
                        element={<Marketting/>}
                    />
                    <Route
                        path="orders"
                        element={<OrderLive/>}
                    />
                    <Route
                        path="customers"
                        element={<Customer/>}
                    />
                    <Route
                        path="transactions"
                        element={<Transaction/>}
                    />
                    <Route
                        path="portfolio"
                        element={<Portfolio/>}
                    />
                    <Route
                        path="marketting"
                        element={<Marketting/>}
                    />
                    <Route
                        path="commission"
                        element={<Commission/>}
                    />
                    <Route
                        path="report"
                        element={<Report/>}
                    />
                    <Route
                        path="verify-kyc"
                        element={<VerifyKYC/>}
                    />
                    <Route
                        path="notifications"
                        element={<Notification/>}
                    />
                    <Route
                        path="audit"
                        element={<Audit/>}
                    />
                    <Route
                        path="system-health"
                        element={<SystemHealth/>}
                    />
                    <Route
                        path="settings"
                        element={<Settings/>}
                    />

                </Route>
            </Routes>
        </BrowserRouter>
    )
}