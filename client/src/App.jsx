
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Berberine from './pages/Berberine';
import SteeringLock from './pages/SteeringLock';
import PerfectX from './pages/PerfectX';
import Order from './pages/Order';
import Success from './pages/Success';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Store */}
        <Route path="/" element={<Home />} />

        {/* Product Landing Pages */}
        <Route path="/berberine/" element={<Berberine />} />
        <Route path="/steering-lock/" element={<SteeringLock />} />
        <Route path="/perfectx/" element={<PerfectX />} />

        {/* Order and Confirmation Pages */}
        <Route path="/order/:product" element={<Order />} />
        <Route path="/success" element={<Success />} />

        {/* Unknown Routes */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
