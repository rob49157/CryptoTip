// hardhat.config.js

require("@nomicfoundation/hardhat-toolbox");  // Gives you ethers, chai, etc.
require("dotenv").config();                   // Loads your .env file

module.exports = {
  solidity: "0.8.28",  // Matches your contract's pragma (change if you used a different version)
  settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  networks: {
    sepolia: {
      url: `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`,
      accounts: [process.env.PRIVATE_KEY],  // Your MetaMask private key (starts with 0x)
    },
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
  mocha: {
    timeout: 40000,
  },

  // Optional but highly recommended: For verifying contracts on Etherscan
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY,
  },
};

