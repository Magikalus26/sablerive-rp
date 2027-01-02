# Sablerive RP

Jeu de rôle bac à sable en 3D à la première personne, dans un village désertique. Il se joue dans le navigateur, sur iPhone, Android ou ordinateur.

## Jouer

https://magikalus26.github.io/sablerive-rp/

## Fichiers

| Fichier | Contenu |
| --- | --- |
| `index.html` | Page, interface tactile et chargement des modules |
| `world.js` | `worldConfig`, plan, routes, N10, quartiers, parc, feux, minicarte, matériaux et objets communs |
| `landscape.js` | Ciel, montagnes, arbres, herbes, rochers, gravier, ombres lointaines, versions légères au loin, affichage selon le champ de vision |
| `pbrMaterials.js` | Textures PBR procédurales en cache (512 max) : couleur, relief, rugosité ; shader du sol sans répétition |
| `player.js` | Personnage, animations, tenue, tatouages, contrôles FPS |
| `vehicles.js` | Pickup, voiture sans permis, camion, fourgons, SUV, chariots motorisés, engins d’entrepôt, chargement, vue FPS et TPS |
| `carCatalog.js` | Les 14 voitures civiles ajoutées : cotes, prix, conso, performances, feux et calandres |
| `civilCars.js` | Construction des voitures civiles : carrosseries courbes, portières, coffres, habitacles, versions allégées |
| `carCustomization.js` | Personnalisation des voitures civiles : 60 jantes, 60 pneus, 60 peintures, 60 skins, 60 intérieurs, 60 volants |
| `showroom.js` | Concessionnaire : voitures exposées, parking d’exposition, fiches, essais |
| `buildings.js` | Station, mairie, supérette, maisons, agence, concessionnaires, garage, dépôt, bar, salon de tatouage |
| `hypermarket.js` | Hypermarché, rayons, caisses, chariots, distributeurs, arrière-boutique |
| `warehouse.js` | Grand entrepôt, quais, machines, métier logistique |
| `clothing.js` | Boutique de vêtements, bijoux, pliage, sacs, caisses |
| `furnitureStore.js` | Magasin Meubles & Maison, 80 meubles en kit, cartons plats, montage, pose et démontage |
| `houseBuilder.js` | Construction sur les 15 terrains : pièces fusionnées, toits, portes, fenêtres, garage, atelier, piscine, clôtures, allées, éditeur tactile, catalogue des matériaux et permis |
| `constructionShop.js` | Magasin Matériaux & Construction, bornes d’achat, guichet d’urbanisme de la mairie |
| `extensionRoads.js` | Extension est : prolongement de la N10, Rivière de la Sablerive, ponts, ronds-points, routes et parcelles nivelées |
| `roadMarkings.js` | Marquages routiers à l'américaine : classement des routes en huit zones, lignes, passages piétons, stops, flèches, parkings, quais et bordures peintes, fusionnés en 13 secteurs avec un seul matériau ; `auditMarkings` affiche son contrôle avec `?debug=1` |
| `mapData.js` | Données de la carte sans 3D : relève la silhouette réelle de chaque bâtiment vu de dessus avant le démontage des intérieurs, cours, pelouses, bassins, routes, ponts et parkings ; plans d’étage (hôpital, immeubles, magasins), `worldToMap`, `mapToWorld`, contrôle |
| `minimapSystem.js` | Fond de carte unique (1024 px au plus), minimap orientée, plans d’étage, grande carte tactile, filtres et repère GPS ; sert aussi au téléphone et aux écrans des véhicules ; `auditMinimap()` dans la console |
| `tools/auditMinimap.mjs` | Contrôle de la carte hors navigateur : `node tools/auditMinimap.mjs`, sur le relevé `tools/carte-releve.json` |
| `streetProps.js` | Mobilier urbain, signalisation américaine et publicités : 48 familles instanciées, deux planches d'images partagées, placement automatique avec dégagements, affichage selon la distance, feux et piétons synchronisés ; `auditStreetProps` affiche son contrôle avec `?debug=1` |
| `garbageDepot.js` | Entrepôt des camions poubelle, 8 camions CP1 à CP8, métier d’éboueur, zone de vidage |
| `cityLandfill.js` | Décharge municipale : pont-bascule, guérite, quais et 8 bennes, fosse, tas, mini-chargeur, tri et tonnages |
| `recyclingPlant.js` | Usine de recyclage : quais, tapis de tri, presse à balles, bureau de supervision, vente et livraison des balles |
| `incinerationPlant.js` | Usine d’incinération : fosse, grue à grappin, four, turbine, cheminées, salle de contrôle, vente d’énergie |
| `powerPlant.js` | Centrale électrique : turbines, tours de refroidissement, poste haute tension, lignes, solaire, salle de commande, pannes et vente |
| `waterTreatmentPlant.js` | Station d’épuration : bassins, filtration, pompes, laboratoire, salle de contrôle, boues et rejet à la rivière |
| `hospital.js` | Hôpital : flotte, interventions, ascenseurs, brancards, étages montés à la demande |
| `hospitalPlan.js` | Plan de l’hôpital sans 3D : `HOSPITAL_LEVELS` (S1, RDC, É1 à É7, toit), ailes A à F, pièces, rampe, hauteurs de sol |
| `hospitalShell.js` | Enveloppe de l’hôpital : façades percées, toiture, héliport, trémie, porte sectionnelle, escaliers, cabines, atlas signalétique |
| `hospitalLevels.js` | Construction d’un niveau par petites tranches : cloisons, portes, sols, plafonds, garage S1 |
| `hospitalRooms.js` | 64 modèles de meubles et aménagement des pièces |
| `hospitalAudit.js` | `auditHospital(game)` : contrôle du plan, des murs, du garage, des meubles et des matériaux |
| `medicalFleet.js` | Ambulances (3 tailles), voitures SAMU, fourgon pharmacie, voiturettes de campus, hélicoptère pilotable |
| `fireStation.js` | Caserne de pompiers : remise P1 à P8, tour de manœuvre, centre d’alerte, vie sur 2 niveaux, mât, interventions incendie |
| `fireFleet.js` | Camions de pompiers (4 tailles, échelle pivotante, canon à eau) et voitures de pompiers (3 tailles) |
| `vetClinic.js` | Clinique vétérinaire : accueil, animalerie, 2 consultations, chirurgie, chenil, toilettage, enclos, 4 véhicules V1 à V4, soins et urgences animales |
| `semiconductorFactory.js` | Méga-usine de semi-conducteurs « Fab 01 » : 4 halls, distributeur de matières à bouton, chaîne de 4 machines sur tapis, empileur de palettes, vente au PC et livraison au Grand Entrepôt |
| `pawnShop.js` | Pawn Shop : 28 objets d’occasion en vitrine, expertise, négociation, vente, prêt sur gage, réserve et coffre-fort |
| `secondHandStore.js` | Seconde Main : vêtements, livres, déco et meubles à petit prix, dépôt, dons, réputation, atelier de tri et reprise à l’usine de recyclage |
| `residentialDistrict.js` | Quartier résidentiel : 10 maisons, 4 petits immeubles, 3 grands immeubles à ascenseur, logements à acheter ou à louer, affichage par étage |
| `qualityManager.js` | Qualité Standard ou Éco, mode sûr `?safe=1`, compteur `?debug=1`, limite d'images par seconde, pause quand l'onglet est caché, brume et textures combinées |
| `interiorStreamer.js` | Charge et décharge réellement les intérieurs (2 au plus), les façades détaillées, les véhicules et le sol lointains ; range leurs données compressées ; gère les planches de panneaux et les écrans |
| `staticBatching.js` | Regroupe les décors fixes et les véhicules garés en quelques dessins, masque les petits détails lointains et les objets hors champ |
| `vehicleMeshFactory.js` | Pièces communes des véhicules : tôles épaisses fermées, passages de roues, pneus et jantes, phares, calandres, rampes de gyrophares, dômes, modèles éloignés sans trou |
| `jobNetwork.js` | Réseau Inter-Métiers : contrats entre bâtiments, cargaisons, GPS retrait puis destination, choix du site de vidage, urgences conjointes, ressources partagées |
| `runtimeGuard.js` | Message court en cas d'erreur, de mémoire graphique perdue ou de partie coupée |
| `physicalInventory.js` | Inventaire physique : main, poches, oreilles, sac à dos, portefeuille et clés, objets posés, jetés ou rangés au coffre |
| `techCatalog.js` | 5 marques et 14 téléphones, 80 couleurs et 80 habillages de coque, protections d'écran, modèles 3D pliables |
| `smartphoneSystem.js` | Téléphone tenu en main : états, boutons, écran tactile, applications, batterie, recharge, lampe |
| `audioGear.js` | 4 marques audio et 13 modèles, étuis, mise en oreille, musique procédurale et sortie du son |
| `techStore.js` | Sablerive Tech : tables, mur audio, bar à personnalisation, caisse, atelier de pose, réserve |
| `saveSystem.js` | Sauvegarde automatique et manuelle, export, import, migration (`migrateSave`) |
| `main.js` | Boucle de jeu, chargement et libération de la mémoire selon la distance |
| `lib/` | Three.js r180 (licence MIT) |

Aucune compilation : modifiez un fichier, envoyez-le, la page se met à jour.

## Réglages mobiles

Dans `world.js`, `worldConfig.quality` : définition maximale (`dpr`), ombres, distance d’affichage des intérieurs.

## Mémoire et diagnostic

- `?debug=1` affiche chaque seconde : images par seconde, géométries, textures, dessins, triangles, intérieurs montés, lumières et taille de la sauvegarde.
- `?safe=1` lance le jeu en mode sûr : rendu x1, sans ombres ni lissage, planches réduites, un seul intérieur monté.
- Un intérieur se monte à moins de 20 m et se démonte au-delà de 40 m, après 2,5 s. Deux intérieurs au plus restent en mémoire.
- Les géométries rangées sont compressées dans des `Blob` par un travailleur à part ; elles reviennent sans reconstruire le bâtiment.
