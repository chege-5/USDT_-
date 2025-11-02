const { ethers } = require("hardhat");

async function main() {
    const FakeUSDT = await ethers.getContractFactory("FakeUSDT");
    const fakeUsdt = await FakeUSDT.deploy();

    await fakeUsdt.deployed();

    console.log(`Fake USDT deployed at: ${fakeUsdt.address}`);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
