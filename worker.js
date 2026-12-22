// Worker Cloudflare : sert les fichiers statiques de l'application
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  }
};
