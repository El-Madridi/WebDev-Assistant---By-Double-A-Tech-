// Settings for the login pages.
//
// Google sign-in:
// 1. Open https://console.cloud.google.com/apis/credentials
// 2. Create credentials > OAuth client ID > Web application
// 3. Under "Authorized JavaScript origins" add the address you open the site from,
//    for example http://127.0.0.1:5500 (VS Code Live Server)
// 4. Paste the Client ID below (it ends with .apps.googleusercontent.com)
//
// Google sign-in does not work from a file:// page: open the site through a local server.
const AUTH_CONFIG = {
  googleClientId: "430967805301-aamoqe11d0st76mf23e2l6ireicdic6r.apps.googleusercontent.com",
  appName: "Double A Tech",
};
