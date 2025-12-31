const hre = require("hardhat");

async function main() {
  const TipJar = await hre.ethers.getContractFactory("TipJar");
  const tipJar = await TipJar.deploy();

  await tipJar.waitForDeployment();

  console.log(`TipJar deployed to: ${await tipJar.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
