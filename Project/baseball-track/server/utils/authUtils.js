const crypto = require("crypto");

function hashPassword(password, salt = crypto.randomBytes(16)) {
    return new Promise((resolve, reject) => {
        crypto.scrypt(password, salt, 64, (error, key) => {
            if (error) return reject(error);

            resolve(
                `${salt.toString("hex")}:${key.toString("hex")}`
            );
        });
    });
}

async function passwordMatches(password, storedHash) {
    const [saltHex, keyHex] = storedHash.split(":");

    const actual = await hashPassword(
        password,
        Buffer.from(saltHex, "hex")
    );

    const actualKey = Buffer.from(actual.split(":")[1], "hex");
    const expectedKey = Buffer.from(keyHex, "hex");

    return (
        actualKey.length === expectedKey.length &&
        crypto.timingSafeEqual(actualKey, expectedKey)
    );
}

module.exports = {
    hashPassword,
    passwordMatches
};
