// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

import "./interfaces/IYieldStrategy.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract AaveAdapterMock is IYieldStrategy, Ownable {
    uint256 public totalDeposits;
    mapping(address => uint256) public balances;

    constructor(address initialOwner) Ownable(initialOwner) {}

    function deposit(address token, uint256 amount) external override {
        totalDeposits += amount;
        balances[token] += amount;
    }

    // Updated signature to match IYieldStrategy
    function withdraw(address token, uint256 amount, address to) external override {
        require(balances[token] >= amount, "insufficient balance");
        balances[token] -= amount;
        totalDeposits -= amount;
        // Here you'd transfer tokens to `to` in a real contract
    }

   function getTotalDeposits(address) external view returns (uint256) {
    return totalDeposits;
}


    // Added missing interface method
    function investedBalance(address token) external view override returns (uint256) {
        return balances[token];
    }
}
