export const factoryAbi = [
    {
      "inputs": [{"internalType":"address","name":"_keeper","type":"address"}],
      "stateMutability":"nonpayable","type":"constructor"
    },
    {
      "anonymous": false,
      "inputs": [
        {"indexed":true,"internalType":"address","name":"vaultAddress","type":"address"},
        {"indexed":true,"internalType":"address","name":"creator","type":"address"},
        {"indexed":false,"internalType":"address","name":"beneficiary","type":"address"},
        {"indexed":false,"internalType":"uint256","name":"unlockDate","type":"uint256"},
        {"indexed":false,"internalType":"string","name":"name","type":"string"}
      ],
      "name":"VaultCreated",
      "type":"event"
    },
    {
      "inputs": [
        {"internalType":"address","name":"beneficiary","type":"address"},
        {"internalType":"uint256","name":"unlockDate","type":"uint256"},
        {"internalType":"string","name":"name","type":"string"},
        {"internalType":"address","name":"strategy","type":"address"}
      ],
      "name":"createVault",
      "outputs":[{"internalType":"address","name":"","type":"address"}],
      "stateMutability":"nonpayable",
      "type":"function"
    },
    {
      "inputs": [],
      "name":"allVaults",
      "outputs":[{"internalType":"address[]","name":"","type":"address[]"}],
      "stateMutability":"view",
      "type":"function"
    }
  ];
  