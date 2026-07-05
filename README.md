# Stay Agency SaaS

Plateforme professionnelle de reservation de maisons en location journaliere, inspiree de la fluidite Airbnb et adaptee a un modele proprietaires + service client WhatsApp.

## Modules inclus

- **Client** : recherche, filtres, favoris, galerie, disponibilites, demande de reservation, historique, avis.
- **Proprietaire** : tableau de bord, maisons, photos Cloudinary, prix, disponibilites, demandes, acceptation/refus, revenus, commissions.
- **Equipe interne / Admin** : utilisateurs, proprietaires, maisons, demandes validees, numero WhatsApp client, commission configurable, statistiques globales.
- **Architecture IA-ready** : services prevus pour recommandations, recherche intelligente, chat IA, pricing automatique et fraude.

## Stack

- Frontend : Next.js, React, TypeScript, Tailwind CSS.
- Backend : Node.js, Express, Prisma ORM, JWT.
- Database : PostgreSQL.
- Images : Cloudinary adapter.
- Paiement : cash a l'arrivee, avec architecture gardee prete pour paiement en ligne plus tard.

## Demarrage

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev:api
npm run dev
```

API locale : `http://localhost:4000/api`

Web local : `http://localhost:3000`

## Structure

```text
apps/
  api/     Express, Prisma, JWT, validations, tests
  web/     Next.js App Router, Tailwind, composants UI
packages/
  shared/  Types et utilitaires partages
```

## Modele de reservation

1. Le proprietaire publie une maison.
2. L'admin valide la maison avant publication.
3. Le client recherche par lieu, budget, dates et capacite.
4. Le client envoie une demande de reservation.
5. Le proprietaire confirme la disponibilite.
6. L'equipe interne recoit le dossier et le numero WhatsApp du client.
7. L'equipe contacte le client pour finaliser l'arrivee et le paiement cash.

## Commission

La commission par defaut est de 15 %. Elle est due par le proprietaire et calculee automatiquement sur chaque reservation confirmee.

Exemple : `1000 MAD -> commission 150 MAD -> proprietaire 850 MAD`.
