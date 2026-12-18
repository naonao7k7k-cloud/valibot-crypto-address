# valibot-crypto-address

Multi-chain cryptocurrency wallet address and memo/destination tag validation schemas for [Valibot](https://valibot.dev/).

Built on [`multichain-memo-address-validator`](https://www.npmjs.com/package/multichain-memo-address-validator) by [VeerSwap](https://veerswap.com/).

## Installation

```bash
npm install valibot-crypto-address valibot
```

## Usage

```ts
import * as v from 'valibot';
import { cryptoAddress, cryptoMemo } from 'valibot-crypto-address';

const PayoutSchema = v.object({
  address: cryptoAddress('btc'),
  memo: cryptoMemo('xrp'),
});
```

## API

- `cryptoAddress(network, message?)` — Returns a trimmed Valibot string schema validating wallet address formats for the specified network.
- `cryptoMemo(network, message?)` — Returns a trimmed Valibot string schema validating memo / destination tag formats for the specified network.

## Resources

- Wrong-Network & Memo Validation Guide: [https://veerswap.com/guides/wrong-network](https://veerswap.com/guides/wrong-network)
- VeerSwap Supported Networks (70+ blockchains, 300+ assets): [https://veerswap.com/networks](https://veerswap.com/networks)
- npm Package: [https://www.npmjs.com/package/valibot-crypto-address](https://www.npmjs.com/package/valibot-crypto-address)

## License

MIT
