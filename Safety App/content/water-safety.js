/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['water-safety'] = {
  "en": {
    "title": "Water Safety",
    "tagline": "Staying safe around pools, lakes, and the beach.",
    "practicePrompt": "This week, ask a grown-up where the lifeguard or safe swimming area is before you go near water.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "water-play",
              "kicker": "Step 1",
              "text": "Alex is excited to jump straight into the pool at a friend’s house, but there’s no lifeguard and no grown-up watching yet.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-play",
              "kicker": "What should Alex do?",
              "text": "There’s water and excitement, but no one watching yet. What’s the safest choice?",
              "choices": [
                {
                  "text": "Jump in right away since the pool looks fun.",
                  "correct": false,
                  "outcome": [
                    "Alex jumps into the pool right away.",
                    "No grown-up is there to watch.",
                    "If Alex needs help, nobody will know."
                  ],
                  "feedback": "Never go in water without a grown-up watching first — even a pool that looks calm and fun needs supervision."
                },
                {
                  "text": "Wait until a grown-up is watching and says it’s okay to get in.",
                  "correct": true,
                  "feedback": "Yes! Waiting for a grown-up to watch before getting in the water is exactly the safe choice."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-play",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "Come on, jump in with me!"
                },
                {
                  "speaker": "Alex",
                  "text": "Let’s wait until a grown-up is watching first."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have jumped in right away since the pool looks fun.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks, “I should have jumped in.”",
                    "Next time, Alex jumps in with no grown-up watching.",
                    "If Alex gets tired, nobody is there to help."
                  ],
                  "feedback": "Never go in without a grown-up watching, no matter how fun it looks."
                },
                {
                  "text": "Waiting for a grown-up to watch was exactly right.",
                  "correct": true,
                  "feedback": "Yes — waiting for a grown-up to watch is exactly the safe choice."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "water-safe",
              "kicker": "Step 2",
              "text": "A grown-up comes to watch, and Alex gets to swim and have fun safely.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "One more check",
              "text": "Should you ever swim alone, without any grown-up watching?",
              "choices": [
                {
                  "text": "No — always swim with a grown-up watching, every time.",
                  "correct": true,
                  "feedback": "Exactly right! Swimming with a watching grown-up, every time, is the safe rule."
                },
                {
                  "text": "Yes, if you’re a really good swimmer.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks good swimmers can swim alone.",
                    "Alex swims with no grown-up watching.",
                    "Alex gets tired. No one is there to help."
                  ],
                  "feedback": "Even good swimmers should always have a grown-up watching — it’s the rule every time, no matter how well you swim."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-safe",
              "lines": [
                {
                  "speaker": "Grown-up",
                  "text": "Thanks for waiting for me before getting in."
                },
                {
                  "speaker": "Alex",
                  "text": "Do I still need someone watching even though I’m a good swimmer?"
                }
              ],
              "choices": [
                {
                  "text": "No, good swimmers can swim alone.",
                  "correct": false,
                  "outcome": [
                    "Alex tells a friend good swimmers can swim alone.",
                    "The friend swims alone in the deep end.",
                    "The friend gets tired and swallows water. No grown-up is close by to help."
                  ],
                  "feedback": "Even good swimmers should always have a grown-up watching."
                },
                {
                  "text": "Yes, always swim with a grown-up watching, every time.",
                  "correct": true,
                  "feedback": "Exactly right — the rule is the same no matter how well you swim."
                }
              ],
              "replySpeaker": "Grown-up"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "One more check",
              "text": "Later, the grown-up goes inside to get snacks. Alex is still in the pool. What should Alex do?",
              "choices": [
                {
                  "text": "Keep swimming while the grown-up is inside.",
                  "correct": false,
                  "outcome": [
                    "Alex keeps swimming.",
                    "No grown-up is watching the pool now.",
                    "When the grown-up comes back, the grown-up asks Alex to get out and wait next time."
                  ],
                  "feedback": "When the grown-up leaves, get out of the water and wait. Only swim with a grown-up watching."
                },
                {
                  "text": "Get out of the pool and wait until the grown-up comes back.",
                  "correct": true,
                  "feedback": "Yes — no grown-up watching means no swimming. Get out and wait."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "water-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Swimming with a grown-up watching",
                  "right": "A rule that stays the same, no matter your skill"
                },
                {
                  "left": "Emergencies",
                  "right": "Can happen to any swimmer, no matter how good they are"
                },
                {
                  "left": "A really good swimmer",
                  "right": "Still needs a grown-up watching, every time"
                }
              ]
            }
          ],
          "recap": [
            "Always wait for a grown-up to watch before getting in the water.",
            "Never swim alone, even if you’re a good swimmer.",
            "This rule is the same every time, at a pool, lake, or beach.",
            "Water can be fun and safe when a grown-up is watching.",
            "Emergencies can happen to any swimmer, regardless of skill — that’s why the rule never changes."
          ],
          "flashcards": [
            {
              "front": "You want to swim in the pool, but no grown-up is watching.",
              "back": "“Can you watch me swim?”",
              "act": "Wait by the side until a grown-up is watching.",
              "say": true,
              "alts": [
                "You are at the {place} and want to get in the water.",
                {
                  "front": "Your grown-up is looking at their phone, and you want to swim.",
                  "act": "Wait until your grown-up puts the phone down and watches you."
                }
              ],
              "slots": {
                "place": [
                  "pool",
                  "beach",
                  "lake",
                  "splash park"
                ]
              }
            },
            {
              "front": "You are at a friend’s house with a pool, and you have your swimsuit on.",
              "back": "“Can you watch me swim?”",
              "act": "Ask a grown-up. Stay out until they say yes and watch you.",
              "say": true
            },
            {
              "front": "Your friend runs to the pool and says, “Let’s jump in!”",
              "back": "“Wait! No grown-up yet.”",
              "act": "Stay out of the water and go get a grown-up.",
              "say": true,
              "alts": [
                "Your {who} wants to jump into the {water} right now.",
                "Your friend says, “Nobody is looking. Let’s swim!”"
              ],
              "slots": {
                "who": [
                  "friend",
                  "cousin",
                  "brother",
                  "sister"
                ],
                "water": [
                  "pool",
                  "lake",
                  "pond"
                ]
              }
            },
            {
              "front": "Your friend sits at the edge of the pool and puts their feet in.",
              "back": "“Wait! No grown-up yet.”",
              "act": "Move back from the edge and call a grown-up.",
              "say": true
            },
            {
              "front": "You get on a boat with your family.",
              "back": "“Life jacket first!”",
              "act": "Put on your life jacket and have a grown-up click it.",
              "say": true,
              "alts": [
                "You are going to {activity}.",
                "Your grown-up says, “Time to go in the lake!”"
              ],
              "slots": {
                "activity": [
                  "ride in a canoe",
                  "play at the lake",
                  "swim at the beach",
                  "go fishing on the dock"
                ]
              }
            },
            {
              "front": "You are still learning to swim, and you want to go in the big pool.",
              "back": "“Life jacket first!”",
              "act": "Put on your life jacket and have a grown-up check it.",
              "say": true
            },
            {
              "front": "You want to get to the slide fast, but the ground by the pool is wet.",
              "back": "“Walking feet by the pool.”",
              "act": "Walk slowly on the wet ground.",
              "say": true,
              "alts": [
                "You see {thing} on the other side of the pool.",
                {
                  "front": "Your friend starts running around the pool.",
                  "act": "Keep walking, and tell a grown-up if your friend keeps running."
                }
              ],
              "slots": {
                "thing": [
                  "your towel",
                  "your snack",
                  "your friend",
                  "the ice cream cart"
                ]
              }
            },
            {
              "front": "The lifeguard blows the whistle for break. You want to get your towel fast.",
              "back": "“Walking feet by the pool.”",
              "act": "Walk slowly to your towel.",
              "say": true
            },
            {
              "front": "Your friend in the pool can’t touch the bottom and looks scared.",
              "back": "“Help! Come quick!”",
              "act": "Yell for a grown-up. Don’t jump in.",
              "say": true,
              "alts": [
                "You see {who} splashing and trying to keep their head up in the water.",
                "Your little brother falls into the pool."
              ],
              "slots": {
                "who": [
                  "a kid",
                  "your friend",
                  "your cousin"
                ]
              }
            },
            {
              "front": "A kid at the lake is far from shore and calling for help.",
              "back": "“Help! Come quick!”",
              "act": "Yell for a lifeguard or grown-up. Stay out of the water.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "water-play",
              "kicker": "Step 1",
              "text": "At the lake, Alex and friends want to swim out past the area with the safety buoys and lifeguard’s clear view.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-play",
              "kicker": "What should Alex do?",
              "text": "Going past the buoys means leaving the area the lifeguard can easily see and reach. What’s the safest choice?",
              "choices": [
                {
                  "text": "Swim past the buoys since it seems like more fun space.",
                  "correct": false,
                  "outcome": [
                    "Alex swims out past the buoys with friends.",
                    "Out there, the water is deeper and the lifeguard can barely see them.",
                    "Alex starts to get tired, and the lifeguard is far away."
                  ],
                  "feedback": "Areas past the safety buoys are marked that way because they’re harder for a lifeguard to see or reach quickly if something goes wrong."
                },
                {
                  "text": "Stay within the buoys and the lifeguard’s clear view, and make sure a grown-up is watching too.",
                  "correct": true,
                  "feedback": "Yes — staying within the marked, watched area is exactly the safe choice, even if it feels like less space."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-play",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "Let’s swim past the buoys, there’s more room out there!"
                },
                {
                  "speaker": "Alex",
                  "text": "Let’s stay where the lifeguard can see us instead."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have swum past the buoys for more space.",
                  "correct": false,
                  "outcome": [
                    "Alex decides to swim past the buoys next time for more space.",
                    "Alex swims far out, where the lifeguard can’t see well.",
                    "When Alex gets tired, help is much farther away."
                  ],
                  "feedback": "Past the buoys is harder for a lifeguard to reach — staying within them was safer."
                },
                {
                  "text": "Staying within the buoys was exactly the safe choice.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly the safe choice, even with less space."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "water-safe",
              "kicker": "Step 2",
              "text": "Alex and friends stay within the buoys, have fun, and the lifeguard can easily keep an eye on everyone.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "One more check",
              "text": "Why do lifeguards mark off areas with buoys at lakes or beaches?",
              "choices": [
                {
                  "text": "To show which areas they can watch and reach quickly if someone needs help.",
                  "correct": true,
                  "feedback": "Exactly right — the marked area is where help can reach you quickly if needed."
                },
                {
                  "text": "Just to make the swimming area look nicer.",
                  "correct": false,
                  "outcome": [
                    "Alex believes the buoys are just decorations.",
                    "Alex swims past them without thinking twice.",
                    "Now Alex is outside the area the lifeguard can watch and reach quickly."
                  ],
                  "feedback": "It’s not about looks — the buoys mark the area a lifeguard can actually watch and reach in time to help."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-safe",
              "lines": [
                {
                  "speaker": "Lifeguard",
                  "text": "Good job staying in the marked area."
                },
                {
                  "speaker": "Alex",
                  "text": "Are the buoys just there to make the swimming area look nice?"
                }
              ],
              "choices": [
                {
                  "text": "The buoys are just there to make the area look nicer.",
                  "correct": false,
                  "outcome": [
                    "Alex tells friends the buoys are just for looks.",
                    "The friends swim past the buoys, far from the lifeguard.",
                    "One friend gets tired out there, and it takes the lifeguard much longer to reach them."
                  ],
                  "feedback": "It’s not about looks — the buoys mark the area a lifeguard can watch and reach."
                },
                {
                  "text": "The buoys show where a lifeguard can watch and reach swimmers quickly.",
                  "correct": true,
                  "feedback": "Exactly right — that’s their real purpose."
                }
              ],
              "replySpeaker": "Lifeguard"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "One more check",
              "text": "Later, Alex sees a friend near the edge of the swim area splashing hard and struggling to stay up. A floating ring is on the dock. What should Alex do?",
              "choices": [
                {
                  "text": "Jump in and swim out to pull the friend back.",
                  "correct": false,
                  "outcome": [
                    "Alex jumps in to help.",
                    "The friend grabs onto Alex, and now both kids are struggling in the water.",
                    "The lifeguard has to help two kids instead of one."
                  ],
                  "feedback": "Never go in after someone. Reach or throw something that floats, and call for help."
                },
                {
                  "text": "Shout for the lifeguard and throw the floating ring, but don’t go in.",
                  "correct": true,
                  "feedback": "Yes — Reach or Throw, Don’t Go. Call for help and throw something that floats."
                },
                {
                  "text": "Wait and watch to see if the friend gets back alone.",
                  "correct": false,
                  "outcome": [
                    "Alex watches and says nothing.",
                    "The lifeguard does not know the friend needs help.",
                    "Help comes later than it could."
                  ],
                  "feedback": "Call for help right away. Then reach or throw something that floats."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "water-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Buoys",
                  "right": "Mark the area a lifeguard can watch and reach quickly"
                },
                {
                  "left": "Swimming past the buoys",
                  "right": "Leaves the area a lifeguard can easily see and reach"
                },
                {
                  "left": "Staying within the buoys",
                  "right": "Means help can actually reach you quickly"
                }
              ]
            }
          ],
          "recap": [
            "Stay within areas marked safe by lifeguards, like inside buoy lines.",
            "These markers show where a lifeguard can watch and reach you quickly.",
            "It might feel like less space, but it’s the safer space.",
            "Always follow lifeguard instructions and posted water safety signs.",
            "The buoy-marked area is where help can actually reach you quickly."
          ],
          "flashcards": [
            {
              "front": "At the lake, your friends want to swim past the buoys.",
              "back": "“I’ll stay inside the buoys.”",
              "act": "Stay where the lifeguard can see you.",
              "say": true,
              "alts": [
                "Your friend says, “Let’s swim out to the {spot}!”",
                "You float on a tube, and the wind pushes you toward the rope line."
              ],
              "slots": {
                "spot": [
                  "big rock",
                  "boats",
                  "deep water",
                  "far dock"
                ]
              }
            },
            {
              "front": "The water past the buoys looks calm and empty.",
              "back": "“I’ll stay inside the buoys.”",
              "act": "Stay inside the marked area where the lifeguard is watching.",
              "say": true
            },
            {
              "front": "You are at the lake with a friend, and you each want to swim different ways.",
              "back": "“Let’s stay together, buddy.”",
              "act": "Swim near your buddy and check on each other.",
              "say": true,
              "alts": [
                "At {place}, your swim buddy starts to swim far away from you.",
                "Your buddy wants to go to the deep end while you stay in the shallow end."
              ],
              "slots": {
                "place": [
                  "camp",
                  "the beach",
                  "the pool party",
                  "the lake"
                ]
              }
            },
            {
              "front": "The lifeguard calls, “Buddy check!” and you can’t see your buddy.",
              "back": "“Let’s stay together, buddy.”",
              "act": "Tell the lifeguard right away, then hold hands when you find your buddy.",
              "say": true
            },
            {
              "front": "Your friend is struggling in the deep end and can’t swim to the side.",
              "back": "“Reach or throw, don’t go!”",
              "act": "Yell for a lifeguard and throw something that floats.",
              "say": true,
              "alts": [
                {
                  "front": "A kid near the dock is splashing and can’t get to the ladder.",
                  "act": "Lie down on the dock and reach out a pole or noodle. Yell for help."
                },
                "You see {who} struggling in the water at the {place}."
              ],
              "slots": {
                "who": [
                  "a kid",
                  "your cousin",
                  "your friend"
                ],
                "place": [
                  "lake",
                  "pool",
                  "beach"
                ]
              }
            },
            {
              "front": "Your dog jumps into the lake and is having trouble getting back.",
              "back": "“Reach or throw, don’t go!”",
              "act": "Stay on shore. Call a grown-up and throw something that floats.",
              "say": true
            },
            {
              "front": "You want to jump into a pool, but you don’t know how deep it is.",
              "back": "“Feet first. I don’t know how deep it is.”",
              "act": "Get in feet first, or ask a grown-up how deep it is.",
              "say": true,
              "alts": [
                "You are at a {place} for the first time and want to jump in.",
                "Your friend says, “Dive in headfirst!” but there is no depth sign."
              ],
              "slots": {
                "place": [
                  "lake",
                  "river",
                  "hotel pool",
                  "pond"
                ]
              }
            },
            {
              "front": "The water is too cloudy to see the bottom.",
              "back": "“Feet first. I don’t know how deep it is.”",
              "act": "Go in slowly, feet first, with a grown-up watching.",
              "say": true
            },
            {
              "front": "You have been swimming a long time and your arms feel tired.",
              "back": "“I’m getting out of the water now.”",
              "act": "Swim to the side and rest out of the water.",
              "say": true,
              "alts": [
                "You feel {feeling} while you swim.",
                {
                  "front": "You hear thunder while you are swimming.",
                  "act": "Get out right away and go inside."
                },
                {
                  "front": "The lifeguard blows the whistle and points to the shore.",
                  "act": "Get out and listen to the lifeguard."
                }
              ],
              "slots": {
                "feeling": [
                  "very cold",
                  "shivery",
                  "dizzy",
                  "very tired"
                ]
              }
            },
            {
              "front": "Your lips are turning blue and you can’t stop shaking.",
              "back": "“I’m getting out of the water now.”",
              "act": "Get out, wrap up in a towel, and tell a grown-up.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "water-play",
              "kicker": "Step 1",
              "text": "Swimming in a lake, Alex suddenly feels a strong current pulling Alex away from shore, faster than expected, and starts to feel a little panicked.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-play",
              "kicker": "What should Alex do?",
              "text": "There’s an unexpected current and a rising feeling of panic. What’s the safest response?",
              "choices": [
                {
                  "text": "Swim directly against the current straight back to shore as hard as possible.",
                  "correct": false,
                  "outcome": [
                    "Alex turns toward shore and swims as hard as possible straight against the current.",
                    "The current keeps pulling, and Alex barely gets any closer to shore.",
                    "Alex’s arms and legs wear out, and since Alex never waved, the lifeguard has to swim out to help."
                  ],
                  "feedback": "Fighting directly against a strong current can tire you out quickly — a smarter approach is to swim parallel to the shore first, then angle in once free of the current, and to call for help."
                },
                {
                  "text": "Stay calm and float to rest. Wave and yell for help. If you can, swim parallel to the shore to get out of the current, then swim in.",
                  "correct": true,
                  "feedback": "Yes — stay calm, float to rest, wave and yell for help, and swim parallel to the shore to get out of the current before heading in."
                },
                {
                  "text": "Try to touch the bottom to push off, no matter how deep it might be.",
                  "correct": false,
                  "outcome": [
                    "Alex stops swimming and reaches down with their feet, trying to find the bottom.",
                    "The water is too deep to touch, and the current keeps pulling Alex farther out.",
                    "Alex swallows a mouthful of water, and the lifeguard has to swim out to bring Alex in."
                  ],
                  "feedback": "In deep or uncertain water, trying to reach the bottom can be risky — it’s safer to stay calm, call for help, and swim parallel to the shore."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-play",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "I’m being pulled away from shore!"
                },
                {
                  "speaker": "Lifeguard (from a distance)",
                  "text": "Swim parallel to the shore and wave for help!"
                }
              ],
              "choices": [
                {
                  "text": "Alex should swim straight against the current as hard as possible.",
                  "correct": false,
                  "outcome": [
                    "Alex believes swimming hard against the current is the best plan.",
                    "Alex ignores the lifeguard’s call and pushes straight toward shore.",
                    "Alex wears out fast while the current keeps pulling, and the lifeguard has to work harder to reach Alex."
                  ],
                  "feedback": "Fighting straight against it would tire Alex out fast — swimming parallel was the right call."
                },
                {
                  "text": "Swimming parallel to the shore and calling for help was the right response.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly the safer approach."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "water-safe",
              "kicker": "Step 2",
              "text": "Alex stays as calm as possible, floats for a moment to rest, waves for the lifeguard, and swims parallel to shore to get out of the current while help is on the way.",
              "cta": "story_next"
            },
            {
              "type": "sequence",
              "illustration": "water-safe",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "Alex felt an unexpected current pulling in the water.",
                "Alex stayed calm and waved and called for help."
              ],
              "text": "Alex starts swimming to get out of the current. What’s the safest way to do it?",
              "choices": [
                {
                  "text": "Direction doesn’t matter — just swim whichever way feels fastest.",
                  "correct": false,
                  "outcome": [
                    "Alex decides direction doesn’t matter and swims whichever way feels fastest.",
                    "Alex ends up swimming farther out, still inside the current’s pull.",
                    "Alex is more tired and farther from shore than before."
                  ],
                  "feedback": "Direction matters — swim parallel to the shore first to get out of a narrow current’s pull."
                },
                {
                  "text": "Swim parallel to the shore to get out of the current’s pull, then head to shore once clear of it.",
                  "correct": true,
                  "feedback": "Exactly — currents are often narrow, so swimming sideways gets you out of the pull faster than fighting straight against it."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-safe",
              "lines": [
                {
                  "speaker": "Lifeguard",
                  "text": "Good thing you stayed calm and swam parallel to shore."
                },
                {
                  "speaker": "Alex",
                  "text": "Why didn’t I just swim straight back?"
                }
              ],
              "choices": [
                {
                  "text": "Swimming straight against a strong current is always the fastest way back.",
                  "correct": false,
                  "outcome": [
                    "Alex believes swimming straight against a strong current is always fastest.",
                    "The next time Alex is caught in a current, Alex fights straight toward shore.",
                    "Alex gets very tired very quickly and still hasn’t escaped the current’s pull."
                  ],
                  "feedback": "That’s not true — it tires you out fast without necessarily escaping the current."
                },
                {
                  "text": "Swimming parallel escapes the current’s pull faster than fighting it head-on.",
                  "correct": true,
                  "feedback": "Exactly right — that’s why parallel swimming works better."
                }
              ],
              "replySpeaker": "Lifeguard"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "Last check",
              "text": "Why does staying calm matter so much when caught in a current?",
              "choices": [
                {
                  "text": "Because panicking wastes energy and makes it harder to think clearly and swim effectively.",
                  "correct": true,
                  "feedback": "Exactly — staying calm preserves energy and clear thinking, both of which matter."
                },
                {
                  "text": "Because staying calm makes the current disappear completely.",
                  "correct": false,
                  "outcome": [
                    "Alex believes staying calm will make the current disappear.",
                    "Alex stays calm and just waits, but the current keeps pulling just as hard.",
                    "Alex drifts farther from shore without waving, until the lifeguard spots Alex and swims out to help."
                  ],
                  "feedback": "Staying calm doesn’t remove the current — but it helps you respond to it more effectively."
                }
              ]
            }
          ],
          "recap": [
            "If caught in a current, try to stay calm rather than panicking.",
            "Swimming parallel to the shore can help you escape a narrow current’s pull.",
            "Call and wave for help, especially from a lifeguard, right away.",
            "Fighting straight against a strong current can tire you out fast — it’s not the most effective response.",
            "Staying calm preserves the energy and clear thinking you need to respond effectively.",
            "If you get tired, float on your back to rest. Face the shore, and keep waving and yelling for help."
          ],
          "flashcards": [
            {
              "front": "Swimming in a lake, you feel a strong current pulling you away from shore.",
              "back": "“Help! I’m caught in a current!”",
              "act": "Stay calm, wave one arm, and keep calling while you float.",
              "say": true,
              "alts": [
                "At the {place}, the water starts pulling you away from shore.",
                {
                  "front": "Swimming in a river, you feel the water pulling you downstream fast.",
                  "act": "Float on your back with your feet pointing downstream, and wave and call for help."
                },
                "You are farther from shore than you thought, and you can’t swim back."
              ],
              "slots": {
                "place": [
                  "beach",
                  "lake",
                  "ocean"
                ]
              }
            },
            {
              "front": "You feel the water dragging you out, and you are starting to feel tired.",
              "back": "“Help! I’m caught in a current!”",
              "act": "Float on your back to rest, wave, and keep calling.",
              "say": true
            },
            {
              "front": "You are being pulled out from the beach. You want to swim straight back.",
              "back": "“Stay calm. Swim parallel to shore.”",
              "act": "Swim sideways along the beach until the pull stops, then head in.",
              "say": true,
              "alts": [
                "You notice a strong pull while swimming {where}.",
                {
                  "front": "Your friend is caught in a current and is swimming hard straight at the shore.",
                  "act": "Yell it to your friend from the shore, and call a lifeguard."
                }
              ],
              "slots": {
                "where": [
                  "near a pier",
                  "between two sandbars",
                  "at a beach with no lifeguard",
                  "in choppy water"
                ]
              }
            },
            {
              "front": "You start to panic in a rip current.",
              "back": "“Stay calm. Swim parallel to shore.”",
              "act": "Take slow breaths, float if you need to, then swim sideways.",
              "say": true
            },
            {
              "front": "Your friend is panicking in deep water, and you want to swim out to them.",
              "back": "“Don’t go in. Throw them something!”",
              "act": "Throw a float or cooler, and yell for a lifeguard or call 911.",
              "say": true,
              "alts": [
                "A {who} falls off the {place} and is struggling.",
                "Someone is struggling in the river, and your friends want to jump in."
              ],
              "slots": {
                "who": [
                  "kid",
                  "teen",
                  "friend"
                ],
                "place": [
                  "dock",
                  "boat",
                  "pier"
                ]
              }
            },
            {
              "front": "Someone at the pool party is struggling, and no lifeguard is there.",
              "back": "“Don’t go in. Throw them something!”",
              "act": "Throw a float or reach with a pole. Have someone call 911.",
              "say": true
            },
            {
              "front": "Your friends invite you to go kayaking on the lake.",
              "back": "“I’m wearing a life jacket.”",
              "act": "Put it on and buckle every strap before you go.",
              "say": true,
              "alts": [
                "You are going {activity} with friends.",
                "A friend says, “Life jackets are for little kids.”"
              ],
              "slots": {
                "activity": [
                  "tubing",
                  "paddleboarding",
                  "fishing on a boat",
                  "canoeing on the river"
                ]
              }
            },
            {
              "front": "The life jackets are in a pile on the boat, and everyone else left theirs off.",
              "back": "“I’m wearing a life jacket.”",
              "act": "Pick one that fits snug and buckle it.",
              "say": true
            },
            {
              "front": "You want to swim at the apartment pool, but no one else is there.",
              "back": "“I don’t swim alone. Who’s coming?”",
              "act": "Wait for a buddy or a lifeguard before you get in.",
              "say": true,
              "alts": [
                "A sign at the {place} says “No lifeguard on duty.”",
                "Your friends leave the lake, and you want to swim a little longer."
              ],
              "slots": {
                "place": [
                  "beach",
                  "pool",
                  "lake"
                ]
              }
            },
            {
              "front": "It’s late at night, and a friend says you should go swim in the lake alone.",
              "back": "“I don’t swim alone. Who’s coming?”",
              "act": "Stay out of the water until a buddy and an adult can be there.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Should you ever get in water without a grown-up watching?",
        "back": "No — always wait for a grown-up to watch first."
      },
      {
        "front": "Why do lifeguards mark areas with buoys?",
        "back": "To show where they can watch and reach swimmers quickly."
      },
      {
        "front": "Should you swim past the buoys for more space?",
        "back": "No — stay within the marked, watched area."
      },
      {
        "front": "You feel a strong current pulling you from shore. What should you do?",
        "back": "Stay calm, call for help, and swim parallel to shore to escape the current."
      },
      {
        "front": "Why not swim straight against a strong current?",
        "back": "It can tire you out quickly — swimming parallel is often more effective."
      },
      {
        "front": "What rule should even a good swimmer follow every time?",
        "back": "Always swim with a grown-up watching."
      }
    ],
    "video": {
      "youtubeId": "HStgV_701nA",
      "title": "Water safety basics",
      "checkpoints": [
        {
          "time": 20,
          "question": "The character wants to jump in a pool with no one watching. What should they do?",
          "choices": [
            {
              "text": "Wait for a grown-up to watch first.",
              "correct": true
            },
            {
              "text": "Jump in since the pool looks fun.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "Friends want to swim past the safety buoys at a lake. What’s the safe choice?",
          "choices": [
            {
              "text": "Stay within the buoys and lifeguard’s view.",
              "correct": true
            },
            {
              "text": "Swim past for more space.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Seguridad en el agua",
    "tagline": "Cómo mantenerse a salvo en piscinas, lagos y la playa.",
    "practicePrompt": "Esta semana, pregúntale a un adulto dónde está el salvavidas o el área segura para nadar antes de acercarte al agua.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "water-play",
              "kicker": "Paso 1",
              "text": "Alex tiene muchas ganas de saltar directo a la piscina en la casa de un amigo, pero no hay salvavidas ni ningún adulto mirando todavía.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-play",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Hay agua y emoción, pero nadie mirando todavía. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Saltar de inmediato ya que la piscina se ve divertida.",
                  "correct": false,
                  "outcome": [
                    "Alex salta a la piscina de inmediato.",
                    "Ningún adulto está mirando.",
                    "Si Alex necesita ayuda, nadie lo sabrá."
                  ],
                  "feedback": "Nunca entres al agua sin que un adulto esté mirando primero — incluso una piscina que se ve tranquila y divertida necesita supervisión."
                },
                {
                  "text": "Esperar hasta que un adulto esté mirando y diga que está bien entrar.",
                  "correct": true,
                  "feedback": "¡Sí! Esperar a que un adulto mire antes de entrar al agua es exactamente la opción segura."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-play",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "¡Ven, salta conmigo!"
                },
                {
                  "speaker": "Alex",
                  "text": "Esperemos hasta que un adulto esté mirando primero."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber saltado de inmediato ya que la piscina se ve divertida.",
                  "correct": false,
                  "outcome": [
                    "Alex piensa: “Debí saltar de inmediato.”",
                    "Otro día, Alex salta sin un adulto mirando.",
                    "Si Alex se cansa, nadie puede ayudar."
                  ],
                  "feedback": "Nunca hay que entrar sin un adulto mirando, sin importar qué tan divertido se vea."
                },
                {
                  "text": "Esperar a que un adulto mirara fue lo correcto.",
                  "correct": true,
                  "feedback": "Sí — esperar a que un adulto mire es exactamente la opción segura."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "water-safe",
              "kicker": "Paso 2",
              "text": "Un adulto viene a mirar, y Alex puede nadar y divertirse de forma segura.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "Una pregunta más",
              "text": "¿Deberías nadar alguna vez sin compañía, sin ningún adulto mirando?",
              "choices": [
                {
                  "text": "No — siempre nada con un adulto mirando, cada vez.",
                  "correct": true,
                  "feedback": "¡Exacto! Nadar con un adulto mirando, cada vez, es la regla segura."
                },
                {
                  "text": "Sí, si nadas muy bien.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que los buenos nadadores nadan solos.",
                    "Alex nada sin ningún adulto mirando.",
                    "Alex se cansa. No hay nadie para ayudar."
                  ],
                  "feedback": "Incluso los buenos nadadores siempre deben tener un adulto mirando — es la regla cada vez, sin importar qué tan bien nades."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-safe",
              "lines": [
                {
                  "speaker": "Adulto",
                  "text": "Gracias por esperarme antes de entrar."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Sigo necesitando que alguien me mire aunque nade bien?"
                }
              ],
              "choices": [
                {
                  "text": "No, si nadas bien puedes nadar sin nadie mirando.",
                  "correct": false,
                  "outcome": [
                    "Alex le dice a un amigo que los buenos nadadores pueden nadar solos.",
                    "El amigo nada solo en la parte honda.",
                    "El amigo se cansa y traga agua. No hay ningún adulto cerca para ayudar."
                  ],
                  "feedback": "Incluso los buenos nadadores siempre deben tener un adulto mirando."
                },
                {
                  "text": "Sí, siempre nada con un adulto mirando, cada vez.",
                  "correct": true,
                  "feedback": "Exacto — la regla es la misma sin importar qué tan bien nades."
                }
              ],
              "replySpeaker": "Adulto"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "Una pregunta más",
              "text": "Más tarde, el adulto entra a la casa a buscar algo de comer. Alex todavía está en la piscina. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Seguir nadando mientras el adulto está adentro.",
                  "correct": false,
                  "outcome": [
                    "Alex sigue nadando.",
                    "Ahora ningún adulto está mirando la piscina.",
                    "Cuando el adulto regresa, le pide a Alex que la próxima vez salga y espere."
                  ],
                  "feedback": "Cuando el adulto se va, sal del agua y espera. Solo nada con un adulto mirando."
                },
                {
                  "text": "Salir de la piscina y esperar hasta que el adulto regrese.",
                  "correct": true,
                  "feedback": "Sí — si ningún adulto está mirando, no se nada. Sal y espera."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "water-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Nadar con un adulto vigilando",
                  "right": "Una regla que no cambia, sin importar tu habilidad"
                },
                {
                  "left": "Las emergencias",
                  "right": "Le pueden pasar a cualquier nadador, sin importar qué tan bueno sea"
                },
                {
                  "left": "Un nadador muy bueno",
                  "right": "Igual necesita un adulto vigilando, siempre"
                }
              ]
            }
          ],
          "recap": [
            "Siempre espera a que un adulto mire antes de entrar al agua.",
            "Nunca nades sin compañía, aunque nades bien.",
            "Esta regla es la misma siempre, en una piscina, lago, o playa.",
            "El agua puede ser divertida y segura cuando un adulto está mirando.",
            "Las emergencias le pueden pasar a cualquier nadador, sin importar su habilidad — por eso la regla nunca cambia."
          ],
          "flashcards": [
            {
              "front": "Quieres nadar en la piscina, pero ningún adulto te está mirando.",
              "back": "“¿Me miras mientras nado?”",
              "act": "Espera en la orilla hasta que un adulto te esté mirando.",
              "say": true,
              "alts": [
                "Estás en {place} y quieres meterte al agua.",
                {
                  "front": "Tu mamá está mirando su teléfono, y tú quieres nadar.",
                  "act": "Espera a que deje el teléfono y te mire."
                }
              ],
              "slots": {
                "place": [
                  "la piscina",
                  "la playa",
                  "el lago",
                  "el parque de agua"
                ]
              }
            },
            {
              "front": "Estás en la casa de un amigo que tiene piscina, y ya tienes puesto tu traje de baño.",
              "back": "“¿Me miras mientras nado?”",
              "act": "Pregúntale a un adulto. No te metas hasta que diga que sí y te mire.",
              "say": true
            },
            {
              "front": "Tu amigo corre a la piscina y dice: “¡Vamos a brincar!”",
              "back": "“¡Espera! No hay un adulto.”",
              "act": "No te metas al agua y ve a buscar a un adulto.",
              "say": true,
              "alts": [
                "{who} quiere brincar {water} ahora mismo.",
                "Tu amigo dice: “Nadie nos ve. ¡Vamos a nadar!”"
              ],
              "slots": {
                "who": [
                  "Tu amigo",
                  "Tu primo",
                  "Tu hermano",
                  "Tu hermana"
                ],
                "water": [
                  "a la piscina",
                  "al lago",
                  "al estanque"
                ]
              }
            },
            {
              "front": "Tu amigo se sienta en la orilla de la piscina y mete los pies.",
              "back": "“¡Espera! No hay un adulto.”",
              "act": "Aléjate de la orilla y llama a un adulto.",
              "say": true
            },
            {
              "front": "Te subes a un bote con tu familia.",
              "back": "“¡Primero el chaleco salvavidas!”",
              "act": "Ponte el chaleco salvavidas y pídele a un adulto que lo abroche.",
              "say": true,
              "alts": [
                "Vas a {activity}.",
                "Tu papá dice: “¡Hora de meternos al lago!”"
              ],
              "slots": {
                "activity": [
                  "pasear en canoa",
                  "jugar en el lago",
                  "nadar en la playa",
                  "pescar en el muelle"
                ]
              }
            },
            {
              "front": "Todavía estás aprendiendo a nadar, y quieres meterte a la piscina grande.",
              "back": "“¡Primero el chaleco salvavidas!”",
              "act": "Ponte el chaleco salvavidas y pídele a un adulto que lo revise.",
              "say": true
            },
            {
              "front": "Quieres llegar rápido al tobogán, pero el piso junto a la piscina está mojado.",
              "back": "“En la piscina, camino despacio.”",
              "act": "Camina despacio sobre el piso mojado.",
              "say": true,
              "alts": [
                "Ves {thing} al otro lado de la piscina.",
                {
                  "front": "Tu amigo empieza a correr alrededor de la piscina.",
                  "act": "Sigue caminando, y avísale a un adulto si tu amigo sigue corriendo."
                }
              ],
              "slots": {
                "thing": [
                  "tu toalla",
                  "tu merienda",
                  "a tu amigo",
                  "el carrito de helados"
                ]
              }
            },
            {
              "front": "El salvavidas toca el silbato para descansar. Quieres ir rápido por tu toalla.",
              "back": "“En la piscina, camino despacio.”",
              "act": "Camina despacio hasta tu toalla.",
              "say": true
            },
            {
              "front": "Tu amigo en la piscina no alcanza el fondo y se ve asustado.",
              "back": "“¡Ayuda! ¡Vengan rápido!”",
              "act": "Grita para llamar a un adulto. No te metas.",
              "say": true,
              "alts": [
                "Ves a {who} chapoteando y tratando de mantener la cabeza fuera del agua.",
                "Tu hermanito se cae a la piscina."
              ],
              "slots": {
                "who": [
                  "un niño",
                  "tu amigo",
                  "tu prima"
                ]
              }
            },
            {
              "front": "Un niño en el lago está lejos de la orilla y pide ayuda.",
              "back": "“¡Ayuda! ¡Vengan rápido!”",
              "act": "Grita para llamar a un salvavidas o a un adulto. No te metas al agua.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "water-play",
              "kicker": "Paso 1",
              "text": "En el lago, Alex y sus amigos quieren nadar más allá del área con las boyas de seguridad y la vista clara del salvavidas.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-play",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Ir más allá de las boyas significa salir del área que el salvavidas puede ver y alcanzar fácilmente. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Nadar más allá de las boyas ya que parece que hay más espacio para divertirse.",
                  "correct": false,
                  "outcome": [
                    "Alex nada más allá de las boyas con sus amigos.",
                    "Allá el agua es más profunda y el salvavidas casi no los ve.",
                    "Alex empieza a cansarse, y el salvavidas está lejos."
                  ],
                  "feedback": "Las áreas más allá de las boyas de seguridad están marcadas así porque son más difíciles de ver o alcanzar rápidamente para un salvavidas si algo sale mal."
                },
                {
                  "text": "Quedarse dentro de las boyas y la vista clara del salvavidas, y asegurarse de que un adulto también esté mirando.",
                  "correct": true,
                  "feedback": "Sí — quedarse dentro del área marcada y vigilada es exactamente la opción segura, aunque parezca que hay menos espacio."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-play",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "¡Nademos más allá de las boyas, hay más espacio ahí!"
                },
                {
                  "speaker": "Alex",
                  "text": "Mejor quedémonos donde el salvavidas nos pueda ver."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber nadado más allá de las boyas para tener más espacio.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que la próxima vez nadará más allá de las boyas para tener más espacio.",
                    "Alex nada lejos, donde el salvavidas no ve bien.",
                    "Cuando Alex se cansa, la ayuda está mucho más lejos."
                  ],
                  "feedback": "Más allá de las boyas es más difícil de alcanzar para un salvavidas — quedarse dentro fue más seguro."
                },
                {
                  "text": "Quedarse dentro de las boyas fue exactamente la opción segura.",
                  "correct": true,
                  "feedback": "Sí — esa es exactamente la opción segura, aunque haya menos espacio."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "water-safe",
              "kicker": "Paso 2",
              "text": "Alex y sus amigos se quedan dentro de las boyas, se divierten, y el salvavidas puede vigilar fácilmente a todos.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "Una pregunta más",
              "text": "¿Por qué marcan los salvavidas las áreas con boyas en lagos o playas?",
              "choices": [
                {
                  "text": "Para mostrar qué áreas pueden vigilar y alcanzar rápidamente si alguien necesita ayuda.",
                  "correct": true,
                  "feedback": "Exacto — el área marcada es donde la ayuda puede llegar rápidamente si es necesario."
                },
                {
                  "text": "Solo para que el área de natación se vea más bonita.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que las boyas son solo decoración.",
                    "Alex nada más allá de ellas sin pensarlo.",
                    "Ahora Alex está fuera del área que el salvavidas puede vigilar y alcanzar rápido."
                  ],
                  "feedback": "No se trata de cómo se ve — las boyas marcan el área que un salvavidas realmente puede vigilar y alcanzar a tiempo para ayudar."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-safe",
              "lines": [
                {
                  "speaker": "Salvavidas",
                  "text": "¡Muy bien, te quedaste en el área marcada!"
                },
                {
                  "speaker": "Alex",
                  "text": "¿Las boyas solo están ahí para que el área de natación se vea bonita?"
                }
              ],
              "choices": [
                {
                  "text": "Las boyas solo están ahí para que el área se vea más bonita.",
                  "correct": false,
                  "outcome": [
                    "Alex les dice a sus amigos que las boyas son solo para que se vea bonito.",
                    "Los amigos nadan más allá de las boyas, lejos del salvavidas.",
                    "Un amigo se cansa allá, y el salvavidas tarda mucho más en alcanzarlo."
                  ],
                  "feedback": "No se trata de cómo se ve — las boyas marcan el área que un salvavidas puede vigilar y alcanzar."
                },
                {
                  "text": "Las boyas muestran dónde un salvavidas puede vigilar y alcanzar a los nadadores rápidamente.",
                  "correct": true,
                  "feedback": "Exacto — ese es su propósito real."
                }
              ],
              "replySpeaker": "Salvavidas"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "Una pregunta más",
              "text": "Más tarde, Alex ve a un amigo cerca del borde del área de natación que chapotea fuerte y le cuesta mantenerse a flote. Hay un aro salvavidas en el muelle. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Lanzarse al agua y nadar para traer de vuelta al amigo.",
                  "correct": false,
                  "outcome": [
                    "Alex se lanza al agua para ayudar.",
                    "El amigo se agarra de Alex, y ahora a los dos les cuesta mantenerse a flote.",
                    "El salvavidas tiene que ayudar a dos niños en vez de uno."
                  ],
                  "feedback": "Nunca entres al agua para sacar a alguien. Alcánzale o lánzale algo que flote, y pide ayuda."
                },
                {
                  "text": "Gritarle al salvavidas y lanzar el aro salvavidas, pero sin entrar al agua.",
                  "correct": true,
                  "feedback": "Sí — alcanza o lanza, pero no entres. Pide ayuda y lanza algo que flote."
                },
                {
                  "text": "Esperar y mirar a ver si el amigo regresa sin ayuda.",
                  "correct": false,
                  "outcome": [
                    "Alex mira y no dice nada.",
                    "El salvavidas no sabe que el amigo necesita ayuda.",
                    "La ayuda llega más tarde de lo que podría."
                  ],
                  "feedback": "Pide ayuda de inmediato. Después alcánzale o lánzale algo que flote."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "water-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Las boyas",
                  "right": "Marcan el área que un salvavidas puede ver y alcanzar rápido"
                },
                {
                  "left": "Nadar más allá de las boyas",
                  "right": "Deja el área que un salvavidas puede ver y alcanzar fácilmente"
                },
                {
                  "left": "Quedarse dentro de las boyas",
                  "right": "Significa que la ayuda puede alcanzarte rápidamente"
                }
              ]
            }
          ],
          "recap": [
            "Quédate dentro de las áreas marcadas como seguras por los salvavidas, como dentro de las líneas de boyas.",
            "Estos marcadores muestran dónde un salvavidas puede vigilarte y alcanzarte rápidamente.",
            "Puede parecer que hay menos espacio, pero es el espacio más seguro.",
            "Siempre sigue las instrucciones del salvavidas y las señales de seguridad en el agua.",
            "El área marcada con boyas es donde la ayuda realmente puede alcanzarte rápidamente."
          ],
          "flashcards": [
            {
              "front": "En el lago, tus amigos quieren nadar más allá de las boyas.",
              "back": "“Me quedo dentro de las boyas.”",
              "act": "Quédate donde el salvavidas te pueda ver.",
              "say": true,
              "alts": [
                "Tu amigo dice: “¡Vamos a nadar hasta {spot}!”",
                "Vas flotando en una llanta, y el viento te empuja hacia la cuerda de las boyas."
              ],
              "slots": {
                "spot": [
                  "la roca grande",
                  "los botes",
                  "la parte honda",
                  "el muelle de allá"
                ]
              }
            },
            {
              "front": "El agua más allá de las boyas se ve tranquila y vacía.",
              "back": "“Me quedo dentro de las boyas.”",
              "act": "Quédate dentro del área marcada, donde el salvavidas está vigilando.",
              "say": true
            },
            {
              "front": "Estás en el lago con un amigo, y cada uno quiere nadar hacia un lado diferente.",
              "back": "“No nos separemos, ¿sí?”",
              "act": "Naden cerca uno del otro y fíjense cómo está el otro.",
              "say": true,
              "alts": [
                "En {place}, tu compañero de natación empieza a nadar lejos de ti.",
                "Tu compañero quiere ir a la parte honda mientras tú te quedas en la parte baja."
              ],
              "slots": {
                "place": [
                  "el campamento",
                  "la playa",
                  "la fiesta en la piscina",
                  "el lago"
                ]
              }
            },
            {
              "front": "El salvavidas grita: “¡Revisen a su compañero!” y no ves al tuyo.",
              "back": "“No nos separemos, ¿sí?”",
              "act": "Avísale al salvavidas de inmediato, y cuando encuentres a tu compañero, tómense de la mano.",
              "say": true
            },
            {
              "front": "Tu amigo tiene problemas en la parte honda y no puede nadar a la orilla.",
              "back": "“¡Alcanza o lanza, pero no entres!”",
              "act": "Grita para llamar al salvavidas y lánzale algo que flote.",
              "say": true,
              "alts": [
                {
                  "front": "Un niño cerca del muelle está chapoteando y no llega a la escalera.",
                  "act": "Acuéstate en el muelle y extiéndele un palo o un fideo de piscina. Grita pidiendo ayuda."
                },
                "En {place}, ves a {who} con problemas en el agua."
              ],
              "slots": {
                "who": [
                  "un niño",
                  "tu primo",
                  "tu amiga"
                ],
                "place": [
                  "el lago",
                  "la piscina",
                  "la playa"
                ]
              }
            },
            {
              "front": "Tu perro brinca al lago y le cuesta trabajo regresar.",
              "back": "“¡Alcanza o lanza, pero no entres!”",
              "act": "Quédate en la orilla. Llama a un adulto y lánzale algo que flote.",
              "say": true
            },
            {
              "front": "Quieres brincar a una piscina, pero no sabes qué tan honda es.",
              "back": "“Entro con los pies. No sé qué tan hondo está.”",
              "act": "Entra con los pies primero, o pregúntale a un adulto qué tan honda está el agua.",
              "say": true,
              "alts": [
                "Estás en {place} por primera vez y quieres brincar.",
                "Tu amigo dice: “¡Échate de clavado!”, pero no hay ningún letrero de profundidad."
              ],
              "slots": {
                "place": [
                  "un lago",
                  "un río",
                  "la piscina del hotel",
                  "un estanque"
                ]
              }
            },
            {
              "front": "El agua está tan turbia que no se ve el fondo.",
              "back": "“Entro con los pies. No sé qué tan hondo está.”",
              "act": "Entra despacio, con los pies primero, y con un adulto mirando.",
              "say": true
            },
            {
              "front": "Llevas mucho tiempo nadando y sientes los brazos cansados.",
              "back": "“Ya me voy a salir del agua.”",
              "act": "Nada hasta la orilla y descansa fuera del agua.",
              "say": true,
              "alts": [
                "Mientras nadas, sientes {feeling}.",
                {
                  "front": "Oyes un trueno mientras estás nadando.",
                  "act": "Sal de inmediato y entra a un edificio."
                },
                {
                  "front": "El salvavidas toca el silbato y señala hacia la orilla.",
                  "act": "Sal del agua y hazle caso al salvavidas."
                }
              ],
              "slots": {
                "feeling": [
                  "mucho frío",
                  "escalofríos",
                  "mareo",
                  "mucho cansancio"
                ]
              }
            },
            {
              "front": "Se te están poniendo los labios morados y no puedes dejar de temblar.",
              "back": "“Ya me voy a salir del agua.”",
              "act": "Sal, envuélvete en una toalla y avísale a un adulto.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "water-play",
              "kicker": "Paso 1",
              "text": "Nadando en un lago, Alex de repente siente una corriente fuerte que jala a Alex lejos de la orilla, más rápido de lo esperado, y empieza a sentir un poco de pánico.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "water-play",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Hay una corriente inesperada y un sentimiento creciente de pánico. ¿Cuál es la respuesta más segura?",
              "choices": [
                {
                  "text": "Nadar directamente contra la corriente de vuelta a la orilla lo más fuerte posible.",
                  "correct": false,
                  "outcome": [
                    "Alex se voltea hacia la orilla y nada lo más fuerte posible directamente contra la corriente.",
                    "La corriente sigue jalando, y Alex casi no se acerca a la orilla.",
                    "Los brazos y piernas de Alex se agotan, y como nunca hizo señas, el salvavidas tiene que nadar hasta Alex para ayudar."
                  ],
                  "feedback": "Luchar directamente contra una corriente fuerte puede cansarte rápido — un enfoque más inteligente es nadar en paralelo a la orilla primero, luego dirigirse hacia la orilla una vez libre de la corriente, y pedir ayuda."
                },
                {
                  "text": "Mantener la calma y flotar para descansar. Hacer señas y gritar para pedir ayuda. Si es posible, nadar en paralelo a la orilla para salir de la corriente, y luego nadar hacia la orilla.",
                  "correct": true,
                  "feedback": "Sí — mantén la calma, flota para descansar, haz señas y grita para pedir ayuda, y nada en paralelo a la orilla para salir de la corriente antes de ir hacia la orilla."
                },
                {
                  "text": "Intentar tocar el fondo para empujarse, sin importar qué tan profundo pueda ser.",
                  "correct": false,
                  "outcome": [
                    "Alex deja de nadar y estira los pies hacia abajo, buscando el fondo.",
                    "El agua es demasiado profunda para tocarlo, y la corriente sigue alejando a Alex.",
                    "Alex traga agua, y el salvavidas tiene que nadar para traer a Alex a la orilla."
                  ],
                  "feedback": "En agua profunda o incierta, intentar alcanzar el fondo puede ser riesgoso — es más seguro mantener la calma, pedir ayuda, y nadar en paralelo a la orilla."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-play",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "¡Me está arrastrando lejos de la orilla!"
                },
                {
                  "speaker": "Salvavidas (a distancia)",
                  "text": "¡Nada en paralelo a la orilla y haz señas de ayuda!"
                }
              ],
              "choices": [
                {
                  "text": "Alex debería nadar directamente contra la corriente lo más fuerte posible.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que nadar fuerte contra la corriente es el mejor plan.",
                    "Alex no le hace caso al salvavidas y nada con fuerza directo hacia la orilla.",
                    "Alex se cansa rápido mientras la corriente sigue jalando, y al salvavidas le cuesta más alcanzar a Alex."
                  ],
                  "feedback": "Luchar directamente contra la corriente habría cansado rápido a Alex — nadar en paralelo fue lo correcto."
                },
                {
                  "text": "Nadar en paralelo a la orilla y pedir ayuda fue la respuesta correcta.",
                  "correct": true,
                  "feedback": "Sí — ese es exactamente el enfoque más seguro."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "water-safe",
              "kicker": "Paso 2",
              "text": "Alex mantiene la calma lo más posible, flota un momento para descansar, hace señas al salvavidas y nada en paralelo a la orilla para salir de la corriente mientras llega la ayuda.",
              "cta": "story_next"
            },
            {
              "type": "sequence",
              "illustration": "water-safe",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Alex sintió en el agua una corriente inesperada que jalaba a Alex.",
                "Alex mantuvo la calma, hizo señas y pidió ayuda."
              ],
              "text": "Alex empieza a nadar para salir de la corriente. ¿Cuál es la forma más segura de hacerlo?",
              "choices": [
                {
                  "text": "La dirección no importa — solo hay que nadar hacia donde se sienta más rápido.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que la dirección no importa y nada hacia donde se sienta más rápido.",
                    "Alex termina nadando más lejos, todavía dentro del tirón de la corriente.",
                    "Alex tiene más cansancio y está más lejos de la orilla que antes."
                  ],
                  "feedback": "La dirección sí importa — primero nada en paralelo a la orilla para salir del tirón de una corriente angosta."
                },
                {
                  "text": "Nadar en paralelo a la orilla para salir del tirón de la corriente, y luego dirigirse a la orilla una vez libre de ella.",
                  "correct": true,
                  "feedback": "Exactamente — las corrientes suelen ser angostas, así que nadar en paralelo te saca del tirón más rápido que luchar de frente."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "water-safe",
              "lines": [
                {
                  "speaker": "Salvavidas",
                  "text": "Qué bueno que mantuviste la calma y nadaste en paralelo a la orilla."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Por qué no simplemente nadé directo de vuelta?"
                }
              ],
              "choices": [
                {
                  "text": "Nadar directamente contra una corriente fuerte siempre es la forma más rápida de volver.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que nadar directo contra una corriente fuerte siempre es lo más rápido.",
                    "La próxima vez que una corriente atrapa a Alex, lucha directo hacia la orilla.",
                    "Alex se cansa muy rápido y todavía no ha escapado del tirón de la corriente."
                  ],
                  "feedback": "Eso no es cierto — te cansa rápido sin necesariamente escapar de la corriente."
                },
                {
                  "text": "Nadar en paralelo te saca del tirón de la corriente más rápido que luchar de frente.",
                  "correct": true,
                  "feedback": "Exacto — por eso nadar en paralelo funciona mejor."
                }
              ],
              "replySpeaker": "Salvavidas"
            },
            {
              "type": "decision",
              "illustration": "water-safe",
              "kicker": "Última pregunta",
              "text": "¿Por qué importa tanto mantener la calma cuando una corriente te atrapa?",
              "choices": [
                {
                  "text": "Porque el pánico desperdicia energía y hace más difícil pensar con claridad y nadar de forma efectiva.",
                  "correct": true,
                  "feedback": "Exactamente — mantener la calma conserva la energía y el pensamiento claro que necesitas."
                },
                {
                  "text": "Porque mantener la calma hace que la corriente desaparezca por completo.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que mantener la calma hará que la corriente desaparezca.",
                    "Alex mantiene la calma y solo espera, pero la corriente sigue jalando igual de fuerte.",
                    "Alex se aleja más de la orilla sin hacer señas, hasta que el salvavidas ve a Alex y nada para ayudar."
                  ],
                  "feedback": "Mantener la calma no elimina la corriente — pero te ayuda a responder de forma más efectiva."
                }
              ]
            }
          ],
          "recap": [
            "Si una corriente te atrapa, intenta mantener la calma en lugar de entrar en pánico.",
            "Nadar en paralelo a la orilla puede ayudarte a escapar del tirón de una corriente angosta.",
            "Pide ayuda y haz señas de inmediato, especialmente a un salvavidas.",
            "Luchar directamente contra una corriente fuerte puede cansarte rápido — no es la respuesta más efectiva.",
            "Mantener la calma conserva la energía y el pensamiento claro que necesitas para responder de forma efectiva.",
            "Si te cansas, flota boca arriba para descansar. Mira hacia la orilla y sigue haciendo señas y gritando para pedir ayuda."
          ],
          "flashcards": [
            {
              "front": "Mientras nadas en un lago, sientes una corriente fuerte que te aleja de la orilla.",
              "back": "“¡Ayuda! ¡Me está llevando la corriente!”",
              "act": "Mantén la calma, mueve un brazo en el aire y sigue pidiendo ayuda mientras flotas.",
              "say": true,
              "alts": [
                "En {place}, el agua empieza a jalarte lejos de la orilla.",
                {
                  "front": "Mientras nadas en un río, sientes que el agua te jala río abajo muy rápido.",
                  "act": "Flota boca arriba con los pies apuntando río abajo, y mueve el brazo y pide ayuda."
                },
                "Estás más lejos de la orilla de lo que pensabas, y no puedes regresar nadando."
              ],
              "slots": {
                "place": [
                  "la playa",
                  "el lago",
                  "el mar"
                ]
              }
            },
            {
              "front": "Sientes que el agua te arrastra hacia adentro, y te estás empezando a cansar.",
              "back": "“¡Ayuda! ¡Me está llevando la corriente!”",
              "act": "Flota boca arriba para descansar, mueve el brazo y sigue pidiendo ayuda.",
              "say": true
            },
            {
              "front": "La corriente te está alejando de la playa. Quieres nadar derecho de regreso.",
              "back": "“Calma. Nada paralelo a la orilla.”",
              "act": "Nada de lado, a lo largo de la playa, hasta que deje de jalarte. Luego nada hacia la orilla.",
              "say": true,
              "alts": [
                "Sientes un jalón fuerte mientras nadas {where}.",
                {
                  "front": "Tu amigo está atrapado en una corriente y nada con fuerza directo hacia la orilla.",
                  "act": "Grítale a tu amigo desde la orilla que nade paralelo, y llama a un salvavidas."
                }
              ],
              "slots": {
                "where": [
                  "cerca de un muelle",
                  "entre dos bancos de arena",
                  "en una playa sin salvavidas",
                  "en agua con muchas olas"
                ]
              }
            },
            {
              "front": "Empiezas a sentir pánico en una corriente de resaca.",
              "back": "“Calma. Nada paralelo a la orilla.”",
              "act": "Respira despacio, flota si lo necesitas y luego nada de lado.",
              "say": true
            },
            {
              "front": "Tu amigo tiene pánico en el agua honda, y tú quieres nadar hasta donde está.",
              "back": "“No te metas. ¡Lánzale algo!”",
              "act": "Lánzale algo que flote, como una hielera, y llama al salvavidas o al 911.",
              "say": true,
              "alts": [
                "{who} se cae {place} y tiene problemas para mantenerse a flote.",
                "Alguien tiene problemas en el río, y tus amigos quieren meterse a sacarlo."
              ],
              "slots": {
                "who": [
                  "Un niño",
                  "Un adolescente",
                  "Un amigo"
                ],
                "place": [
                  "del muelle",
                  "del bote",
                  "del embarcadero"
                ]
              }
            },
            {
              "front": "Alguien en la fiesta de la piscina tiene problemas en el agua, y no hay salvavidas.",
              "back": "“No te metas. ¡Lánzale algo!”",
              "act": "Lánzale algo que flote o extiéndele un palo. Que alguien llame al 911.",
              "say": true
            },
            {
              "front": "Tus amigos te invitan a pasear en kayak en el lago.",
              "back": "“Yo me pongo el chaleco salvavidas.”",
              "act": "Póntelo y abrocha todas las correas antes de salir.",
              "say": true,
              "alts": [
                "Vas a {activity} con tus amigos.",
                "Un amigo dice: “Los chalecos salvavidas son para niños chiquitos.”"
              ],
              "slots": {
                "activity": [
                  "flotar en llantas por el río",
                  "andar en tabla de remo",
                  "pescar en un bote",
                  "pasear en canoa por el río"
                ]
              }
            },
            {
              "front": "Los chalecos salvavidas están amontonados en el bote, y nadie más se puso el suyo.",
              "back": "“Yo me pongo el chaleco salvavidas.”",
              "act": "Escoge uno que te quede ajustado y abróchalo.",
              "say": true
            },
            {
              "front": "Quieres nadar en la piscina de los departamentos, pero no hay nadie más.",
              "back": "“Yo no nado sin compañía. ¿Quién viene?”",
              "act": "Espera a un compañero o a un salvavidas antes de meterte.",
              "say": true,
              "alts": [
                "Un letrero en {place} dice: “No hay salvavidas de turno.”",
                "Tus amigos se van del lago, y tú quieres nadar un rato más."
              ],
              "slots": {
                "place": [
                  "la playa",
                  "la piscina",
                  "el lago"
                ]
              }
            },
            {
              "front": "Es muy tarde en la noche, y un amigo te dice que vayas a nadar al lago sin nadie más.",
              "back": "“Yo no nado sin compañía. ¿Quién viene?”",
              "act": "No te metas al agua hasta que haya un compañero y un adulto contigo.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "¿Deberías entrar alguna vez al agua sin que un adulto esté mirando?",
        "back": "No — siempre espera a que un adulto mire primero."
      },
      {
        "front": "¿Por qué marcan los salvavidas las áreas con boyas?",
        "back": "Para mostrar dónde pueden vigilar y alcanzar a los nadadores rápidamente."
      },
      {
        "front": "¿Deberías nadar más allá de las boyas para tener más espacio?",
        "back": "No — quédate dentro del área marcada y vigilada."
      },
      {
        "front": "Sientes una corriente fuerte que te aleja de la orilla. ¿Qué debes hacer?",
        "back": "Mantener la calma, pedir ayuda, y nadar en paralelo a la orilla para escapar de la corriente."
      },
      {
        "front": "¿Por qué no nadar directamente contra una corriente fuerte?",
        "back": "Puede cansarte rápido — nadar en paralelo suele ser más efectivo."
      },
      {
        "front": "¿Qué regla debe seguir siempre incluso un buen nadador?",
        "back": "Siempre nadar con un adulto mirando."
      }
    ],
    "video": {
      "youtubeId": "HStgV_701nA",
      "title": "Lo básico sobre seguridad en el agua",
      "checkpoints": [
        {
          "time": 20,
          "question": "El personaje quiere saltar a una piscina sin nadie mirando. ¿Qué debería hacer?",
          "choices": [
            {
              "text": "Esperar a que un adulto mire primero.",
              "correct": true
            },
            {
              "text": "Saltar ya que la piscina se ve divertida.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "Unos amigos quieren nadar más allá de las boyas de seguridad en un lago. ¿Cuál es la opción segura?",
          "choices": [
            {
              "text": "Quedarse dentro de las boyas y la vista del salvavidas.",
              "correct": true
            },
            {
              "text": "Nadar más allá para tener más espacio.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
