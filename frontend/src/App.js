import WalletConnect from "./components/WalletConnect";
import TransactionList from "./components/TransactionList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>DApp Donasi Etherium</h2>
      <WalletConnect />
      <TransactionList />
    </div>
  )
}
export default App;