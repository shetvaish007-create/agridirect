import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Landing from './pages/Landing.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Marketplace from './pages/Marketplace.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import LiveBidding from './pages/LiveBidding.jsx'
import Assistant from './pages/Assistant.jsx'
import Listings from './pages/Listings.jsx'
import Intelligence from './pages/Intelligence.jsx'
import Rewards from './pages/Rewards.jsx'
import Store from './pages/Store.jsx'
import Wallet from './pages/Wallet.jsx'
import Profile from './pages/Profile.jsx'
import ComingNext from './pages/ComingNext.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/marketplace" element={<Marketplace />} />
        {/* Remaining pages arrive in Part 2 / Part 3 */}
        <Route path="/marketplace/:id" element={<ProductDetails />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/bidding" element={<LiveBidding />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/intelligence" element={<Intelligence />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/store" element={<Store />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<ComingNext title="Page not found" />} />
      </Route>
    </Routes>
  )
}
