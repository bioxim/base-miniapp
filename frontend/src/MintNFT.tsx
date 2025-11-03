import { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "../../contracts/config";

export default function MintNFT() {
  const [status, setStatus] = useState("");
  const [connected, setConnected] = useState(false);
  const [account, setAccount] = useState("");

  async function connectWallet() {
    if (!window.ethereum) {
      setStatus("Please install MetaMask");
      return;
    }
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const addr = await signer.getAddress();
    setAccount(addr);
    setConnected(true);
    setStatus(`Connected: ${addr}`);
  }

  async function mintNFT() {
    try {
      setStatus("Minting in progress...");
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      const tx = await contract.mintNFT(account, "ipfs://bafybeif7uhr7o6hzar27rohwouktvvhae2evpdvrdum4zk4jok363jp4nm");
      await tx.wait();

      setStatus("✅ NFT minted successfully!");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(error);
      setStatus(`Error: ${error.message}`);
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Supporter NFT</h1>
      {!connected ? (
        <button
          onClick={connectWallet}
          className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Connect Wallet
        </button>
      ) : (
        <button
          onClick={mintNFT}
          className="px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700"
        >
          Mint NFT
        </button>
      )}
      <p className="mt-4 text-sm">{status}</p>
    </div>
  );
}
