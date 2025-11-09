function curriedDomain(protocol) {
  return function(domainName) {
    return function(tld) {
      return `${protocol}://${domainName}.${tld}`;
    }
  }
}

const protocolSetter = curriedDomain('http');
const domainNameSetter = protocolSetter('veryreliableandsafesite');
const tldSetter = domainNameSetter('com');

const fullDomain = tldSetter;
console.log('Full Domain:', fullDomain);