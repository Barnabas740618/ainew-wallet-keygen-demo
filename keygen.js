async function generateKeys() {
    try {
        const keyPair = await window.crypto.subtle.generateKey(
            {
                name: "RSA-OAEP",
                modulusLength: 2048,
                publicExponent: new Uint8Array([1, 0, 1]),
                hash: "SHA-256",
            },
            true,
            ["encrypt", "decrypt"]
        );

        const privateKey = await window.crypto.subtle.exportKey("pkcs8", keyPair.privateKey);
        const publicKey = await window.crypto.subtle.exportKey("spki", keyPair.publicKey);

        const privatePem = toPem(privateKey, "PRIVATE KEY");
        const publicPem = toPem(publicKey, "PUBLIC KEY");

        document.getElementById("privateKey").innerText = privatePem;
        document.getElementById("publicKey").innerText = publicPem;

        document.getElementById("walletInfo").classList.remove("hidden");

    } catch (err) {
        console.error("Key generation error:", err);
    }
}

function toPem(buffer, label) {
    const base64 = btoa(String.fromCharCode(...new Uint8Array(buffer)));
    const lines = base64.match(/.{1,64}/g).join("\n");
    return `-----BEGIN ${label}-----\n${lines}\n-----END ${label}-----`;
}

document.getElementById("generateBtn").addEventListener("click", generateKeys);

document.getElementById("copyBtn").addEventListener("click", () => {
    const privateKey = document.getElementById("privateKey").innerText;
    navigator.clipboard.writeText(privateKey);
    alert("Private key copied to clipboard. Keep it safe!");
});