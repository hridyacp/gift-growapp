// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

import "./interfaces/IYieldStrategy.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract GiftVault is ReentrancyGuard {
    address public factory;
    address public beneficiary;
    uint256 public unlockDate;
    string public vaultName;
    mapping(address => uint256) public localBalances;
    IYieldStrategy public strategy;

    event GiftReceived(address indexed from, address indexed token, uint256 amount, string message, uint256 timestamp);
    event Claimed(address indexed to, uint256 ethAmount, uint256 timestamp);
    event RecurringExecuted(address indexed executor, address indexed token, uint256 amount, uint256 timestamp);

    modifier onlyFactory() {
        require(msg.sender == factory, "only factory");
        _;
    }

    constructor(address _beneficiary, uint256 _unlockDate, string memory _vaultName, address _strategy) {
        factory = msg.sender;
        beneficiary = _beneficiary;
        unlockDate = _unlockDate;
        vaultName = _vaultName;
        strategy = IYieldStrategy(_strategy);
    }

    receive() external payable {
        require(msg.value > 0, "zero eth");
        emit GiftReceived(msg.sender, address(0), msg.value, "", block.timestamp);
    }

    function addGiftETH(string calldata message) external payable nonReentrant {
        require(msg.value > 0, "zero eth");
        emit GiftReceived(msg.sender, address(0), msg.value, message, block.timestamp);
    }

    function addGiftERC20(address token, uint256 amount, string calldata message) external nonReentrant {
        require(amount > 0, "zero amount");
        IERC20(token).transferFrom(msg.sender, address(this), amount);
        if (address(strategy) != address(0)) {
            IERC20(token).approve(address(strategy), amount);
            strategy.deposit(token, amount);
        } else {
            localBalances[token] += amount;
        }
        emit GiftReceived(msg.sender, token, amount, message, block.timestamp);
    }

    function executeRecurring(address token, uint256 amount, address to) external onlyFactory nonReentrant {
        require(amount > 0, "zero amount");
        if (token == address(0)) {
            require(address(this).balance >= amount, "insufficient eth");
            payable(to).transfer(amount);
        } else {
            if (address(strategy) != address(0)) {
                strategy.withdraw(token, amount, to);
            } else {
                require(localBalances[token] >= amount, "insufficient token");
                localBalances[token] -= amount;
                IERC20(token).transfer(to, amount);
            }
        }
        emit RecurringExecuted(msg.sender, token, amount, block.timestamp);
    }

    function claim() external nonReentrant {
        require(msg.sender == beneficiary, "only beneficiary");
        require(block.timestamp >= unlockDate, "locked");

        uint256 ethBal = address(this).balance;
        if (ethBal > 0) {
            payable(beneficiary).transfer(ethBal);
        }

        emit Claimed(beneficiary, ethBal, block.timestamp);
    }
}
