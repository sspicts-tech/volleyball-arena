const LEVELS = [
  [
    "History of Volleyball",
    "Discover the origins, milestones and original rules.",
    "History Explorer"
  ],
  [
    "Officials and Their Duties",
    "Meet the people who keep the match fair.",
    "Officiating Crew"
  ],
  [
    "Referee Responsibilities and Violations",
    "Make the right call in real-game scenarios.",
    "Rule Detective"
  ],
  [
    "Basic Rules of the Game",
    "Learn scoring, contacts and court boundaries.",
    "Court Strategist"
  ],
  [
    "Fundamental Skills",
    "Train through all 15 essential skills.",
    "Skill Builder"
  ],
  ["Championship Quiz", "Put your knowledge to the test.", "Arena Finisher"]
];
const HISTORY = [
  ["1895", "William G. Morgan develops Mintonette in Holyoke, Massachusetts."],
  [
    "1896",
    "At a YMCA conference, Alfred T. Halstead suggests the name Volley Ball."
  ],
  ["1900", "A special ball is developed for the sport."],
  ["1910", "Elwood S. Brown introduces volleyball to the Philippines."],
  ["1913", "Volleyball appears at the Far Eastern Games in Manila."],
  ["1916", "Setting and spiking develop in the Philippines."],
  ["1918", "The six-player format is adopted."],
  ["1922", "The three-hit rule is established."],
  ["1947", "The FIVB is founded in Paris."],
  ["1949", "First men’s world championship."],
  [
    "1952",
    "First women’s world championship; the name Volleyball is written as one word in the lesson outline."
  ],
  ["1964", "Indoor volleyball debuts at the Tokyo Olympics."],
  ["1996", "Beach volleyball becomes an Olympic sport in Atlanta."]
];
const ORIGINAL = [
  [
    "Innings",
    "Nine innings per game. One service per side for one player, two for two players, and three for three or more; players served in turn."
  ],
  [
    "Court",
    "25 × 50 feet, divided into two 25 × 25 foot halves. Dribbling line 4 feet from the net on each side."
  ],
  [
    "Net",
    "At least 2 feet wide, 27 feet long; upper edge 6 feet 6 inches above the floor."
  ],
  ["Ball", "25–27 inches in circumference; 9–12 ounces."],
  ["Service", "Two attempts were permitted under the historical service rule."],
  ["Scoring", "Only the serving side could earn a point."],
  [
    "Net-ball",
    "Contact with the net was a failed return, except on the first service, which counted as a trial."
  ],
  ["Line-ball", "A ball landing on a boundary line was treated as out."],
  [
    "Players",
    "No fixed number of players; net contact and catching or holding the ball were faults."
  ]
];
const OFFICIALS = [
  [
    "First Referee",
    "Directs the match from an elevated stand and makes final decisions on play.",
    "R1",
    "Directs play and makes final decisions"
  ],
  [
    "Second Referee",
    "Works at floor level across the net from R1; assists with faults, interruptions and substitutions.",
    "R2",
    "Supervises substitutions and assists R1"
  ],
  [
    "Scorer",
    "Records points, line-ups, substitutions and other match information at the scorer’s table.",
    "S",
    "Maintains the official match record"
  ],
  [
    "Assistant Scorer",
    "Helps the scorer and tracks Libero replacements.",
    "AS",
    "Tracks Libero replacements"
  ],
  [
    "Line Judges",
    "Signal boundary decisions, touches and relevant crossing faults from designated positions.",
    "L",
    "Signals ball in or out and touches"
  ]
];
const FAULTS = [
  [
    "Catch/Lift",
    "The ball is caught or thrown rather than rebounding cleanly.",
    "A player holds the ball momentarily, then tosses it.",
    "A brief rebound without holding."
  ],
  [
    "Double Contact",
    "A player hits the ball twice successively outside the permitted exceptions.",
    "After a teammate passes, a player hits the ball twice in separate actions.",
    "One clean contact; consecutive contacts during a single first-hit action may be allowed."
  ],
  [
    "Four Hits",
    "A team uses more than three contacts before returning the ball, excluding a block.",
    "The team passes, sets, tips, then hits again before crossing the net.",
    "A block followed by three team contacts is allowed."
  ],
  [
    "Net Touch",
    "A player touches the net between the antennae during the action of playing the ball.",
    "A hitter brushes the net while landing from an attack.",
    "Incidental contact outside the antennae without interference is not automatically a fault."
  ],
  [
    "Centerline Violation",
    "A foot crosses entirely into the opponent’s court or the player interferes with opposing play.",
    "A player lands with a whole foot beyond the center line.",
    "Part of the foot remains on or above the line and there is no interference."
  ],
  [
    "Reaching Over",
    "A player interferes with an opponent’s play by reaching beyond the net illegally.",
    "A blocker contacts the ball before the opponent can execute an attack.",
    "A legal block after the opponent’s attack, or an attack follow-through after contact on one’s own side."
  ]
];
const RULES = [
  [
    "Six players",
    "Each team fields six players on court.",
    "Three front-row and three back-row positions."
  ],
  [
    "Rally scoring",
    "Every rally awards a point.",
    "The receiving team can score and gain service."
  ],
  [
    "Best of five",
    "First team to win three sets wins the match.",
    "Sets 1–4: 25 points. Set 5: 15 points."
  ],
  [
    "Win by two",
    "A set must be won by at least two points.",
    "25–24 continues; 26–24 wins."
  ],
  [
    "Three contacts",
    "A maximum of three team hits; a block does not count.",
    "Block → pass → set → attack."
  ],
  [
    "Ball in",
    "A ball touching a boundary line or landing inside is in.",
    "The outer edge of the boundary line counts."
  ],
  [
    "Ball out",
    "The ball is out when it lands completely outside or touches an outside object.",
    "A ball landing beyond the sideline is out."
  ]
];
// Original classroom coaching explanations; not quotations from the unavailable lesson document.
const SKILLS = [
  [
    "Serving",
    "Starts a rally by sending the ball over the net.",
    "Put pressure on the receiving team.",
    "Use a balanced stance, consistent toss and firm hand contact.",
    "Aim a standing serve at an open backcourt zone.",
    "Send the ball into play from behind the end line."
  ],
  [
    "Passing (Forearm Pass/Bumping)",
    "Directs the ball with a joined forearm platform.",
    "Deliver a controlled ball to the setter.",
    "Bend knees, join hands, straighten arms and angle the platform.",
    "Receive a low serve toward the setter.",
    "Create a flat platform with joined forearms."
  ],
  [
    "Setting",
    "Uses an overhead touch to direct the ball for an attacker.",
    "Create an accurate attacking opportunity.",
    "Move beneath the ball, spread fingers above the forehead and extend smoothly.",
    "Set a high ball toward an outside hitter.",
    "Guide the ball above the forehead toward a hitter."
  ],
  [
    "Spiking",
    "An attacking hit driven toward the opponent’s court.",
    "Create a difficult ball to defend.",
    "Time an approach and jump, contact high with an open hand, then land balanced.",
    "Attack a set into an open court area.",
    "Jump and strike the ball high with an open hand."
  ],
  [
    "Blocking",
    "Intercepts an attack near the net using raised hands.",
    "Stop or redirect an opposing attack.",
    "Face the net, time the jump, spread hands and avoid net contact.",
    "Block an outside hitter after their attack.",
    "Jump at the net with both hands raised."
  ],
  [
    "Digging",
    "A defensive action that keeps an attacked ball off the floor.",
    "Extend the rally and create a counterattack.",
    "Stay low, read the hitter and use a controlled platform or emergency contact.",
    "Defend a hard spike into the backcourt.",
    "Keep a hard-driven attack from landing."
  ],
  [
    "Footwork",
    "Efficient movement to reach a playing position.",
    "Arrive balanced and ready to contact the ball.",
    "Use short shuffles, crossover steps when needed, and stop under control.",
    "Move laterally to cover a short ball.",
    "Shuffle or step efficiently into position."
  ],
  [
    "Ready Position",
    "An alert, balanced posture before reacting.",
    "Prepare to move quickly in any direction.",
    "Feet apart, knees flexed, weight forward and hands ready.",
    "Wait for the opponent’s serve in a low stance.",
    "Stay balanced with knees flexed and weight forward."
  ],
  [
    "Ball Control",
    "Directs contacts with consistent height, direction and force.",
    "Keep the team’s offense organized.",
    "Track the ball, stabilize contact and adjust angle and force.",
    "Pass repeatedly to a marked target.",
    "Adjust contact force and angle to reach a target."
  ],
  [
    "Communication",
    "Shares clear verbal or visual cues with teammates.",
    "Avoid collisions and coordinate responsibilities.",
    "Call early, use short agreed cues and listen.",
    "Call “Mine!” before receiving a free ball.",
    "Use an early call to coordinate who plays the ball."
  ],
  [
    "Court Awareness",
    "Recognizes positions, boundaries, open spaces and ball movement.",
    "Make better tactical decisions.",
    "Scan teammates, opponents and available space before contact.",
    "Tip toward an uncovered frontcourt zone.",
    "Scan positions and locate open court space."
  ],
  [
    "Serve Reception",
    "The first team contact after an opponent’s serve.",
    "Enable a controlled second contact.",
    "Read the server, move early, form a stable platform and aim at the setter.",
    "Receive a floating serve into the setting area.",
    "Control an incoming serve toward the setter."
  ],
  [
    "Transition",
    "Changes quickly between defense and offense.",
    "Prepare for the next phase of play.",
    "After defending or blocking, move to the next assigned position.",
    "Land from a block and move back for an attack approach.",
    "Change from blocking or defense into attacking position."
  ],
  [
    "Rolling and Diving",
    "Emergency floor-defense movements for low or distant balls.",
    "Reach a ball that cannot be played from a standing position.",
    "Learn controlled progressions with a coach, protect the head and avoid landing on locked arms.",
    "Reach a low ball and recover safely to standing.",
    "Use a controlled floor-defense movement to save a low ball."
  ],
  [
    "Jumping",
    "Vertical elevation used for attacking, blocking and some serves.",
    "Reach higher while maintaining balance.",
    "Load with bent knees, drive up, and land softly with knees aligned.",
    "Jump to meet a high set and land on balance.",
    "Drive upward and land with soft, aligned knees."
  ]
];
const Q = (prompt, options, answer, explain, category) => ({
  prompt,
  options,
  answer,
  explain,
  category
});
const CHECKS = [
  [
    Q(
      "What was volleyball originally called?",
      ["Mintonette", "Handball", "Courtball"],
      0,
      "Morgan originally called the game Mintonette.",
      "History"
    ),
    Q(
      "Where did setting and spiking develop in 1916?",
      ["France", "Philippines", "Japan"],
      1,
      "The lesson highlights the Philippines.",
      "History"
    ),
    Q(
      "Under the historical rules, who could score?",
      ["Either side", "Only the serving side", "Only the receiving side"],
      1,
      "Historical scoring differed from rally scoring.",
      "History"
    )
  ],
  OFFICIALS.map((o, i) =>
    Q(
      o[3] + " — which official?",
      OFFICIALS.map((x) => x[0]),
      i,
      o[1],
      "Officials"
    )
  ),
  FAULTS.map((f, i) =>
    Q(
      f[2],
      FAULTS.map((x) => x[0]),
      i,
      f[1],
      "Violations"
    )
  ).concat([
    Q(
      "A block is followed by a pass, set and attack. Is this legal?",
      ["Legal play", "Four Hits"],
      0,
      "The block does not use up a team hit.",
      "Violations"
    )
  ]),
  [
    Q(
      "What score wins a normal set?",
      ["25–24", "26–24", "24–24"],
      1,
      "A two-point lead is required.",
      "Rules"
    ),
    Q(
      "A ball lands on the sideline. What is the decision?",
      ["In", "Out"],
      0,
      "The boundary line is part of the court.",
      "Rules"
    ),
    Q(
      "How many players per team are on court?",
      ["5", "6", "7"],
      1,
      "Indoor volleyball uses six players per team.",
      "Rules"
    ),
    Q(
      "The deciding fifth set normally targets 15 points.",
      ["True", "False"],
      0,
      "The fifth set is played to 15, with a two-point margin.",
      "Rules"
    )
  ],
  [
    Q(
      "Which skill uses joined forearms?",
      ["Setting", "Passing (Forearm Pass/Bumping)", "Blocking"],
      1,
      "Passing uses a stable forearm platform.",
      "Skills"
    ),
    Q(
      "Which skill changes defense into offense?",
      ["Transition", "Jumping", "Serving"],
      0,
      "Transition connects phases of play.",
      "Skills"
    ),
    Q(
      "Which skill uses a low defensive contact against a spike?",
      ["Serving", "Setting", "Digging"],
      2,
      "Digging keeps hard attacks alive.",
      "Skills"
    )
  ]
];
const FINAL = [
  ...CHECKS[0],
  ...CHECKS[1],
  ...CHECKS[2],
  ...CHECKS[3],
  ...SKILLS.map((s, i) => {
    let ids = [i, (i + 4) % 15, (i + 9) % 15];
    let shift = i % 3;
    ids = ids.slice(shift).concat(ids.slice(0, shift));
    return Q(
      s[5] + " Which skill is this?",
      ids.map((j) => SKILLS[j][0]),
      ids.indexOf(i),
      s[1],
      "Skills"
    );
  })
];
