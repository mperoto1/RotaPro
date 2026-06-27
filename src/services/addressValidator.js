export function validateAddresses(addresses) {
  const valid = [];
  const invalid = [];

  addresses.forEach((address) => {
    if (address.trim().length >= 10) {
      valid.push(address);
    } else {
      invalid.push(address);
    }
  });

  return {
    valid,
    invalid,
  };
}