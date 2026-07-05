export const openApiSpec = {
  openapi: "3.0.3",
  info: { title: "Stay Agency API", version: "0.1.0" },
  paths: {
    "/api/auth/register": { post: { summary: "Creer un compte client ou proprietaire" } },
    "/api/auth/login": { post: { summary: "Connexion JWT" } },
    "/api/listings": { get: { summary: "Recherche rapide de maisons" }, post: { summary: "Creation maison proprietaire" } },
    "/api/listings/{id}": { get: { summary: "Detail logement" }, put: { summary: "Modification logement" }, delete: { summary: "Suppression logement" } },
    "/api/bookings": { post: { summary: "Demande de reservation cash avec commission proprietaire 15%" } },
    "/api/bookings/me": { get: { summary: "Historique des reservations" } },
    "/api/agencies/dashboard": { get: { summary: "Tableau de bord proprietaire" } },
    "/api/admin/stats": { get: { summary: "Tableau de bord global admin" } }
  }
};
