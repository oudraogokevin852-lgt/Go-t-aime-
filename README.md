# MY BUSINESS AI
Logiciel de gestion d'entreprise et de développement commercial, prévu pour une installation dédiée et une livraison exclusive à une seule entreprise.

## Pages
- `/offer` : page de présentation publique et formulaire de demande commerciale.
- `/` : espace privé de gestion.

## Fonctionnalités présentes dans cette version
- Création de compte et connexion par e-mail / mot de passe (Supabase Auth).
- Création d'un espace entreprise et rattachement du propriétaire.
- Modules connectés à Supabase : clients/contacts, produits et services, ventes, dépenses, prospects et tâches.
- Indicateurs de volume, listes, recherche, formulaires d'ajout, modification et suppression.
- Blocage explicite des prospects à ne pas contacter.
- Contrôle d'accès des lignes par les politiques RLS du projet.

## Configuration locale
1. Installer Node.js 20 ou supérieur.
2. Copier `.env.example` vers `.env.local`.
3. Renseigner les variables Supabase.
4. Installer les dépendances avec `npm install`.
5. Lancer `npm run dev`.

## Variables
`NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` (ou `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`). La clé publique est destinée au client et ne remplace jamais les politiques RLS. Ne jamais mettre une clé `service_role` ou une clé secrète dans le navigateur, le dépôt Git ou une variable `NEXT_PUBLIC_*`.

## Données et conformité
Les prospects doivent être collectés et contactés uniquement avec une base légale documentée, une information transparente et un mécanisme d'opposition. Les lignes marquées « ne pas contacter » ne doivent pas être utilisées pour la prospection. Les obligations fiscales, factures et règles de confidentialité doivent être adaptées au pays du client. Ce logiciel ne certifie pas la conformité légale universelle.

## À finaliser avant vente et transfert exclusif
- Renseigner les variables d'environnement dans l'hébergeur et publier une préversion.
- Tester inscription, confirmation e-mail, connexion, RLS, formulaires, calculs et parcours complet.
- Compléter les fonctions avancées (lignes de facture, export, rôles d'équipe, automatisations IA).
- Configurer le domaine et les e-mails transactionnels si nécessaire.
- Faire vérifier le contrat de cession/exclusivité, le périmètre du code, les droits, le paiement, la réception et le support.

Le prix demandé de 8 000 € est un prix cible proposé par le vendeur, pas une valorisation indépendante ni une garantie de vente.
