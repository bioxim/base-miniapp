// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol"; // <-- CAMBIO: Importamos la interfaz de ERC20

contract SupporterNFT is ERC721URIStorage, Ownable {
    uint256 public nextTokenId = 1;

    // --- Nuevas variables de estado ---
    address public paymentToken; // <-- CAMBIO: Dirección del token (Bioxim)
    uint256 public mintPrice;    // <-- CAMBIO: Precio para mintear (en Bioxim)

    // --- Constructor actualizado ---
    // Acepta los argumentos del deploy script
    constructor(address _paymentToken, uint256 _mintPrice)
        ERC721("Supporter NFT", "SPRT")
        Ownable(msg.sender) 
    {
        paymentToken = _paymentToken;
        mintPrice = _mintPrice;
    }

    // --- Función de Mint actualizada ---
    // Ya no es 'payable' y acepta el token ERC20
    function mintNFT(address to, string memory uri) public { // <-- CAMBIO: Se quitó 'payable'
        
        // 1. Requerimos que el precio sea mayor a cero
        require(mintPrice > 0, "Price must be set");

        // 2. Transferimos el token (Bioxim) desde el usuario (msg.sender)
        //    hacia este contrato (address(this)).
        //    Esto requiere que el usuario haya APROBADO el gasto primero.
        IERC20(paymentToken).transferFrom(msg.sender, address(this), mintPrice);

        // 3. Minteamos el NFT
        _safeMint(to, nextTokenId);
        _setTokenURI(nextTokenId, uri);
        nextTokenId++;
    }

    // --- Función de Retiro actualizada ---
    // Retira los tokens ERC20 acumulados, no ETH
    function withdraw() external onlyOwner {
        // 1. Obtenemos el balance de tokens (Bioxim) que tiene este contrato
        uint256 balance = IERC20(paymentToken).balanceOf(address(this));
        require(balance > 0, "No tokens to withdraw");

        // 2. Transferimos todos los tokens al dueño del contrato
        IERC20(paymentToken).transfer(owner(), balance);
    }
}