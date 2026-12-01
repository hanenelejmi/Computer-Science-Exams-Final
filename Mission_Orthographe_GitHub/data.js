/* Contenu adapté du PDF corrigé (pages 1 à 9). */
const DATA = {
  "words": {
    "e": [
      "la cheminée",
      "la rentrée scolaire",
      "le nez",
      "le bonnet",
      "du café",
      "le balai",
      "la reine des neiges",
      "une sorcière",
      "la fête",
      "la tête",
      "une crêpe aux fraises",
      "une araignée",
      "un énorme bouquet",
      "le robinet",
      "mon anniversaire",
      "un éléphant",
      "la télévision",
      "la pastèque",
      "le zèbre",
      "une panthère",
      "une baleine"
    ],
    "s": [
      "une brosse",
      "une veste",
      "un blouson",
      "une fraise",
      "une valise",
      "le soleil",
      "un tapis",
      "des oiseaux",
      "une chemise",
      "mon cousin",
      "la fusée",
      "le dessert",
      "des chaussettes",
      "des cascades",
      "une rose",
      "une cousine",
      "un coussin"
    ],
    "c": [
      "une glace",
      "un citron",
      "une chorale",
      "une dictée",
      "du chocolat",
      "une piscine",
      "mon copain",
      "un bracelet",
      "une citrouille",
      "un cheval",
      "un chronomètre",
      "des ciseaux",
      "les vacances",
      "mon sac",
      "une moustache",
      "une balançoire",
      "la leçon",
      "un garçon",
      "un cygne",
      "un orchestre",
      "un couteau",
      "un crocodile",
      "un glaçon"
    ]
  },
  "phrases": [
    "Aujourd’hui, c’est la rentrée scolaire.",
    "Tôt le matin, les parents et les enfants se rassemblent dans la grande cour de l’école.",
    "Certains sont excités de revoir leurs copains, tandis que d’autres sont inquiets d’intégrer une nouvelle classe.",
    "Dès que la cloche sonne, les écoliers montent en classe."
  ],
  "bank": {
    "e": [
      {
        "id": "e1",
        "kind": "choice",
        "prompt": "Quel son entends-tu dans la partie en majuscules ?",
        "word": "Été",
        "answer": "[e]",
        "explain": "Le é (accent aigu) donne le son [e].",
        "group": "e",
        "options": [
          "[e]",
          "[ɛ]"
        ]
      },
      {
        "id": "e2",
        "kind": "choice",
        "prompt": "Quel son entends-tu dans la partie en majuscules ?",
        "word": "fÊte",
        "answer": "[ɛ]",
        "explain": "Le ê donne ici le son [ɛ].",
        "group": "e",
        "options": [
          "[e]",
          "[ɛ]"
        ]
      },
      {
        "id": "e3",
        "kind": "choice",
        "prompt": "Quel son entends-tu dans la partie en majuscules ?",
        "word": "nEZ",
        "answer": "[e]",
        "explain": "La terminaison ez se prononce [e].",
        "group": "e",
        "options": [
          "[e]",
          "[ɛ]"
        ]
      },
      {
        "id": "e4",
        "kind": "choice",
        "prompt": "Quel son entends-tu dans la partie en majuscules ?",
        "word": "bonnET",
        "answer": "[ɛ]",
        "explain": "La terminaison et se prononce ici [ɛ].",
        "group": "e",
        "options": [
          "[e]",
          "[ɛ]"
        ]
      },
      {
        "id": "e5",
        "kind": "choice",
        "prompt": "Quel son entends-tu dans la partie en majuscules ?",
        "word": "mangER",
        "answer": "[e]",
        "explain": "La terminaison er de manger se prononce [e].",
        "group": "e",
        "options": [
          "[e]",
          "[ɛ]"
        ]
      },
      {
        "id": "e6",
        "kind": "choice",
        "prompt": "Quel son entends-tu dans la partie en majuscules ?",
        "word": "rEIne",
        "answer": "[ɛ]",
        "explain": "Le groupe ei donne le son [ɛ].",
        "group": "e",
        "options": [
          "[e]",
          "[ɛ]"
        ]
      },
      {
        "id": "e7",
        "kind": "choice",
        "prompt": "Quel son entends-tu dans la partie en majuscules ?",
        "word": "piED",
        "answer": "[e]",
        "explain": "La terminaison ed donne le son [e].",
        "group": "e",
        "options": [
          "[e]",
          "[ɛ]"
        ]
      },
      {
        "id": "e8",
        "kind": "choice",
        "prompt": "Quel son entends-tu dans la partie en majuscules ?",
        "word": "vipÈre",
        "answer": "[ɛ]",
        "explain": "Le è (accent grave) donne le son [ɛ].",
        "group": "e",
        "options": [
          "[e]",
          "[ɛ]"
        ]
      },
      {
        "id": "e9",
        "kind": "choice",
        "prompt": "Choisis la syllabe écrite contenant le son [ɛ].",
        "word": "balai",
        "answer": "lai",
        "explain": "balai : la syllabe à choisir est « lai ».",
        "group": "e",
        "options": [
          "ba",
          "lai"
        ],
        "image": "balai.webp"
      },
      {
        "id": "e10",
        "kind": "choice",
        "prompt": "Choisis la syllabe écrite contenant le son [ɛ].",
        "word": "reine",
        "answer": "rei",
        "explain": "reine : la syllabe à choisir est « rei ».",
        "group": "e",
        "options": [
          "rei",
          "ne"
        ],
        "image": "reine.webp"
      },
      {
        "id": "e11",
        "kind": "choice",
        "prompt": "Choisis la syllabe écrite contenant le son [ɛ].",
        "word": "fraise",
        "answer": "frai",
        "explain": "fraise : la syllabe à choisir est « frai ».",
        "group": "e",
        "options": [
          "frai",
          "se"
        ],
        "image": "fraise.webp"
      },
      {
        "id": "e12",
        "kind": "choice",
        "prompt": "Choisis la syllabe écrite contenant le son [e].",
        "word": "écureuil",
        "answer": "é",
        "explain": "écureuil : la syllabe à choisir est « é ».",
        "group": "e",
        "options": [
          "é",
          "cu",
          "reuil"
        ],
        "image": "ecureuil.webp"
      },
      {
        "id": "e13",
        "kind": "choice",
        "prompt": "Choisis la syllabe écrite contenant le son [e].",
        "word": "vélo",
        "answer": "vé",
        "explain": "vélo : la syllabe à choisir est « vé ».",
        "group": "e",
        "options": [
          "vé",
          "lo"
        ],
        "image": "velo.webp"
      },
      {
        "id": "e14",
        "kind": "choice",
        "prompt": "Choisis la syllabe écrite contenant le son [e].",
        "word": "canapé",
        "answer": "pé",
        "explain": "canapé : la syllabe à choisir est « pé ».",
        "group": "e",
        "options": [
          "ca",
          "na",
          "pé"
        ],
        "image": "canape.webp"
      },
      {
        "id": "e15",
        "kind": "choice",
        "prompt": "Dans « éléphant », quelles syllabes contiennent le son [e] ?",
        "word": "éléphant",
        "answer": "é et lé",
        "explain": "On entend [e] dans é et dans lé.",
        "group": "e",
        "options": [
          "é seulement",
          "lé seulement",
          "é et lé",
          "phant"
        ],
        "image": "elephant.webp"
      },
      {
        "id": "e16",
        "kind": "choice",
        "prompt": "Choisis la dernière syllabe du mot représenté.",
        "word": "",
        "answer": "vet",
        "explain": "navet se termine par « vet ».",
        "group": "e",
        "options": [
          "vet",
          "let",
          "guet",
          "quet",
          "net"
        ],
        "image": "navet.webp"
      },
      {
        "id": "e17",
        "kind": "choice",
        "prompt": "Choisis la dernière syllabe du mot représenté.",
        "word": "",
        "answer": "let",
        "explain": "volet se termine par « let ».",
        "group": "e",
        "options": [
          "vet",
          "let",
          "guet",
          "quet",
          "net"
        ],
        "image": "volet.webp"
      },
      {
        "id": "e18",
        "kind": "choice",
        "prompt": "Choisis la dernière syllabe du mot représenté.",
        "word": "",
        "answer": "net",
        "explain": "robinet se termine par « net ».",
        "group": "e",
        "options": [
          "vet",
          "let",
          "guet",
          "quet",
          "net"
        ],
        "image": "robinet.webp"
      },
      {
        "id": "e19",
        "kind": "choice",
        "prompt": "Choisis la dernière syllabe du mot représenté.",
        "word": "",
        "answer": "quet",
        "explain": "bouquet se termine par « quet ».",
        "group": "e",
        "options": [
          "vet",
          "let",
          "guet",
          "quet",
          "net"
        ],
        "image": "bouquet.webp"
      },
      {
        "id": "e20",
        "kind": "choice",
        "prompt": "Choisis la dernière syllabe du mot représenté.",
        "word": "",
        "answer": "guet",
        "explain": "muguet se termine par « guet ».",
        "group": "e",
        "options": [
          "vet",
          "let",
          "guet",
          "quet",
          "net"
        ],
        "image": "muguet.webp"
      },
      {
        "id": "e21",
        "kind": "choice",
        "prompt": "Complète avec la syllabe manquante.",
        "word": "…son",
        "answer": "mai",
        "explain": "Le mot complet est « maison ».",
        "group": "e",
        "options": [
          "dai",
          "bai",
          "mai",
          "lai"
        ],
        "image": "maison.webp"
      },
      {
        "id": "e22",
        "kind": "choice",
        "prompt": "Complète avec la syllabe manquante.",
        "word": "droma…re",
        "answer": "dai",
        "explain": "Le mot complet est « dromadaire ».",
        "group": "e",
        "options": [
          "dai",
          "bai",
          "mai",
          "lai"
        ],
        "image": "dromadaire.webp"
      },
      {
        "id": "e23",
        "kind": "choice",
        "prompt": "Complète avec la syllabe manquante.",
        "word": "…ne",
        "answer": "lai",
        "explain": "Le mot complet est « laine ».",
        "group": "e",
        "options": [
          "dai",
          "bai",
          "mai",
          "lai"
        ],
        "image": "laine.webp"
      },
      {
        "id": "e24",
        "kind": "choice",
        "prompt": "Complète avec la syllabe manquante.",
        "word": "…gnoire",
        "answer": "bai",
        "explain": "Le mot complet est « baignoire ».",
        "group": "e",
        "options": [
          "dai",
          "bai",
          "mai",
          "lai"
        ],
        "image": "baignoire.webp"
      },
      {
        "id": "e25",
        "kind": "choice",
        "prompt": "Complète avec la syllabe manquante.",
        "word": "13 : …ze",
        "answer": "trei",
        "explain": "Le mot complet est « treize ».",
        "group": "e",
        "options": [
          "sei",
          "nei",
          "pei",
          "trei"
        ]
      },
      {
        "id": "e26",
        "kind": "choice",
        "prompt": "Complète avec la syllabe manquante.",
        "word": "…ge",
        "answer": "nei",
        "explain": "Le mot complet est « neige ».",
        "group": "e",
        "options": [
          "sei",
          "nei",
          "pei",
          "trei"
        ],
        "image": "neige.webp"
      },
      {
        "id": "e27",
        "kind": "choice",
        "prompt": "Complète avec la syllabe manquante.",
        "word": "16 : …ze",
        "answer": "sei",
        "explain": "Le mot complet est « seize ».",
        "group": "e",
        "options": [
          "sei",
          "nei",
          "pei",
          "trei"
        ]
      },
      {
        "id": "e28",
        "kind": "choice",
        "prompt": "Complète avec la syllabe manquante.",
        "word": "…gne",
        "answer": "pei",
        "explain": "Le mot complet est « peigne ».",
        "group": "e",
        "options": [
          "sei",
          "nei",
          "pei",
          "trei"
        ],
        "image": "peigne.webp"
      },
      {
        "id": "e29",
        "kind": "text",
        "prompt": "Écris la syllabe contenant [e] au début du mot.",
        "word": "dé",
        "answer": "dé",
        "explain": "La syllabe entendue au début de « dé » est dé.",
        "group": "e",
        "image": "de.webp"
      },
      {
        "id": "e30",
        "kind": "text",
        "prompt": "Écris la syllabe contenant [e] au début du mot.",
        "word": "fée",
        "answer": "fé",
        "explain": "La syllabe entendue au début de « fée » est fé.",
        "group": "e",
        "image": "fee.webp"
      },
      {
        "id": "e31",
        "kind": "text",
        "prompt": "Écris la syllabe contenant [e] au début du mot.",
        "word": "lézard",
        "answer": "lé",
        "explain": "La syllabe entendue au début de « lézard » est lé.",
        "group": "e",
        "image": "lezard.webp"
      },
      {
        "id": "e32",
        "kind": "text",
        "prompt": "Écris la syllabe contenant [e] au début du mot.",
        "word": "télévision",
        "answer": "té",
        "explain": "La syllabe entendue au début de « télévision » est té.",
        "group": "e",
        "image": "television.webp"
      },
      {
        "id": "e33",
        "kind": "text",
        "prompt": "Écris la ou les syllabes manquantes.",
        "word": "chemi…e",
        "answer": "né",
        "explain": "Le mot complet est « cheminée ».",
        "group": "e",
        "image": "cheminee.webp"
      },
      {
        "id": "e34",
        "kind": "text",
        "prompt": "Écris la ou les syllabes manquantes.",
        "word": "… …",
        "answer": "bé bé",
        "explain": "Le mot complet est « bébé ».",
        "group": "e",
        "image": "bebe.webp"
      },
      {
        "id": "e35",
        "kind": "text",
        "prompt": "Écris la ou les syllabes manquantes.",
        "word": "ca…ra",
        "answer": "mé",
        "explain": "Le mot complet est « caméra ».",
        "group": "e",
        "image": "camera.webp"
      },
      {
        "id": "e36",
        "kind": "text",
        "prompt": "Écris la ou les syllabes manquantes.",
        "word": "pou…e",
        "answer": "pé",
        "explain": "Le mot complet est « poupée ».",
        "group": "e",
        "image": "poupee.webp"
      },
      {
        "id": "e37",
        "kind": "text",
        "prompt": "Remets les syllabes dans l’ordre pour former un mot.",
        "word": "da · lo · pé",
        "answer": "pédalo",
        "explain": "Le mot complet est « pédalo ».",
        "group": "e"
      },
      {
        "id": "e38",
        "kind": "text",
        "prompt": "Remets les syllabes dans l’ordre pour former un mot.",
        "word": "co · le · é",
        "answer": "école",
        "explain": "Le mot complet est « école ».",
        "group": "e"
      },
      {
        "id": "e39",
        "kind": "text",
        "prompt": "Remets les syllabes dans l’ordre pour former un mot.",
        "word": "ra · té · ka",
        "answer": "karaté",
        "explain": "Le mot complet est « karaté ».",
        "group": "e"
      }
    ],
    "s": [
      {
        "id": "s1",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "Sable",
        "answer": "[s]",
        "explain": "Au début du mot, s se prononce [s].",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s2",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "eStivant",
        "answer": "[s]",
        "explain": "Le s est entre une voyelle et une consonne.",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s3",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "poiSSon",
        "answer": "[s]",
        "explain": "Deux s entre voyelles donnent [s].",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s4",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "briSe",
        "answer": "[z]",
        "explain": "Un seul s entre deux voyelles donne généralement [z].",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s5",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "le tempS",
        "answer": "muet",
        "explain": "Le s final de temps ne se prononce pas.",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s6",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "un oS",
        "answer": "[s]",
        "explain": "Dans un os, le s se prononce [s].",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s7",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "un tapiS",
        "answer": "muet",
        "explain": "Le s final de tapis ne se prononce pas.",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s8",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "une fraiSe",
        "answer": "[z]",
        "explain": "Le s entre voyelles se prononce [z].",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s9",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "une broSSe",
        "answer": "[s]",
        "explain": "Le groupe ss donne [s].",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s10",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "un couSin",
        "answer": "[z]",
        "explain": "Un s entre voyelles donne ici [z].",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s11",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "un couSSin",
        "answer": "[s]",
        "explain": "Le groupe ss donne [s].",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s12",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe en majuscules ?",
        "word": "une couSine",
        "answer": "[z]",
        "explain": "Un seul s entre voyelles donne ici [z].",
        "group": "s",
        "options": [
          "[s]",
          "[z]",
          "muet"
        ]
      },
      {
        "id": "s13",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "une bro…e",
        "answer": "ss",
        "explain": "On écrit « une brosse ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      },
      {
        "id": "s14",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "une ve…te",
        "answer": "s",
        "explain": "On écrit « une veste ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      },
      {
        "id": "s15",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "un blou…on",
        "answer": "s",
        "explain": "On écrit « un blouson ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      },
      {
        "id": "s16",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "le de…ert",
        "answer": "ss",
        "explain": "On écrit « le dessert ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      },
      {
        "id": "s17",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "des chau…ettes",
        "answer": "ss",
        "explain": "On écrit « des chaussettes ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      },
      {
        "id": "s18",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "une ro…e",
        "answer": "s",
        "explain": "On écrit « une rose ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      },
      {
        "id": "s19",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "un cou…in (un oreiller décoratif)",
        "answer": "ss",
        "explain": "On écrit « un coussin ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      },
      {
        "id": "s20",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "mon cou…in (un membre de la famille)",
        "answer": "s",
        "explain": "On écrit « mon cousin ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      },
      {
        "id": "s21",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "la fu…ée",
        "answer": "s",
        "explain": "On écrit « la fusée ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      },
      {
        "id": "s22",
        "kind": "choice",
        "prompt": "Complète le mot avec s ou ss.",
        "word": "une chemi…e",
        "answer": "s",
        "explain": "On écrit « une chemise ».",
        "group": "s",
        "options": [
          "s",
          "ss"
        ]
      }
    ],
    "c": [
      {
        "id": "c1",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "une Corde",
        "answer": "[k]",
        "explain": "c devant o donne [k].",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c2",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "faCile",
        "answer": "[s]",
        "explain": "c devant i donne [s].",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c3",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "un Cygne",
        "answer": "[s]",
        "explain": "c devant y donne [s].",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c4",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "un garÇon",
        "answer": "[s]",
        "explain": "La cédille donne [s] devant o.",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c5",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "un saC",
        "answer": "[k]",
        "explain": "Le c final de sac donne [k].",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c6",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "un CHronomètre",
        "answer": "[k]",
        "explain": "Ici ch se prononce [k].",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c7",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "un CHeval",
        "answer": "[ʃ]",
        "explain": "Ici ch se prononce [ʃ], comme dans cheval.",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c8",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "une CHorale",
        "answer": "[k]",
        "explain": "Ici ch se prononce [k].",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c9",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "du CHocolat",
        "answer": "[ʃ]",
        "explain": "Ici ch se prononce [ʃ].",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c10",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "les vaCances (premier c)",
        "answer": "[k]",
        "explain": "Le premier c de vacances précède a.",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c11",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "les vacanCes (second c)",
        "answer": "[s]",
        "explain": "Le second c de vacances précède e.",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c12",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "une faÇade",
        "answer": "[s]",
        "explain": "La cédille donne [s] devant a.",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c13",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "un orCHestre",
        "answer": "[k]",
        "explain": "Ici ch se prononce [k].",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c14",
        "kind": "choice",
        "prompt": "Quel son fait la lettre ou le groupe indiqué en majuscules ?",
        "word": "une Croisière",
        "answer": "[k]",
        "explain": "c devant r donne [k].",
        "group": "c",
        "options": [
          "[k]",
          "[s]",
          "[ʃ]"
        ]
      },
      {
        "id": "c15",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "un gar…on",
        "answer": "ç",
        "explain": "On écrit « un garçon ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c16",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "un …itron",
        "answer": "c",
        "explain": "On écrit « un citron ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c17",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "une balan…oire",
        "answer": "ç",
        "explain": "On écrit « une balançoire ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c18",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "une …ienne",
        "answer": "ch",
        "explain": "On écrit « une chienne ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c19",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "une gla…e",
        "answer": "c",
        "explain": "On écrit « une glace ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c20",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "un gla…on",
        "answer": "ç",
        "explain": "On écrit « un glaçon ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c21",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "une …orale",
        "answer": "ch",
        "explain": "On écrit « une chorale ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c22",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "un re…u",
        "answer": "ç",
        "explain": "On écrit « un reçu ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c23",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "un …rocodile",
        "answer": "c",
        "explain": "On écrit « un crocodile ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c24",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "une mousta…e",
        "answer": "ch",
        "explain": "On écrit « une moustache ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c25",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "la le…on",
        "answer": "ç",
        "explain": "On écrit « la leçon ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      },
      {
        "id": "c26",
        "kind": "choice",
        "prompt": "Complète le mot avec c, ç ou ch.",
        "word": "un …outeau",
        "answer": "c",
        "explain": "On écrit « un couteau ».",
        "group": "c",
        "options": [
          "c",
          "ç",
          "ch"
        ]
      }
    ]
  }
};
