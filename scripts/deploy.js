import hre from "hardhat";

async function main() {
  // 1. Obtén 'ethers' desde el HRE
  const { ethers } = hre;

  // --- CAMBIO AQUÍ ---
  // Usamos la dirección del WETH (Wrapped Ether) en Base Sepolia.
  // Es un token ERC-20, lo que cumple con la lógica de tu contrato.
  const wethSepoliaAddress = "0x4200000000000000000000000000000000000006"; 
  // -------------------

  // Precio por NFT en WETH (ej: 0.01 WETH con 18 decimales)
  // Nota: Cambié el precio a algo más común para el gas de prueba.
  const price = ethers.parseUnits("0.01", 18); 

  // Obtener la fábrica del contrato
  const SupporterNFT = await ethers.getContractFactory("SupporterNFT");

  // Desplegar pasando los parámetros del constructor: WETH Address y Price
  const supporterNFT = await SupporterNFT.deploy(wethSepoliaAddress, price);

  await supporterNFT.waitForDeployment();

  console.log(`✅ SupporterNFT deployed to: ${await supporterNFT.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});