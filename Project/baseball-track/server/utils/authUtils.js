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

function issueToken(user) {
    const secret = process.env.JWT_SECRET;

    const header = Buffer.from(
        JSON.stringify({ alg: "HS256", typ: "JWT" })
    ).toString("base64url");

    const payload = Buffer.from(
        JSON.stringify({
            sub: user.id,
            exp: Math.floor(Date.now() / 1000) + 86400
        })
    ).toString("base64url");

    const data = `${header}.${payload}`;

    const signature = crypto
        .createHmac("sha256", secret)
        .update(data)
        .digest("base64url");

    return `${data}.${signature}`;
}

module.exports = {
    hashPassword,
    passwordMatches,
    issueToken
};
