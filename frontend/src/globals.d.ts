// src/globals.d.ts

// Define un tipo básico para el proveedor de Ethereum inyectado (MetaMask)
interface Window {
  // El tipo 'any' es suficiente para este propósito,
  // pero si usas wagmi o ether/web3, puedes usar tipos más específicos.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ethereum: any;
}