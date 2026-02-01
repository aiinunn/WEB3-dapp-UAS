import { ethers } from "ethers";
import { useState } from "react";

function WalletConnect() {
    const [account, setAccount] = useState("");
    const [balance, setBalance] = useState("");

    const connectWallet = async () => {
        try {
            if (!window.ethereum) {
                alert("Silahkan install MetaMask!");
                return;
            }

            const provider = new ethers.BrowserProvider(window.ethereum);
            await provider.send("eth_requestAccounts", []);
            const signer = await provider.getSigner();

            const addres = await signer.getAddress();
            const balanceWei = await provider.getBalance(addres);
            const balanceEth = ethers.formatEther(balanceWei);

            setAccount(addres);
            setBalance(balanceEth);
         } catch (error) {
            alert("Gagal menghubungkan wallet");
        
         }
    };
    return (
        <div>
            <button onClick={connectWallet}>
              {account ? `Connected: ${account.slice(0, 6)}...${account.slice(-4)} | Balance: ${balance} ETH` : "Connect Wallet"}
                </button>
                {balance && <p>Balance: {balance} ETH</p>}
                </div>
    );
}
export default WalletConnect;