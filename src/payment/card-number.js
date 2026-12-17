// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

// Card numbers arrive the way people type them: "4432 8015 6152 0454", "4432-8015-6152-0454" or "4432801561520454".
// Groups of digits, each optionally followed by one space or dash.
const TYPED_CARD_NUMBER = /^(\d+[ -]?)+$/;

/** Returns the digits of a typed card number, or throws if it has anything but digits, spaces and dashes. */
module.exports.cardDigits = typed => {
  const text = String(typed ?? '').trim();
  if (!TYPED_CARD_NUMBER.test(text)) {
    throw new Error('Credit card number has unexpected characters.');
  }
  return text.replace(/[ -]/g, '');
};
