Nama : Nun Ainun Aris
NIM  : 241111078
Kelas: Imformatika c

Aplikasi web full-stack sederhana terintegrasi dengan Etherium Blokchain (Sepolia Tesnet)

Teknologi yang digunakan:
- Frontend : React.js, Ether.js, Axios
- Backend  : Node.js, Express.js
- Blokchain: Ethereum Sepolia Tesnet
- Wallet   : MetaMask

Struktur Project :
blokchain-donation-app/
- frontend / #React.js + Ether.js
- backend  / #Node.js  + Express API (dummy data)

Smart Contract
- donate() => mengirim donasi ETH
- totalDonations() => total donasi
- getDonorCount() => jumlah donor
Smart contract di deploy menggunakan Remix IDE dan di akses melalui Ether.js.

Cara menjalankan aplikasi
1. Backend (API Dummy)
- cd backend
- npm install
- node server.js
Server berjalan di = http://localhost:5000
Endpoint = GET /api/transactions

2. Frontend (React)
- cd frontend
- npm install
- npm start
Akses di browser = http://localhost:3000

Cara menhubungka MetaMask :
1. Install extension MetaMask
2. Pilih Network sepolia testnet
3. pastikan wallet memilii ETH testnet (dari faucet)
4. klik tombol Connect Wallet di aplikasi
5. Saldo wallet dan data smart contract akan ditampilkan