
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './components/Home';
import Writings from './pages/Writings';
import WritingDetails from './pages/WritingDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* All writings */}
        <Route path="/writings" element={<Writings />} />

        {/* Individual writing */}
        <Route path="/writings/:id" element={<WritingDetails />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
