import * as v from 'valibot';
import { validateAddress, validateMemo } from 'multichain-memo-address-validator';

export function cryptoAddress(network, message) {
  return v.pipe(
    v.string(),
    v.trim(),
    v.check(
      (input) => validateAddress(network, input).valid,
      message || `Invalid ${String(network).toUpperCase()} wallet address`
    )
  );
}

export function cryptoMemo(network, message) {
  return v.pipe(
    v.string(),
    v.trim(),
    v.check(
      (input) => validateMemo(network, input).valid,
      message || `Invalid ${String(network).toUpperCase()} memo or destination tag`
    )
  );
}
