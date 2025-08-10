// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

import "./GiftVault.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract VaultFactory is Ownable {
    
    address[] public vaults;
    mapping(address => address[]) public vaultsByCreator;
    address public keeper;

    event VaultCreated(
        address indexed vaultAddress,
        address indexed creator,
        address beneficiary,
        uint256 unlockDate,
        string name
    );
    event KeeperUpdated(address indexed newKeeper);

    // Pass initialOwner to Ownable constructor
    constructor(address initialOwner, address _keeper) Ownable(initialOwner) {
        keeper = _keeper;
    }

    function createVault(
        address beneficiary,
        uint256 unlockDate,
        string memory name,
        address strategy
    ) external returns (address) {
        GiftVault v = new GiftVault(beneficiary, unlockDate, name, strategy);
        vaults.push(address(v));
        vaultsByCreator[msg.sender].push(address(v));
        emit VaultCreated(address(v), msg.sender, beneficiary, unlockDate, name);
        return address(v);
    }

    function setKeeper(address _keeper) external onlyOwner {
        keeper = _keeper;
        emit KeeperUpdated(_keeper);
    }

    function keeperExecuteRecurring(
        address payable vault,
        address token,
        uint256 amount,
        address to
    ) external {
        require(msg.sender == keeper, "only keeper");
        GiftVault(vault).executeRecurring(token, amount, to);
    }

    function allVaults() external view returns (address[] memory) {
        return vaults;
    }
}
