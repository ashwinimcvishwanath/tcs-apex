import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';

const execPromise = promisify(exec);

async function setEnvironmentVariables() {
  try {
    // Read the JWT private key from file
    const privateKey = fs.readFileSync('jwt-private-key.txt', 'utf8');
    console.log('Setting JWT_PRIVATE_KEY...');
    
    // We need to escape the newlines in the private key
    const escapedPrivateKey = privateKey.replace(/\n/g, '\\n');
    await execPromise(`npx convex env set JWT_PRIVATE_KEY "${escapedPrivateKey}"`);
    console.log('JWT_PRIVATE_KEY set successfully!');

    // Read the JWKS from file
    const jwks = fs.readFileSync('jwks.json', 'utf8');
    console.log('Setting JWKS...');
    await execPromise(`npx convex env set JWKS '${jwks}'`);
    console.log('JWKS set successfully!');

    console.log('All environment variables set successfully!');
  } catch (error) {
    console.error('Error setting environment variables:', error.message);
  }
}

setEnvironmentVariables();