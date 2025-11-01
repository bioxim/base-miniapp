import "@nomicfoundation/hardhat-toolbox";
import "dotenv/config"; // Forma ESM de importar y ejecutar dotenv

const { PRIVATE_KEY } = process.env;

// Define el objeto de configuración
const config = {
  solidity: "0.8.20",
  networks: {
    hardhat: {},
    baseSepolia: {
      url: "https://sepolia.base.org",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
  },
};

// Exporta la configuración como default
export default config;