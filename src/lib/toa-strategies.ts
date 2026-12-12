export type BossName = "Zebak" | "Kephri" | "Ba-Ba" | "Akkha" | "Wardens";

export interface StrategyPhase {
  title: string;
  steps: string[];
}

export interface BossStrategy {
  boss: BossName;
  phases: StrategyPhase[];
}

export const toaStrategies: BossStrategy[] = [
  {
    boss: "Zebak",
    phases: [
      {
        title: "Room Start",
        steps: [
          "2 Shadow (or best equivalent) hits and summon thrall",
          "2 Eye of Ayak hits (if no eye hits, do your best DPS spec weapon)",
          "Take 2 venges off prayer",
          "Sip Surge Pot",
        ],
      },
      {
        title: "Room End",
        steps: [
          "Take another venge ONLY IF your HP is high enough",
          "Spec with your best DPS spec weapon when the callout is made",
        ],
      },
    ],
  },
  {
    boss: "Kephri",
    phases: [
      {
        title: "Room Start",
        steps: [
          "1 Fang hit",
          "Double Voidwaker (or best equivalent) specs",
          "Take 2 venges from the ground mage attack while standing on the same DD marked tile",
        ],
      },
      {
        title: "Room Middle",
        steps: [
          "Heal up to full HP",
          "Cast Vengeance",
          "Super Combat Potion sip",
          "Do 3-hits on the Melee Scarab",
          "Kill the Arcane Scarab",
        ],
      },
      {
        title: "Room End",
        steps: [
          "Tank another 1-2 Venge hits from the ground mage attack",
          "DPS spec with Voidwaker",
        ],
      },
    ],
  },
  {
    boss: "Ba-Ba",
    phases: [
      {
        title: "Puzzle Room",
        steps: [
          "Pick up the Green Potion BEFORE entering the room",
          "Go to your assigned corner with your assigned partner",
          "ONLY kill the mobs coming out of your two assigned doorways",
        ],
      },
      {
        title: "Room Start",
        steps: [
          "Sip Adrenaline potion",
          "Do 3 Eye of Ayak specs on Ba-Ba (if no eye, then DPS)",
          "Always move towards the bottom of the room",
          "Hit rolling boulder with blowpipe",
          "Start next phase with DPS specs when communicated",
          "Repeat last 2 steps",
        ],
      },
      {
        title: "Room End",
        steps: ["Keep Ba-Ba at the top of the room", "Use any remaining specs"],
      },
    ],
  },
  {
    boss: "Akkha",
    phases: [
      {
        title: "Room Start",
        steps: [
          "While attacking, run to the marked DD tile in the last Akkha quadrant WHILE AVOIDING GETTING MELEE'D BY AKKHA",
          "Sip adrenaline pot (only if you have ZCB or Zorya's Tome)",
          "Spellbook Swap and summon thrall",
          "DPS spec every first hit of every Akkha shadow that spawns",
          "Sip Surge pot after 1st spec",
        ],
      },
      {
        title: "Room Middle",
        steps: ["Move to second DD tile when communicated to do so"],
      },
      {
        title: "Room End",
        steps: ["Switch to melee gear", "Use any remaining Fang specs on boss"],
      },
    ],
  },
  {
    boss: "Wardens",
    phases: [
      {
        title: "P1 - Room Start",
        steps: [
          "Get Ambrosia Potions into your inventory WHILE RUNNING down to Warden start",
          "Use 3 ZCB specs immediately on obelisk (you must Surge Pot sip in order to do the 3rd spec). If no ZCB, do 5 equivalent DPS specs",
          "Venge + Spellbook Swap and summon a thrall",
        ],
      },
      {
        title: "P2 - Room Start",
        steps: [
          "Take 2 venges off prayer",
          "ALWAYS HEAL UP IF LOW HP",
          "Use your best 4-tick weapon (Voidwaker ideally) to hit the core, try not to lose ticks here",
          "Take another venge if possible",
          "Repeat step #3",
          "Click Spellbook Swap as soon as the core is dead",
        ],
      },
      {
        title: "P3 - Room Start",
        steps: [
          "Summon melee thrall",
          "Hit each skull on your assigned (left or right) side once",
          "DPS spec RIGHT after killing the first set of skulls",
        ],
      },
      {
        title: "P4",
        steps: ["Use all DPS specs on the boss", "Win"],
      },
    ],
  },
];
