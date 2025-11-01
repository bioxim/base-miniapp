// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract SupporterNFT is ERC721URIStorage, Ownable {
    uint256 public nextTokenId = 1;
    IERC20 public bioximToken;
    uint256 public price;

    constructor(address _bioximToken, uint256 _price) ERC721("Supporter NFT", "SPRT") Ownable(msg.sender) {
        bioximToken = IERC20(_bioximToken);
        price = _price;
        // owner se asigna automáticamente al deployer
    }

    function mintNFT(address to, string memory uri) public {
        require(
            bioximToken.transferFrom(msg.sender, owner(), price),
            "Payment failed"
        );

        _safeMint(to, nextTokenId);
        _setTokenURI(nextTokenId, uri);
        nextTokenId++;
    }

    function withdrawBioxim() external onlyOwner {
        uint256 balance = bioximToken.balanceOf(address(this));
        require(balance > 0, "No Bioxim to withdraw");
        bioximToken.transfer(owner(), balance);
    }
}
