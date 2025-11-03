export const CONTRACT_ADDRESS = "0xCe42ea96845797F533c37734E9e58cB59C7255e3";

export const CONTRACT_ABI = [
  {
    "inputs": [
      { "internalType": "address", "name": "_bioximToken", "type": "address" },
      { "internalType": "uint256", "name": "_price", "type": "uint256" }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
      { "internalType": "address", "name": "to", "type": "address" },
      { "internalType": "string", "name": "uri", "type": "string" }
    ],
    "name": "mintNFT",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];
