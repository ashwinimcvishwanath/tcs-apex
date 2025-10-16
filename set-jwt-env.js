// Script to set JWT environment variables using Convex CLI programmatically
import { exec } from 'child_process';
import { promisify } from 'util';

const execPromise = promisify(exec);

async function setEnvironmentVariables() {
  try {
    // Set JWT_PRIVATE_KEY
    const privateKey = `-----BEGIN PRIVATE KEY-----
MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDC69fBP3r5Agac
3G7La+ElaTsUjns2sIntvfUgUSrgLapxqdk2vH4lcxvFAQBTH2iA6fHYZ+Um5AUQ
pQkFcKpuSoDLX2M19k1g85TxvqFrAlAktRKLt3muROCiePuUUjSY1YBqm7YHxN4a
H8rrexA9dFycXz4UFUFHp74zbg32CZD5rpIg23udzCfe5dN5YvC36/BH2QAhX1gu
pQnlybfNpu7E8WGidalp6KDgEgOhftmtMpS7TwCuFk4ytjUibRy9WRhrfW0IFJN4
KuLFzMyqqUWUPKZIVoQ1TIBkYpKimWH+qhRRkx9HDQ1jefxewQ0gTjWrgZbMG9N1
Ezvbi72JAgMBAAECggEAJEfuuF8e/hNU9MSI8N8rIKIGJ6zfnU3d1n0pj7Lb9q85
Tv/M2QXbuw/CZvhpPY+WjYw+AkhQXF1L3g3B8JvIdU/zyib+mfA29elQ23BerkLX
dQWpJo1nnjrezw8S0Mg+VwZCaVWDW83Wg2lQhWU6IB41ELwfm3BbXsGHwx3khlts
yGX92YGR8rGLY5Dw1zJEcrkWzI9i64Fc1ILapblLePxCsMv4lnOeN4pkgmlYt3G0
PIBV5kNdOYiiPjsLFXGBp4HALiJIH2YOLrwJtJP3g9lKRR140VTcPMqVrwkLrGKI
zTrNBMYQl6ul5Ara75BG9KmFGrPRxg57cDhQ+qTa6QKBgQD6VWbe/yxKUK1daBOb
eAjHbzBzWwzgLDbgNL0vR5vraNEMiXj5QPahdJfuEVdWjR3PS7ET1phZ5FV3rXM7
9VndPqtD9X64CKoA9zQiL1RPHIK3NUYSmKodI1b237jZQQ7v4FuMu2X9fo2ROVyi
BlXQuD2iewy0AkGoVSaeguTpbQKBgQDHVVhjmA8Bh/nn6nrIIrJtFzb1soZ7iywC
HtO24yQGdO//UWXDkURW9RpimjmLnxwjnMpT4D+WLf8r7+r7bq/FfcoCrMe6c0ms
uvxuKX8L807g7A8Jp1lDryuefcuyR1XO+gpcfWvcy/H2oBq1iDXg0EWsxvtK3JEI
HZGHyKiPDQKBgQCe5ZyRiYkUdtdERe7ELVHtPV+UqUOn+4itkexP2XVX3MVs3snh
9OFXpIlXfLxiXNqCHTp+LCWyUWQKvhc6BMeQztmpHmfb6uv2BvOZi09JlABIyFD9
Ntgr/KWTuHg9trUDf/a8gqr/V9gGSVHKKplIDdpZix+KFzCT59DGprEklQKBgEpf
8MPwZ6D1oGxFFBz6vUJxCAOy4fTU383GvM4fgECcfzPvph3LZQlhGMAztUcAThqH
lQKoyHD7pps5QJ8iFJmGrspCt589Bv9ZIXjlKM9HsGXCDnZWp7rWcFsJquhRL5Yz
u4v5DDbtLdIMuQqE0T2Z2HV4JSkwlTjG95cHasU9AoGBAPRnSPFYrqdnj62MElZ6
tEcTXvK6kKzznDbr9U+GY14x1ovdlmEMfgd/D8X2TuR6oZj9K8O1AVb+cKnz0g6+
ludK2UoGhjGPt1uBXUjs0YIxNUZC3Zid/GOD+F/GZVhSnINzD2B14JrMJyeziSPQ
cClaJ1cI8cBYCgEzrq+m0SOh
-----END PRIVATE KEY-----`;

    console.log('Setting JWT_PRIVATE_KEY...');
    await execPromise(`npx convex env set JWT_PRIVATE_KEY "${privateKey}"`);
    console.log('JWT_PRIVATE_KEY set successfully!');

    // Set JWKS
    const jwks = `{"keys":[{"use":"sig","kty":"RSA","n":"wuvXwT96-QIGnNxuy2vhJWk7FI57NrCJ7b31IFEq4C2qcanZNrx-JXMbxQEAUx9ogOnx2GflJuQFEKUJBXCqbkqAy19jNfZNYPOU8b6hawJQJLUSi7d5rkTgonj7lFI0mNWAapu2B8TeGh_K63sQPXRcnF8-FBVBR6e-M24N9gmQ-a6SINt7ncwn3uXTeWLwt-vwR9kAIV9YLqUJ5cm3zabuxPFhonWpaeig4BIDoX7ZrTKUu08ArhZOMrY1Im0cvVkYa31tCBSTeCrixczMqqlFlDymSFaENUyAZGKSoplh_qoUUZMfRw0NY3n8XsENIE41q4GWzBvTdRM724u9iQ","e":"AQAB"}]}`;
    
    console.log('Setting JWKS...');
    await execPromise(`npx convex env set JWKS '${jwks}'`);
    console.log('JWKS set successfully!');

    console.log('All environment variables set successfully!');
  } catch (error) {
    console.error('Error setting environment variables:', error);
  }
}

setEnvironmentVariables();