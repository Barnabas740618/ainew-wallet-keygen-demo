# AInew Wallet – Browser‑Based RSA Key Pair Generator  
**Pure JavaScript • WebCrypto API • No Backend • No Private Key Transmission**

This project demonstrates how to generate a secure RSA‑2048 key pair **entirely in the browser** using the modern **WebCrypto API**.  
The private key never leaves the user’s device, making this approach suitable for:

- cryptocurrency wallets  
- secure authentication systems  
- client‑side encryption  
- zero‑knowledge architectures  
- privacy‑focused applications  

This demo is based on the real key‑generation logic used in the AInew project.

---

## 🚀 Features

- ✔ RSA‑2048 key pair generation (WebCrypto API)  
- ✔ Private key exported in **PEM format**  
- ✔ Public key exported in **PEM format**  
- ✔ Private key **never sent to the server**  
- ✔ Copy‑to‑clipboard support  
- ✔ Clean, modern UI  
- ✔ No backend required  
- ✔ Works in any modern browser  

---

## 📂 Project Structure

---

## 🖥 How to Run

1. Download or clone the repository  
2. Open `index.html` in any modern browser  
3. Enter a username  
4. Click **Generate Keys**  
5. Your RSA key pair appears instantly  
6. Copy the private key and store it safely  

No server, no backend, no installation required.

---

## 🔐 Security Model

### ✔ Private key never leaves the browser  
The RSA private key is generated and exported **locally** using the WebCrypto API.  
It is **not uploaded**, **not transmitted**, and **not stored** by the application.

### ✔ Public key can be safely sent to the server  
Only the public key is intended to be transmitted or stored.

### ✔ Suitable for wallet‑like systems  
This model is identical to how:

- crypto wallets  
- passwordless login systems  
- zero‑knowledge apps  

handle key material.

---

