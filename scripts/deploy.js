import { ethers } from "hardhat";

async function main() {
  // Dirección de tu token Bioxim en Base (✅ agregamos 0x)
  const bioximAddress = "0x68e29187a831b5ba1b9e07051e55fb878eb9c93c"; 

  // Precio por NFT en Bioxim (ej: 10 Bioxim con 18 decimales)
  const price = ethers.utils.parseUnits("10", 18);

  // Obtener la fábrica del contrato
  const SupporterNFT = await ethers.getContractFactory("SupporterNFT");

  // Desplegar pasando los parámetros del constructor
  const supporterNFT = await SupporterNFT.deploy(bioximAddress, price);

  await supporterNFT.waitForDeployment();

  console.log(`✅ SupporterNFT deployed to: ${await supporterNFT.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
