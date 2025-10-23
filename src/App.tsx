import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TransactionsList from "./components/screens/TransactionsList";
import TransactionDetails from "./components/screens/TransactionDetails";
import walletData from "./data/walletData.json";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TransactionsList data={walletData} />} />
        <Route path="/transaction/:id" element={<TransactionDetails />} />
      </Routes>
    </Router>
  );
}
