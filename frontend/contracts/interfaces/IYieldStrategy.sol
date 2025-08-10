// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

interface IYieldStrategy {
    function deposit(address token, uint256 amount) external;
    function withdraw(address token, uint256 amount, address to) external;
    function investedBalance(address token) external view returns (uint256);
}

