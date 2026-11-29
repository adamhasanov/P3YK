import type { DiagnosisData } from './types';

export const DIAGNOSIS_POOL: DiagnosisData[] = [
  {
    animalType: 'Cattle — Holstein',
    condition: 'Mild Skin Irritation',
    confidence: 76,
    severity: 'Low',
    explanation:
      'The photo shows slight redness and hair loss on the flank, consistent with minor irritation rather than infection. No swelling or discharge was detected.',
    recommendation:
      'Keep the area clean and dry, and monitor for 48 hours. Reach out to a vet if it spreads or worsens.',
  },
  {
    animalType: 'Sheep — Merino',
    condition: 'Suspected Foot Rot (Early Stage)',
    confidence: 81,
    severity: 'Medium',
    explanation:
      'Visible swelling between the hooves and mild lameness were detected — both early indicators of foot rot. Early-stage cases usually respond well to prompt treatment.',
    recommendation:
      'Isolate the animal from the flock, clean and trim the hoof, and apply a topical antibacterial treatment. Recheck in 3 days.',
  },
  {
    animalType: 'Cattle — Angus',
    condition: 'Foot-and-Mouth Disease — Suspected',
    confidence: 92,
    severity: 'High',
    explanation:
      'Blister-like lesions around the mouth and excessive drooling were detected, both hallmark signs of Foot-and-Mouth Disease. This is highly contagious and needs immediate attention.',
    recommendation:
      'Isolate the animal immediately, restrict herd movement, and avoid contact with other livestock until a vet confirms the diagnosis.',
  },
];

export const AI_TEXT_REPLIES = [
  "Thanks for the details. If you can, send a clear photo of the affected area so I can give a more accurate read.",
  "Got it, noted. A photo would help me narrow this down further.",
  "Understood. Keep an eye on appetite and behavior, and send a photo whenever you're ready to check for anything visible.",
];

export const VET_ACK_REPLIES = [
  "Thanks for the update, I'm reviewing the case now.",
  "Understood — please keep the animal isolated for the time being.",
  "Noted, I'll factor that into the treatment plan.",
  "Let me know if you notice any change in symptoms.",
];
