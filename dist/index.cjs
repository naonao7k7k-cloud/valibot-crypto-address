'use strict';
const v = require('valibot');
const { validateAddress, validateMemo } = require('multichain-memo-address-validator');

function cryptoAddress(network, message) {
  return v.pipe(
    v.string(),
    v.trim(),
    v.check(
      (input) => validateAddress(network, input).valid,
      message || `Invalid ${String(network).toUpperCase()} wallet address`
    )
  );
}

function cryptoMemo(network, message) {
  return v.pipe(
    v.string(),
    v.trim(),
    v.check(
      (input) => validateMemo(network, input).valid,
      message || `Invalid ${String(network).toUpperCase()} memo or destination tag`
    )
  );
}

module.exports = { cryptoAddress, cryptoMemo };
