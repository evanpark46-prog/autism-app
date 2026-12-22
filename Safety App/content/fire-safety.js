/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['fire-safety'] = {
  "en": {
    "title": "Fire Safety",
    "tagline": "What to do if there’s a fire — at home or school.",
    "practicePrompt": "This week, walk through your fire escape plan at home with a grown-up, and find two ways out of your bedroom.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "fire-alert",
              "kicker": "Step 1",
              "text": "Alex is in class when the fire alarm suddenly starts ringing.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-alert",
              "kicker": "What should Alex do?",
              "text": "The fire alarm is ringing. What’s the safest thing to do?",
              "choices": [
                {
                  "text": "Stop to grab your backpack and finish what you’re doing first.",
                  "correct": false,
                  "outcome": [
                    "Alex stops to grab the backpack.",
                    "The class walks out without Alex.",
                    "Alex is alone in the room. The teacher can’t find Alex."
                  ],
                  "feedback": "When the fire alarm rings, leave right away — backpacks and unfinished work can always wait."
                },
                {
                  "text": "Line up calmly and walk outside with the class, following the teacher.",
                  "correct": true,
                  "feedback": "Yes — walking calmly outside with your class and teacher is exactly the right response."
                },
                {
                  "text": "Run as fast as possible, even if it means pushing past others.",
                  "correct": false,
                  "outcome": [
                    "Alex runs fast and pushes past friends.",
                    "A friend trips and falls down.",
                    "Now the line is stuck, and someone is crying."
                  ],
                  "feedback": "Running or pushing can cause someone to get hurt — walking quickly but calmly is safer for everyone."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-alert",
              "lines": [
                {
                  "speaker": "Teacher",
                  "text": "Everyone stay calm and follow me outside!"
                },
                {
                  "speaker": "Alex",
                  "text": "Should I grab my backpack first?"
                }
              ],
              "choices": [
                {
                  "text": "Yes, grab it quickly.",
                  "correct": false,
                  "outcome": [
                    "Alex stops to grab the backpack.",
                    "The zipper gets stuck. It takes a long time.",
                    "The class is already gone. Alex is left behind."
                  ],
                  "feedback": "Belongings can always wait — leave right away without stopping."
                },
                {
                  "text": "No, leave right away without stopping.",
                  "correct": true,
                  "feedback": "Exactly — nothing is worth stopping for during a fire alarm."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "fire-safe",
              "kicker": "Step 2",
              "text": "Outside, Alex’s class gathers at their assigned meeting spot, and the teacher checks that everyone is there.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "One more check",
              "text": "If there’s smoke in a hallway while you’re leaving, what should you do?",
              "choices": [
                {
                  "text": "Get down low and cover your mouth and nose, since smoke rises.",
                  "correct": true,
                  "feedback": "Exactly — smoke rises, so staying low helps you breathe cleaner air while you get out."
                },
                {
                  "text": "Stand up straight and walk normally through the smoke.",
                  "correct": false,
                  "outcome": [
                    "Alex stands up tall in the smoke.",
                    "Alex breathes in the smoke and coughs.",
                    "It is hard to breathe, so Alex has to stop."
                  ],
                  "feedback": "Standing up in smoke means breathing in more of it — staying low is safer."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-safe",
              "lines": [
                {
                  "speaker": "Teacher",
                  "text": "Good job walking out calmly — everyone’s out safely."
                },
                {
                  "speaker": "Alex",
                  "text": "What if I ever get separated from the class?"
                }
              ],
              "choices": [
                {
                  "text": "Just wait somewhere randomly.",
                  "correct": false,
                  "outcome": [
                    "Alex waits by a tree, far away.",
                    "The teacher counts. Alex is not there.",
                    "Everyone has to wait while the teacher searches for Alex."
                  ],
                  "feedback": "It’s safer to go to the assigned meeting spot, where a teacher or staff member expects to find you."
                },
                {
                  "text": "Go to the assigned meeting spot and tell a teacher or staff member.",
                  "correct": true,
                  "feedback": "Yes — the meeting spot is exactly where to go so you can be found and counted."
                }
              ],
              "replySpeaker": "Teacher"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "One more check",
              "text": "Outside at the meeting spot, Alex remembers that the backpack is still inside. What should Alex do?",
              "choices": [
                {
                  "text": "Stay outside with the class. Never go back inside.",
                  "correct": true,
                  "feedback": "Yes — once you are out, stay out. Things can be replaced; you can’t."
                },
                {
                  "text": "Run back inside quickly to get it.",
                  "correct": false,
                  "outcome": [
                    "Alex runs back toward the school door.",
                    "The teacher counts the class. Alex is missing.",
                    "Now a firefighter has to go inside to look for Alex."
                  ],
                  "feedback": "Never go back inside during a fire alarm. Stay out and tell your teacher what you left."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "fire-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "A known meeting spot",
                  "right": "Helps a teacher check that everyone is safe"
                },
                {
                  "left": "Getting down low near smoke",
                  "right": "Helps you breathe cleaner air"
                },
                {
                  "left": "Leaving right away without stopping",
                  "right": "The right response when an alarm rings"
                }
              ]
            }
          ],
          "recap": [
            "When a fire alarm rings, leave right away — don’t stop for belongings.",
            "Walk quickly and calmly; don’t run or push.",
            "Go to your class’s assigned meeting spot outside so you can be counted.",
            "If there’s smoke, get down low and cover your mouth and nose.",
            "A known meeting spot helps a teacher check that everyone is safe."
          ],
          "flashcards": [
            {
              "front": "The smoke alarm at home starts beeping loudly.",
              "back": "“Get out and stay out!”",
              "act": "Leave right away and go to your family’s meeting spot.",
              "say": true,
              "alts": [
                {
                  "front": "The fire alarm rings {place}.",
                  "act": "Line up and walk outside with your teacher."
                },
                {
                  "front": "You are outside after the alarm. Your {thing} is still inside.",
                  "act": "Leave it inside. Never go back in."
                }
              ],
              "slots": {
                "place": [
                  "at school",
                  "at the library",
                  "in your classroom"
                ],
                "thing": [
                  "teddy bear",
                  "tablet",
                  "backpack",
                  "blanket"
                ]
              }
            },
            {
              "front": "The fire alarm rings while you are playing with toys.",
              "back": "“Get out and stay out!”",
              "act": "Leave the toys and go outside right away.",
              "say": true
            },
            {
              "front": "There is smoke in the hallway as you leave.",
              "back": "“Smoke! Get low and go!”",
              "act": "Crawl on your hands and knees to the way out.",
              "say": true,
              "alts": [
                "You see smoke near the {spot} on your way out.",
                "Gray smoke is coming into your room, up high near the ceiling."
              ],
              "slots": {
                "spot": [
                  "stairs",
                  "door",
                  "ceiling",
                  "kitchen"
                ]
              }
            },
            {
              "front": "The alarm is beeping, and it’s hard to see because of smoke.",
              "back": "“Smoke! Get low and go!”",
              "act": "Get down low under the smoke and crawl out.",
              "say": true
            },
            {
              "front": "Your clothes catch on fire.",
              "back": "“Stop, drop, and roll!”",
              "act": "Stop, drop to the ground, cover your face, and roll until it’s out.",
              "say": true,
              "alts": [
                "A spark lands on your {part} and it starts to burn.",
                {
                  "front": "Your friend’s shirt catches on fire.",
                  "act": "Yell it to your friend, then get a grown-up fast."
                }
              ],
              "slots": {
                "part": [
                  "sleeve",
                  "pants",
                  "shirt"
                ]
              }
            },
            {
              "front": "Your sleeve gets too close to a candle and catches fire.",
              "back": "“Stop, drop, and roll!”",
              "act": "Don’t run. Stop, drop, cover your face, and roll.",
              "say": true
            },
            {
              "front": "You find matches on the table.",
              "back": "“Matches are for grown-ups.”",
              "act": "Don’t touch. Tell a grown-up right away.",
              "say": true,
              "alts": [
                "You find a lighter {where}.",
                "Your friend wants to play with matches."
              ],
              "slots": {
                "where": [
                  "on the floor",
                  "in a drawer",
                  "in the couch",
                  "at the park"
                ]
              }
            },
            {
              "front": "Your big cousin says, “Want to light this candle?”",
              "back": "“Matches are for grown-ups.”",
              "act": "Say no and tell a grown-up.",
              "say": true
            },
            {
              "front": "A firefighter in a big mask comes into the smoky room.",
              "back": "“I’m here! Help me!”",
              "act": "Go toward the firefighter. Don’t hide.",
              "say": true,
              "alts": [
                "You hear a firefighter call out, “{call}”",
                "A firefighter with a mask and loud breathing sounds walks toward you."
              ],
              "slots": {
                "call": [
                  "Is anyone here?",
                  "Fire department! Call out!",
                  "Can anyone hear me?"
                ]
              }
            },
            {
              "front": "You hear a firefighter at your window.",
              "back": "“I’m here! Help me!”",
              "act": "Go to the window and wave so they can see you.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "fire-alert",
              "kicker": "Step 1",
              "text": "At home, Alex smells something burning in the kitchen and sees a little smoke, but the smoke alarm hasn’t gone off yet.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-alert",
              "kicker": "What should Alex do?",
              "text": "There’s smoke but no alarm yet. What’s the safest first step?",
              "choices": [
                {
                  "text": "Wait for the alarm to go off before doing anything.",
                  "correct": false,
                  "outcome": [
                    "Alex sits back down and waits for the alarm to beep.",
                    "The smoke in the kitchen keeps getting thicker.",
                    "By the time the alarm goes off, the problem is bigger and harder to fix."
                  ],
                  "feedback": "You don’t need to wait for an alarm — if you notice smoke or smell burning, tell a grown-up right away."
                },
                {
                  "text": "Tell a grown-up immediately about the smoke and smell.",
                  "correct": true,
                  "feedback": "Right — noticing smoke yourself and telling a grown-up right away is just as important as reacting to an alarm. If you see fire or a lot of smoke, get out first and yell “Fire!”"
                },
                {
                  "text": "Open the oven or check the stove to see what’s happening.",
                  "correct": false,
                  "outcome": [
                    "Alex opens the oven door to look inside.",
                    "A puff of hot smoke rushes out at Alex’s face.",
                    "Alex coughs and jumps back, and still no grown-up knows."
                  ],
                  "feedback": "Investigating the source yourself isn’t safe — let a grown-up check it out."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-alert",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "I smell something burning!"
                },
                {
                  "speaker": "Mom",
                  "text": "Thanks for telling me right away, let’s check together."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have checked the stove alone first.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks, “Next time, I should check the stove by myself.”",
                    "Next time, Alex reaches toward the hot pan alone.",
                    "Alex’s hand gets close to the heat, with no grown-up there to help."
                  ],
                  "feedback": "Checking it alone isn’t safe — telling a grown-up right away was the correct move."
                },
                {
                  "text": "Telling a grown-up immediately was the correct move.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly right, every time you notice smoke or burning."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "fire-safe",
              "kicker": "Step 2",
              "text": "Mom finds a pan that overheated, turns off the stove, and opens a window to clear the smoke.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "One more check",
              "text": "If you’re ever caught in a room with a closed door during a fire, what should you check before opening it?",
              "choices": [
                {
                  "text": "Feel the door with the back of your hand to see if it’s hot, and look for smoke coming through the gaps, before opening it.",
                  "correct": true,
                  "feedback": "Yes — a hot door or smoke coming through the edges means fire may be right outside, so you’d keep it closed and find another way or signal for help."
                },
                {
                  "text": "Just open it quickly to see what’s on the other side.",
                  "correct": false,
                  "outcome": [
                    "Alex yanks the door open fast without checking.",
                    "Smoke rushes into the room all at once.",
                    "Now the room is smoky, and it’s hard for Alex to see the way out."
                  ],
                  "feedback": "Opening a door without checking first can let in flames or smoke suddenly — checking for heat and smoke first is safer."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-safe",
              "lines": [
                {
                  "speaker": "Mom",
                  "text": "Good thing we caught that pan in time."
                },
                {
                  "speaker": "Alex",
                  "text": "What should I do if a door ever feels hot during a fire?"
                }
              ],
              "choices": [
                {
                  "text": "Open it carefully to see what’s there.",
                  "correct": false,
                  "outcome": [
                    "Alex opens the hot door slowly, just a little.",
                    "Hot air and smoke push in through the crack.",
                    "Alex has to shut it fast, and now the room is smoky."
                  ],
                  "feedback": "A hot door means fire could be right outside — opening it isn’t safe, even carefully."
                },
                {
                  "text": "Keep it closed and find another way out, or call for help.",
                  "correct": true,
                  "feedback": "Exactly right — a hot door means keep it closed. Use another way out if there is one; if not, stay put, seal the gaps, and call for help."
                }
              ],
              "replySpeaker": "Mom"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "One more check",
              "text": "Later, Mom points to the smoke alarm on the ceiling. What should Alex do if it ever beeps loudly at home?",
              "choices": [
                {
                  "text": "Hide in the bedroom until the beeping stops.",
                  "correct": false,
                  "outcome": [
                    "Alex hides under the bed.",
                    "Mom and Dad call Alex’s name, but Alex doesn’t answer.",
                    "They can’t find Alex, and the smoke is getting closer."
                  ],
                  "feedback": "Hiding makes it hard for your family and firefighters to find you. Get out instead."
                },
                {
                  "text": "Get out of the house fast, go to the family meeting spot outside, and stay out.",
                  "correct": true,
                  "feedback": "Yes — get out, go to your meeting spot, and stay out. That way your family knows you are safe."
                },
                {
                  "text": "Go find a favorite toy first.",
                  "correct": false,
                  "outcome": [
                    "Alex looks for the toy all over the room.",
                    "The beeping keeps going, and smoke comes in.",
                    "Getting out takes much longer than it should."
                  ],
                  "feedback": "Toys can be replaced. When the alarm beeps, get out right away."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "fire-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Investigating a fire yourself",
                  "right": "Can be dangerous — it’s a grown-up’s job"
                },
                {
                  "left": "A hot door with smoke at the edges",
                  "right": "Means fire may be right outside"
                },
                {
                  "left": "Noticing smoke or a burning smell",
                  "right": "Worth telling a grown-up right away, even without an alarm"
                }
              ]
            }
          ],
          "recap": [
            "You don’t need to wait for an alarm — tell a grown-up about smoke or burning smells right away.",
            "Never investigate a fire or its source by yourself.",
            "Before opening a closed door during a fire, check if it feels hot or has smoke coming through the edges.",
            "If a door feels hot or has smoke, keep it closed and find another way out or call for help.",
            "Investigating a fire is always a grown-up’s job, not yours."
          ],
          "flashcards": [
            {
              "front": "You smell something burning in the kitchen and see a little smoke.",
              "back": "“I smell smoke! Please come now!”",
              "act": "Get a grown-up right away. Don’t check it yourself.",
              "say": true,
              "alts": [
                "You smell smoke coming from the {place}, but the alarm hasn’t gone off.",
                "You see smoke coming out of the toaster."
              ],
              "slots": {
                "place": [
                  "garage",
                  "basement",
                  "laundry room",
                  "back yard"
                ]
              }
            },
            {
              "front": "The smoke alarm is quiet, but you smell something burning.",
              "back": "“I smell smoke! Please come now!”",
              "act": "Tell a grown-up right away. You don’t need to wait for an alarm.",
              "say": true
            },
            {
              "front": "The smoke alarm wakes you up. Your bedroom door is closed.",
              "back": "“Feel the door before I open it.”",
              "act": "Touch the door with the back of your hand. If it’s hot, use another way out.",
              "say": true,
              "alts": [
                "You hear the fire alarm at {place}, and the door is closed.",
                "The alarm is going off, and you want to open the door to the hallway."
              ],
              "slots": {
                "place": [
                  "a sleepover",
                  "grandma’s house",
                  "a hotel",
                  "home"
                ]
              }
            },
            {
              "front": "You see a little smoke coming under a closed door.",
              "back": "“Feel the door before I open it.”",
              "act": "Keep it closed and use another way out.",
              "say": true
            },
            {
              "front": "The alarm is ringing. Your sister wants to grab her tablet first.",
              "back": "“Leave it! We need to get out.”",
              "act": "Leave everything and go to the meeting spot together.",
              "say": true,
              "alts": [
                "The alarm is ringing. Your friend wants to go back for {thing}.",
                {
                  "front": "You are outside after the alarm, and your cat is still inside.",
                  "act": "Don’t go back in. Tell a firefighter your cat is inside."
                }
              ],
              "slots": {
                "thing": [
                  "their shoes",
                  "their backpack",
                  "the video game",
                  "their phone"
                ]
              }
            },
            {
              "front": "You are getting out, and your favorite toy is on your bed.",
              "back": "“Leave it! We need to get out.”",
              "act": "Keep going. Toys can be replaced, and you can’t.",
              "say": true
            },
            {
              "front": "Your family is safe outside, and your parent asks you to call for help.",
              "back": "“911? There’s a fire at my house.”",
              "act": "Tell them your address and stay on the phone.",
              "say": true,
              "alts": [
                "You are at the neighbor’s house after getting out of a fire at {where}.",
                "Your family got out, and your grown-up is helping your little brother. They say, “Call 911!”"
              ],
              "slots": {
                "where": [
                  "your house",
                  "your apartment",
                  "your grandma’s house"
                ]
              }
            },
            {
              "front": "You are at your meeting spot, and no grown-up has called for help yet.",
              "back": "“911? There’s a fire at my house.”",
              "act": "Call from outside. Say your address and answer their questions.",
              "say": true
            },
            {
              "front": "Your family is making a fire escape plan.",
              "back": "“What’s our second way out?”",
              "act": "Walk both ways out with your grown-up.",
              "say": true,
              "alts": [
                "You are sleeping over at {place} for the first time.",
                "During a fire drill at home, the hallway is pretend-blocked."
              ],
              "slots": {
                "place": [
                  "your grandparents’ house",
                  "your friend’s house",
                  "a cabin",
                  "a new apartment"
                ]
              }
            },
            {
              "front": "Your family just moved into a new home.",
              "back": "“What’s our second way out?”",
              "act": "Find two ways out of every room with your family.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "fire-alert",
              "kicker": "Step 1",
              "text": "Alex is asleep at home when a smoke alarm wakes them up in the middle of the night. The bedroom door feels warm.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-alert",
              "kicker": "What should Alex do?",
              "text": "The alarm is going off and the door feels warm. What’s the safest choice?",
              "choices": [
                {
                  "text": "Open the door anyway since you need to get to the rest of the family.",
                  "correct": false,
                  "outcome": [
                    "Alex opens the warm door to go find the family.",
                    "Thick, hot smoke pours into the bedroom right away.",
                    "Alex can barely see or breathe, and the hallway Alex needed is already blocked."
                  ],
                  "feedback": "A warm door usually means fire is close on the other side — opening it could let smoke or flames rush in."
                },
                {
                  "text": "Keep the door closed, and if there’s a window that leads to safety, use it or signal for help from it; otherwise, cover the gap under the door and call 911.",
                  "correct": true,
                  "feedback": "Yes — with a warm door, staying put, sealing gaps, and calling for help (through a window or by phone) is safer than opening it."
                },
                {
                  "text": "Hide under the bed and wait quietly.",
                  "correct": false,
                  "outcome": [
                    "Alex crawls under the bed and stays very quiet.",
                    "Firefighters come through calling out, but they can’t see or hear Alex.",
                    "They have to keep searching, and every minute Alex stays hidden makes getting out harder."
                  ],
                  "feedback": "Hiding makes it much harder for firefighters to find you — it’s safer to signal for help from a window or call 911."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-alert",
              "lines": [
                {
                  "speaker": "Alex (thinking)",
                  "text": "The door feels warm… I shouldn’t open it."
                },
                {
                  "speaker": "Alex",
                  "text": "I’m calling 911 now."
                }
              ],
              "choices": [
                {
                  "text": "Open the door anyway to check.",
                  "correct": false,
                  "outcome": [
                    "Alex cracks the warm door open just to check.",
                    "Smoke rushes in, and the room fills up faster than Alex expected.",
                    "Now Alex’s safe room isn’t safe anymore, and closing the door again is hard."
                  ],
                  "feedback": "A warm door means fire may be right outside — don’t open it, even to check."
                },
                {
                  "text": "Stay put, seal the gap under the door, and call for help.",
                  "correct": true,
                  "feedback": "Yes — staying put and calling for help is exactly the safe choice with a warm door."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "fire-safe",
              "kicker": "Step 2",
              "text": "Alex calls 911, tells them the room and address, and firefighters arrive and help Alex out safely through the window.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "One more check",
              "text": "Every family should have a plan for two ways out of the house or apartment. Why does having two escape routes matter?",
              "choices": [
                {
                  "text": "Because a fire could block one path, so having a second way out gives you another option.",
                  "correct": true,
                  "feedback": "Exactly — you can’t always predict which way will be blocked, so knowing a second route matters."
                },
                {
                  "text": "Because it’s required, even though one exit is always enough.",
                  "correct": false,
                  "outcome": [
                    "Alex believes the two-exit plan is just a rule, and one door is enough.",
                    "Alex’s family only ever practices leaving through the front door.",
                    "If a fire ever blocked that door, nobody would know what to do next."
                  ],
                  "feedback": "It’s not just a rule for its own sake — a second way out is a genuine backup in case the first one is blocked."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-safe",
              "lines": [
                {
                  "speaker": "Firefighter",
                  "text": "You did everything right by staying put and calling us."
                },
                {
                  "speaker": "Alex",
                  "text": "Why do we need two ways out of our home?"
                }
              ],
              "choices": [
                {
                  "text": "Because one exit is always enough, no matter what.",
                  "correct": false,
                  "outcome": [
                    "Alex believes one exit is always enough.",
                    "Alex never learns that the bedroom window could be a second way out.",
                    "If smoke ever filled the hallway, Alex wouldn’t know the window was another way out."
                  ],
                  "feedback": "A fire could block that one exit — that’s exactly why a second way out matters."
                },
                {
                  "text": "Because a fire could block one path, so a backup route matters.",
                  "correct": true,
                  "feedback": "Exactly right — a second way out is a real backup, not just a formality."
                }
              ],
              "replySpeaker": "Firefighter"
            },
            {
              "type": "sequence",
              "illustration": "fire-safe",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "A smoke alarm woke Alex up at night, and the bedroom door felt warm.",
                "Alex kept the door closed and called 911 instead of opening it.",
                "Firefighters arrived and helped Alex out safely through the window."
              ],
              "text": "A friend later says Alex should have just hidden somewhere safe and quiet instead of calling. What should Alex remember?",
              "choices": [
                {
                  "text": "Staying as quiet and hidden as possible is the safest way to wait for firefighters.",
                  "correct": false,
                  "outcome": [
                    "Alex starts to believe hiding quietly is the best way to wait.",
                    "In a future emergency, Alex hides in a closet instead of calling or signaling.",
                    "Firefighters have no clue which room Alex is in, so finding Alex takes much longer."
                  ],
                  "feedback": "Staying hidden makes you harder to find — signaling for help is much safer."
                },
                {
                  "text": "Signaling for help from a window, or staying on the phone with 911, is what actually helps firefighters find you.",
                  "correct": true,
                  "feedback": "Exactly — being visible or reachable is what actually helps firefighters find you."
                }
              ]
            }
          ],
          "recap": [
            "If a door feels warm during a fire, don’t open it — fire may be right outside.",
            "If you’re stuck in a room, seal gaps under the door, signal from a window if possible, and call 911.",
            "Hiding makes it harder for firefighters to find you — signaling for help is safer.",
            "Know at least two ways out of your home in case one path is blocked.",
            "Being visible or reachable is what actually helps firefighters find you."
          ],
          "flashcards": [
            {
              "front": "The smoke alarm wakes you at night. Your bedroom door feels hot.",
              "back": "“I’m trapped inside. Please send help.”",
              "act": "Call 911, give your address and room, and stay on the phone.",
              "say": true,
              "alts": [
                "You are in {place}, and smoke is blocking the only way out.",
                {
                  "front": "You call 911 because you can’t get out, and they ask where you are.",
                  "act": "Give your address, floor, and room. Put a towel under the door."
                }
              ],
              "slots": {
                "place": [
                  "an upstairs bedroom",
                  "a hotel room",
                  "your friend’s apartment",
                  "the basement"
                ]
              }
            },
            {
              "front": "The hallway is full of smoke, and you have your phone with you in your room.",
              "back": "“I’m trapped inside. Please send help.”",
              "act": "Close the door, call 911, and stuff clothes under the door.",
              "say": true
            },
            {
              "front": "The alarm is going off, and the door to the hallway is hot.",
              "back": "“Hot door. I’ll use my second way out.”",
              "act": "Keep the door closed and use your window or other exit.",
              "say": true,
              "alts": [
                "The alarm is going off. At your bedroom door, {sign}.",
                "You touch your bedroom door with the back of your hand, and it feels hot."
              ],
              "slots": {
                "sign": [
                  "smoke is coming in around the edges",
                  "the doorknob feels hot",
                  "you see an orange glow underneath"
                ]
              }
            },
            {
              "front": "At a friend’s house, the fire alarm goes off and the door to the hallway feels hot.",
              "back": "“Hot door. I’ll use my second way out.”",
              "act": "Use the backup exit and go to the meeting spot.",
              "say": true
            },
            {
              "front": "You are stuck in your room and hear fire trucks outside.",
              "back": "“Up here! I’m at the window!”",
              "act": "Wave something bright and keep calling out.",
              "say": true,
              "alts": [
                "You are waiting for help in {place}, and you see firefighters below.",
                "A friend says you should hide quietly until firefighters find you."
              ],
              "slots": {
                "place": [
                  "an upstairs bedroom",
                  "a hotel room",
                  "an apartment",
                  "an office"
                ]
              }
            },
            {
              "front": "You see a firefighter’s flashlight outside your window at night.",
              "back": "“Up here! I’m at the window!”",
              "act": "Turn on a light or flashlight and wave it.",
              "say": true
            },
            {
              "front": "You are cooking, and the oil in the pan catches fire.",
              "back": "“Lid on, heat off!”",
              "act": "Slide a lid over the pan and turn off the burner. Never use water.",
              "say": true,
              "alts": [
                "You are {cooking}, and small flames start in the pan.",
                {
                  "front": "Your little brother is cooking with you, and the oil in the pan starts to flame.",
                  "act": "Keep him back, slide a lid on the pan, and turn off the burner."
                }
              ],
              "slots": {
                "cooking": [
                  "frying eggs",
                  "making grilled cheese",
                  "cooking bacon",
                  "making a stir fry"
                ]
              }
            },
            {
              "front": "A friend grabs a cup of water to throw on a grease fire.",
              "back": "“Lid on, heat off!”",
              "act": "Stop them. Cover the pan, turn off the heat, and get out and call 911 if it spreads.",
              "say": true
            },
            {
              "front": "The smoke alarm keeps chirping every minute.",
              "back": "“The smoke alarm needs a new battery.”",
              "act": "Tell an adult today so they can change it.",
              "say": true,
              "alts": [
                "At home, you notice {sign}.",
                "The smoke alarm makes a short chirp in the middle of the night."
              ],
              "slots": {
                "sign": [
                  "a smoke alarm with the battery taken out",
                  "the smoke alarm light is off",
                  "the test button doesn’t make a sound"
                ]
              }
            },
            {
              "front": "Your family tests the smoke alarms, and one doesn’t beep.",
              "back": "“The smoke alarm needs a new battery.”",
              "act": "Help an adult put in a new battery and test it again.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What should you do the moment a fire alarm rings?",
        "back": "Leave right away, calmly, without stopping for belongings."
      },
      {
        "front": "Should you run when evacuating for a fire?",
        "back": "No — walk quickly and calmly so no one gets hurt."
      },
      {
        "front": "Why should you get down low if there’s smoke?",
        "back": "Smoke rises, so the air is cleaner closer to the floor."
      },
      {
        "front": "You smell smoke but no alarm has gone off. What should you do?",
        "back": "Tell a grown-up right away — you don’t need to wait for an alarm."
      },
      {
        "front": "A door feels hot during a fire. Should you open it?",
        "back": "No — a hot door usually means fire is close on the other side."
      },
      {
        "front": "Why should every family know two ways out of their home?",
        "back": "Because a fire could block one path, so a second way out is a backup."
      }
    ],
    "video": {
      "youtubeId": "0jvgWghAagI",
      "title": "Fire safety basics",
      "checkpoints": [
        {
          "time": 25,
          "question": "The fire alarm rings during class. What should the character do?",
          "choices": [
            {
              "text": "Line up and walk outside calmly with the class.",
              "correct": true
            },
            {
              "text": "Grab their backpack first.",
              "correct": false
            }
          ]
        },
        {
          "time": 65,
          "question": "There’s smoke in the hallway. What should the character do?",
          "choices": [
            {
              "text": "Get down low and cover mouth and nose.",
              "correct": true
            },
            {
              "text": "Stand up straight and keep walking normally.",
              "correct": false
            }
          ]
        },
        {
          "time": 150,
          "question": "The class reaches the meeting spot outside. What should the character do while waiting?",
          "choices": [
            {
              "text": "Stay with the class and wait to be counted by the teacher.",
              "correct": true
            },
            {
              "text": "Wander off to see what’s happening.",
              "correct": false
            }
          ]
        },
        {
          "time": 230,
          "question": "The character hears the fire drill is over. What’s the safest thing to remember?",
          "choices": [
            {
              "text": "Treat every alarm like a real emergency until a grown-up says it’s safe.",
              "correct": true
            },
            {
              "text": "Alarms are usually just drills, so there’s no need to hurry next time.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Seguridad contra incendios",
    "tagline": "Qué hacer si hay un incendio — en casa o en la escuela.",
    "practicePrompt": "Esta semana, repasa tu plan de escape de incendios en casa con un adulto, y encuentra dos salidas de tu habitación.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "fire-alert",
              "kicker": "Paso 1",
              "text": "Alex está en clase cuando la alarma de incendios comienza a sonar de repente.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-alert",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "La alarma de incendios está sonando. ¿Qué es lo más seguro que se puede hacer?",
              "choices": [
                {
                  "text": "Detenerse a agarrar la mochila y terminar primero lo que estaba haciendo.",
                  "correct": false,
                  "outcome": [
                    "Alex se detiene a agarrar la mochila.",
                    "La clase sale sin Alex.",
                    "Alex está a solas en el salón. El maestro no encuentra a Alex."
                  ],
                  "feedback": "Cuando suena la alarma de incendios, sal de inmediato — las mochilas y el trabajo sin terminar siempre pueden esperar."
                },
                {
                  "text": "Hacer fila con calma y caminar afuera con la clase, siguiendo al maestro.",
                  "correct": true,
                  "feedback": "Sí — caminar con calma afuera con tu clase y tu maestro es exactamente la respuesta correcta."
                },
                {
                  "text": "Correr lo más rápido posible, aunque signifique empujar a otros.",
                  "correct": false,
                  "outcome": [
                    "Alex corre rápido y empuja a sus amigos.",
                    "Un amigo se tropieza y se cae.",
                    "Ahora la fila se detiene, y alguien está llorando."
                  ],
                  "feedback": "Correr o empujar puede hacer que alguien se lastime — caminar rápido pero con calma es más seguro para todos."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-alert",
              "lines": [
                {
                  "speaker": "Maestro",
                  "text": "¡Todos mantengan la calma y síganme afuera!"
                },
                {
                  "speaker": "Alex",
                  "text": "¿Debería agarrar mi mochila primero?"
                }
              ],
              "choices": [
                {
                  "text": "Sí, agárrala rápido.",
                  "correct": false,
                  "outcome": [
                    "Alex se detiene a agarrar la mochila.",
                    "El cierre se atora. Tarda mucho.",
                    "La clase ya se fue. Alex se quedó atrás."
                  ],
                  "feedback": "Las pertenencias siempre pueden esperar — sal de inmediato sin detenerte."
                },
                {
                  "text": "No, sal de inmediato sin detenerte.",
                  "correct": true,
                  "feedback": "Exacto — durante una alarma de incendios, no vale la pena detenerse por nada."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "fire-safe",
              "kicker": "Paso 2",
              "text": "Afuera, la clase de Alex se reúne en su punto de encuentro asignado, y el maestro revisa que todos estén presentes.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "Una pregunta más",
              "text": "Si hay humo en un pasillo mientras sales, ¿qué deberías hacer?",
              "choices": [
                {
                  "text": "Agacharte y cubrirte la boca y la nariz, ya que el humo sube.",
                  "correct": true,
                  "feedback": "Exactamente — el humo sube, así que quedarte cerca del piso te ayuda a respirar aire más limpio mientras sales."
                },
                {
                  "text": "Quedarte de pie y caminar normalmente por el humo.",
                  "correct": false,
                  "outcome": [
                    "Alex se queda de pie en medio del humo.",
                    "Alex respira el humo y tose.",
                    "Es difícil respirar, así que Alex tiene que parar."
                  ],
                  "feedback": "Estar de pie en medio del humo significa respirar más humo — quedarte cerca del piso es más seguro."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-safe",
              "lines": [
                {
                  "speaker": "Maestro",
                  "text": "Buen trabajo saliendo con calma — todos salieron a salvo."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Qué pasa si alguna vez me separo de la clase?"
                }
              ],
              "choices": [
                {
                  "text": "Simplemente esperar en algún lugar al azar.",
                  "correct": false,
                  "outcome": [
                    "Alex espera junto a un árbol, lejos.",
                    "El maestro cuenta. Alex no está.",
                    "Todos tienen que esperar mientras el maestro busca a Alex."
                  ],
                  "feedback": "Es más seguro ir al punto de encuentro asignado, donde un maestro o miembro del personal espera encontrarte."
                },
                {
                  "text": "Ir al punto de encuentro asignado y avisarle a un maestro o miembro del personal.",
                  "correct": true,
                  "feedback": "Sí — el punto de encuentro es justo donde debes ir para que te encuentren y sepan que estás ahí."
                }
              ],
              "replySpeaker": "Maestro"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "Una pregunta más",
              "text": "Afuera, en el punto de encuentro, Alex se acuerda de que la mochila se quedó adentro. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Quedarse afuera con la clase. Nunca volver a entrar.",
                  "correct": true,
                  "feedback": "Sí — cuando ya saliste, quédate afuera. Las cosas se pueden reemplazar; tú no."
                },
                {
                  "text": "Entrar corriendo rápido para buscarla.",
                  "correct": false,
                  "outcome": [
                    "Alex corre de vuelta a la puerta de la escuela.",
                    "El maestro cuenta a la clase. Falta Alex.",
                    "Ahora un bombero tiene que entrar a buscar a Alex."
                  ],
                  "feedback": "Nunca vuelvas a entrar durante una alarma de incendios. Quédate afuera y dile a tu maestro lo que dejaste."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "fire-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Un punto de encuentro conocido",
                  "right": "Ayuda al maestro a revisar que todos estén a salvo"
                },
                {
                  "left": "Agacharse cerca del humo",
                  "right": "Te ayuda a respirar aire más limpio"
                },
                {
                  "left": "Salir de inmediato sin detenerte",
                  "right": "La respuesta correcta cuando suena una alarma"
                }
              ]
            }
          ],
          "recap": [
            "Cuando suena la alarma de incendios, sal de inmediato — no te detengas por tus pertenencias.",
            "Camina rápido y con calma; no corras ni empujes.",
            "Ve al punto de encuentro asignado de tu clase afuera para que el maestro sepa que estás ahí.",
            "Si hay humo, agáchate y cúbrete la boca y la nariz.",
            "Un punto de encuentro conocido ayuda al maestro a revisar que todos estén a salvo."
          ],
          "flashcards": [
            {
              "front": "La alarma de humo de tu casa empieza a sonar fuerte.",
              "back": "“¡Salgo y no vuelvo a entrar!”",
              "act": "Sal de inmediato y ve al punto de reunión de tu familia.",
              "say": true,
              "alts": [
                {
                  "front": "Suena la alarma de incendios en {place}.",
                  "act": "Haz la fila y sal caminando con tu maestro."
                },
                {
                  "front": "Estás afuera después de la alarma. {thing} se quedó adentro.",
                  "act": "No regreses por eso. Nunca vuelvas a entrar."
                }
              ],
              "slots": {
                "place": [
                  "la escuela",
                  "la biblioteca",
                  "tu salón"
                ],
                "thing": [
                  "Tu osito de peluche",
                  "Tu tableta",
                  "Tu mochila",
                  "Tu cobija"
                ]
              }
            },
            {
              "front": "Suena la alarma de incendios mientras juegas con tus juguetes.",
              "back": "“¡Salgo y no vuelvo a entrar!”",
              "act": "Deja los juguetes y sal de inmediato.",
              "say": true
            },
            {
              "front": "Hay humo en el pasillo mientras sales.",
              "back": "“¡Humo! Me agacho y gateo.”",
              "act": "Gatea con las manos y las rodillas hasta la salida.",
              "say": true,
              "alts": [
                "Ves humo cerca {spot} mientras sales.",
                "Está entrando humo gris a tu cuarto, arriba, cerca del techo."
              ],
              "slots": {
                "spot": [
                  "de las escaleras",
                  "de la puerta",
                  "del techo",
                  "de la cocina"
                ]
              }
            },
            {
              "front": "La alarma está sonando, y cuesta trabajo ver por el humo.",
              "back": "“¡Humo! Me agacho y gateo.”",
              "act": "Agáchate debajo del humo y sal gateando.",
              "say": true
            },
            {
              "front": "Se te prende fuego la ropa.",
              "back": "“¡Detente, tírate y rueda!”",
              "act": "Detente, tírate al suelo, tápate la cara y rueda hasta que se apague.",
              "say": true,
              "alts": [
                "Una chispa cae en {part} y empieza a quemarse.",
                {
                  "front": "A tu amigo se le prende fuego la camisa.",
                  "act": "Grítaselo a tu amigo y luego busca rápido a un adulto."
                }
              ],
              "slots": {
                "part": [
                  "tu manga",
                  "tu pantalón",
                  "tu camisa"
                ]
              }
            },
            {
              "front": "Tu manga se acerca mucho a una vela y se prende.",
              "back": "“¡Detente, tírate y rueda!”",
              "act": "No corras. Detente, tírate al suelo, tápate la cara y rueda.",
              "say": true
            },
            {
              "front": "Encuentras unos cerillos en la mesa.",
              "back": "“Los cerillos son para adultos.”",
              "act": "No toques nada. Avísale a un adulto de inmediato.",
              "say": true,
              "alts": [
                "Encuentras un encendedor {where}.",
                "Tu amigo quiere jugar con cerillos."
              ],
              "slots": {
                "where": [
                  "en el piso",
                  "en un cajón",
                  "en el sillón",
                  "en el parque"
                ]
              }
            },
            {
              "front": "Tu primo mayor te dice: “¿Quieres prender esta vela?”",
              "back": "“Los cerillos son para adultos.”",
              "act": "Dile que no y avísale a un adulto.",
              "say": true
            },
            {
              "front": "Un bombero con una máscara grande entra al cuarto lleno de humo.",
              "back": "“¡Aquí estoy! ¡Ayúdeme!”",
              "act": "Ve hacia el bombero. No te escondas.",
              "say": true,
              "alts": [
                "Oyes a un bombero que grita: “{call}”",
                "Un bombero con máscara, que respira haciendo mucho ruido, camina hacia ti."
              ],
              "slots": {
                "call": [
                  "¿Hay alguien aquí?",
                  "¡Bomberos! ¡Contesten!",
                  "¿Alguien me oye?"
                ]
              }
            },
            {
              "front": "Oyes a un bombero en tu ventana.",
              "back": "“¡Aquí estoy! ¡Ayúdeme!”",
              "act": "Ve a la ventana y mueve los brazos para que te vea.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "fire-alert",
              "kicker": "Paso 1",
              "text": "En casa, Alex huele algo quemándose en la cocina y ve un poco de humo, pero la alarma de humo todavía no ha sonado.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-alert",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Hay humo pero ninguna alarma todavía. ¿Cuál es el primer paso más seguro?",
              "choices": [
                {
                  "text": "Esperar a que suene la alarma antes de hacer algo.",
                  "correct": false,
                  "outcome": [
                    "Alex se sienta y espera a que suene la alarma.",
                    "El humo en la cocina se pone cada vez más espeso.",
                    "Cuando por fin suena la alarma, el problema es más grande y difícil de arreglar."
                  ],
                  "feedback": "No necesitas esperar a que suene una alarma — si notas humo o un olor a quemado, avísale a un adulto de inmediato."
                },
                {
                  "text": "Avisarle a un adulto de inmediato sobre el humo y el olor.",
                  "correct": true,
                  "feedback": "Correcto — notar el humo por tu cuenta y avisarle a un adulto de inmediato es igual de importante que reaccionar a una alarma. Si ves fuego o mucho humo, primero sal y grita “¡Fuego!”"
                },
                {
                  "text": "Abrir el horno o revisar la estufa para ver qué está pasando.",
                  "correct": false,
                  "outcome": [
                    "Alex abre el horno para mirar adentro.",
                    "Una bocanada de humo caliente le da a Alex en la cara.",
                    "Alex tose y salta hacia atrás, y todavía ningún adulto lo sabe."
                  ],
                  "feedback": "Investigar por tu cuenta de dónde viene el humo no es seguro — deja que un adulto lo revise."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-alert",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "¡Huelo algo quemándose!"
                },
                {
                  "speaker": "Mamá",
                  "text": "Gracias por decírmelo de inmediato. Revisemos tú y yo."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber revisado la estufa sin ayuda primero.",
                  "correct": false,
                  "outcome": [
                    "Alex piensa: “La próxima vez, debería revisar la estufa por mi cuenta.”",
                    "La próxima vez, Alex se acerca a la sartén caliente sin un adulto.",
                    "La mano de Alex queda cerca del calor, sin ningún adulto para ayudar."
                  ],
                  "feedback": "Revisarla sin un adulto no es seguro — avisarle a un adulto de inmediato fue lo correcto."
                },
                {
                  "text": "Avisarle a un adulto de inmediato fue lo correcto.",
                  "correct": true,
                  "feedback": "Sí — eso es exactamente lo correcto, cada vez que notes humo u olor a quemado."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "fire-safe",
              "kicker": "Paso 2",
              "text": "Mamá encuentra una sartén que se sobrecalentó, apaga la estufa y abre una ventana para que salga el humo.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "Una pregunta más",
              "text": "Si alguna vez no puedes salir de una habitación con la puerta cerrada durante un incendio, ¿qué deberías revisar antes de abrirla?",
              "choices": [
                {
                  "text": "Tocar la puerta con el dorso de la mano para ver si está caliente, y buscar humo saliendo por las rendijas, antes de abrirla.",
                  "correct": true,
                  "feedback": "Sí — una puerta caliente o humo saliendo por los bordes significa que el fuego podría estar justo afuera, así que la mantendrías cerrada y buscarías otra salida o pedirías ayuda."
                },
                {
                  "text": "Simplemente abrirla rápido para ver qué hay del otro lado.",
                  "correct": false,
                  "outcome": [
                    "Alex abre la puerta rápido sin revisar.",
                    "El humo entra a la habitación de golpe.",
                    "Ahora la habitación está llena de humo, y es difícil ver la salida."
                  ],
                  "feedback": "Abrir una puerta sin revisar primero puede dejar entrar llamas o humo de repente — revisar el calor y el humo primero es más seguro."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-safe",
              "lines": [
                {
                  "speaker": "Mamá",
                  "text": "Qué bueno que nos dimos cuenta a tiempo de lo de la sartén."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Qué debería hacer si una puerta se siente caliente durante un incendio?"
                }
              ],
              "choices": [
                {
                  "text": "Abrirla con cuidado para ver qué hay.",
                  "correct": false,
                  "outcome": [
                    "Alex abre la puerta caliente despacio, solo un poquito.",
                    "Aire caliente y humo entran por la rendija.",
                    "Alex tiene que cerrarla rápido, y ahora hay humo en la habitación."
                  ],
                  "feedback": "Una puerta caliente significa que el fuego podría estar justo afuera — abrirla no es seguro, ni siquiera con cuidado."
                },
                {
                  "text": "Mantenerla cerrada y buscar otra salida, o pedir ayuda.",
                  "correct": true,
                  "feedback": "¡Así es! Una puerta caliente significa mantenerla cerrada. Usa otra salida si la hay; si no, quédate en el cuarto, sella las rendijas y pide ayuda."
                }
              ],
              "replySpeaker": "Mamá"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "Una pregunta más",
              "text": "Más tarde, mamá señala la alarma de humo en el techo. ¿Qué debería hacer Alex si alguna vez suena fuerte en casa?",
              "choices": [
                {
                  "text": "Esconderse en el cuarto hasta que deje de sonar.",
                  "correct": false,
                  "outcome": [
                    "Alex se esconde debajo de la cama.",
                    "Mamá y papá llaman a Alex, pero Alex no contesta.",
                    "No encuentran a Alex, y el humo se acerca."
                  ],
                  "feedback": "Si te escondes, a tu familia y a los bomberos les cuesta encontrarte. Mejor sal."
                },
                {
                  "text": "Salir rápido de la casa, ir al punto de encuentro de la familia afuera y quedarse afuera.",
                  "correct": true,
                  "feedback": "Sí — sal, ve a tu punto de encuentro y quédate afuera. Así tu familia sabe que estás a salvo."
                },
                {
                  "text": "Ir a buscar primero un juguete favorito.",
                  "correct": false,
                  "outcome": [
                    "Alex busca el juguete por todo el cuarto.",
                    "La alarma sigue sonando, y entra humo.",
                    "Salir tarda mucho más de lo que debería."
                  ],
                  "feedback": "Los juguetes se pueden reemplazar. Cuando suene la alarma, sal de inmediato."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "fire-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Investigar un incendio por tu cuenta",
                  "right": "Puede ser peligroso — es trabajo de un adulto"
                },
                {
                  "left": "Una puerta caliente con humo por los bordes",
                  "right": "Significa que el fuego podría estar justo afuera"
                },
                {
                  "left": "Notar humo u olor a quemado",
                  "right": "Vale la pena avisarle a un adulto de inmediato, aunque no haya sonado ninguna alarma"
                }
              ]
            }
          ],
          "recap": [
            "No necesitas esperar a que suene una alarma — avísale a un adulto sobre humo u olores a quemado de inmediato.",
            "Nunca investigues un incendio o su origen por tu cuenta.",
            "Antes de abrir una puerta cerrada durante un incendio, revisa si está caliente o si sale humo por los bordes.",
            "Si una puerta está caliente o tiene humo, mantenla cerrada y busca otra salida o llama al 911.",
            "Investigar un incendio siempre es trabajo de un adulto, no tuyo."
          ],
          "flashcards": [
            {
              "front": "Hueles algo quemándose en la cocina y ves un poco de humo.",
              "back": "“¡Huele a humo! ¡Ven ahora, por favor!”",
              "act": "Busca a un adulto de inmediato. No lo revises tú.",
              "say": true,
              "alts": [
                "Hueles humo que viene {place}, pero la alarma no ha sonado.",
                "Ves humo saliendo del tostador."
              ],
              "slots": {
                "place": [
                  "de la cochera",
                  "del sótano",
                  "del cuarto de lavado",
                  "del patio de atrás"
                ]
              }
            },
            {
              "front": "La alarma de humo no suena, pero hueles algo quemándose.",
              "back": "“¡Huele a humo! ¡Ven ahora, por favor!”",
              "act": "Avísale a un adulto de inmediato. No tienes que esperar a que suene la alarma.",
              "say": true
            },
            {
              "front": "La alarma de humo te despierta. La puerta de tu cuarto está cerrada.",
              "back": "“Toco la puerta antes de abrirla.”",
              "act": "Toca la puerta con el dorso de la mano. Si está caliente, usa otra salida.",
              "say": true,
              "alts": [
                "Oyes la alarma de incendios en {place}, y la puerta está cerrada.",
                "La alarma está sonando, y quieres abrir la puerta del pasillo."
              ],
              "slots": {
                "place": [
                  "una pijamada",
                  "la casa de tu abuela",
                  "un hotel",
                  "tu casa"
                ]
              }
            },
            {
              "front": "Ves que entra un poco de humo por debajo de una puerta cerrada.",
              "back": "“Toco la puerta antes de abrirla.”",
              "act": "Déjala cerrada y usa otra salida.",
              "say": true
            },
            {
              "front": "Suena la alarma. Tu hermana quiere agarrar su tableta primero.",
              "back": "“¡Déjalo! Tenemos que salir.”",
              "act": "Dejen todo y vayan juntos al punto de reunión.",
              "say": true,
              "alts": [
                "Suena la alarma. Tu amigo quiere regresar por {thing}.",
                {
                  "front": "Estás afuera después de la alarma, y tu gato sigue adentro.",
                  "act": "No vuelvas a entrar. Dile a un bombero que tu gato está adentro."
                }
              ],
              "slots": {
                "thing": [
                  "sus zapatos",
                  "su mochila",
                  "el videojuego",
                  "su teléfono"
                ]
              }
            },
            {
              "front": "Vas saliendo, y tu juguete favorito está en tu cama.",
              "back": "“¡Déjalo! Tenemos que salir.”",
              "act": "Sigue caminando. Un juguete se puede reemplazar, y tú no.",
              "say": true
            },
            {
              "front": "Tu familia ya está a salvo afuera, y tu mamá te pide que llames para pedir ayuda.",
              "back": "“¿911? Hay un incendio en mi casa.”",
              "act": "Diles tu dirección y no cuelgues.",
              "say": true,
              "alts": [
                "Estás en la casa del vecino después de salir de un incendio en {where}.",
                "Tu familia ya salió, y tu papá está ayudando a tu hermanito. Te dice: “¡Llama al 911!”"
              ],
              "slots": {
                "where": [
                  "tu casa",
                  "tu departamento",
                  "la casa de tu abuela"
                ]
              }
            },
            {
              "front": "Estás en el punto de reunión, y ningún adulto ha llamado para pedir ayuda.",
              "back": "“¿911? Hay un incendio en mi casa.”",
              "act": "Llama desde afuera. Di tu dirección y contesta sus preguntas.",
              "say": true
            },
            {
              "front": "Tu familia está haciendo un plan para escapar de un incendio.",
              "back": "“¿Cuál es nuestra segunda salida?”",
              "act": "Recorre las dos salidas con tu mamá o tu papá.",
              "say": true,
              "alts": [
                "Te vas a quedar a dormir en {place} por primera vez.",
                "En un simulacro de incendio en casa, hacen como que el pasillo está bloqueado."
              ],
              "slots": {
                "place": [
                  "la casa de tus abuelos",
                  "la casa de tu amigo",
                  "una cabaña",
                  "un departamento nuevo"
                ]
              }
            },
            {
              "front": "Tu familia se acaba de mudar a una casa nueva.",
              "back": "“¿Cuál es nuestra segunda salida?”",
              "act": "Busquen en familia dos salidas de cada cuarto.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "fire-alert",
              "kicker": "Paso 1",
              "text": "Alex duerme en casa cuando, en medio de la noche, una alarma de humo suena y despierta a Alex. La puerta de la habitación se siente caliente.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-alert",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "La alarma está sonando y la puerta se siente caliente. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Abrir la puerta de todas formas porque necesita llegar al resto de la familia.",
                  "correct": false,
                  "outcome": [
                    "Alex abre la puerta caliente para ir a buscar a su familia.",
                    "Humo espeso y caliente entra a la habitación de inmediato.",
                    "Alex casi no puede ver ni respirar, y el pasillo que necesitaba ya está bloqueado."
                  ],
                  "feedback": "Una puerta caliente generalmente significa que el fuego está cerca del otro lado — abrirla podría dejar entrar humo o llamas de golpe."
                },
                {
                  "text": "Mantener la puerta cerrada, y si hay una ventana que lleve a un lugar seguro, usarla o pedir ayuda desde ahí; si no, cubrir la rendija bajo la puerta y llamar al 911.",
                  "correct": true,
                  "feedback": "Sí — con una puerta caliente, quedarte, sellar las rendijas, y pedir ayuda (por una ventana o por teléfono) es más seguro que abrirla."
                },
                {
                  "text": "Esconderse debajo de la cama y esperar en silencio.",
                  "correct": false,
                  "outcome": [
                    "Alex se mete debajo de la cama y no hace ningún ruido.",
                    "Los bomberos entran llamando, pero no pueden ver ni oír a Alex.",
                    "Tienen que seguir buscando, y cada minuto debajo de la cama hace más difícil salir."
                  ],
                  "feedback": "Esconderte hace que sea mucho más difícil que los bomberos te encuentren — es más seguro pedir ayuda desde una ventana o llamar al 911."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-alert",
              "lines": [
                {
                  "speaker": "Alex (pensando)",
                  "text": "La puerta se siente caliente… no debería abrirla."
                },
                {
                  "speaker": "Alex",
                  "text": "Voy a llamar al 911 ahora."
                }
              ],
              "choices": [
                {
                  "text": "Abrir la puerta de todas formas para revisar.",
                  "correct": false,
                  "outcome": [
                    "Alex abre un poquito la puerta caliente solo para revisar.",
                    "El humo entra, y la habitación se llena más rápido de lo que Alex esperaba.",
                    "Ahora su habitación segura ya no es segura, y volver a cerrar la puerta es difícil."
                  ],
                  "feedback": "Una puerta caliente significa que el fuego podría estar justo afuera — no la abras, ni siquiera para revisar."
                },
                {
                  "text": "Quedarse, sellar la rendija bajo la puerta, y pedir ayuda.",
                  "correct": true,
                  "feedback": "Sí — quedarse y pedir ayuda es exactamente la opción segura con una puerta caliente."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "fire-safe",
              "kicker": "Paso 2",
              "text": "Alex llama al 911, les dice la habitación y la dirección, y los bomberos llegan y ayudan a Alex a salir con seguridad por la ventana.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fire-safe",
              "kicker": "Una pregunta más",
              "text": "Cada familia debería tener un plan para dos salidas de la casa o el apartamento. ¿Por qué importa tener dos rutas de escape?",
              "choices": [
                {
                  "text": "Porque un incendio podría bloquear un camino, así que tener una segunda salida te da otra opción.",
                  "correct": true,
                  "feedback": "Exactamente — no siempre se puede predecir qué camino estará bloqueado, así que saber una segunda ruta importa."
                },
                {
                  "text": "Porque es una regla obligatoria, aunque una salida siempre sea suficiente.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que el plan de dos salidas es solo una regla, y que una puerta es suficiente.",
                    "La familia de Alex solo practica salir por la puerta principal.",
                    "Si un incendio bloqueara esa puerta, nadie sabría qué hacer después."
                  ],
                  "feedback": "No es solo una regla por sí misma — una segunda salida es un respaldo real en caso de que la primera esté bloqueada."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fire-safe",
              "lines": [
                {
                  "speaker": "Bombero",
                  "text": "Hiciste todo bien al quedarte y llamarnos."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Por qué necesitamos dos salidas de nuestra casa?"
                }
              ],
              "choices": [
                {
                  "text": "Porque una salida siempre es suficiente, pase lo que pase.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que una salida siempre es suficiente.",
                    "Alex nunca aprende que la ventana de su habitación podría ser una segunda salida.",
                    "Si el humo llenara el pasillo, Alex no sabría que la ventana es otra salida."
                  ],
                  "feedback": "Un incendio podría bloquear esa única salida — por eso importa una segunda ruta."
                },
                {
                  "text": "Porque un incendio podría bloquear un camino, así que una ruta de respaldo importa.",
                  "correct": true,
                  "feedback": "¡Así es! Una segunda salida es un respaldo real, no solo una formalidad."
                }
              ],
              "replySpeaker": "Bombero"
            },
            {
              "type": "sequence",
              "illustration": "fire-safe",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Una alarma de humo despertó a Alex en medio de la noche, y la puerta de la habitación se sentía caliente.",
                "Alex mantuvo la puerta cerrada y llamó al 911 en vez de abrirla.",
                "Los bomberos llegaron y ayudaron a Alex a salir con seguridad por la ventana."
              ],
              "text": "Un amigo después dice que Alex debería haberse escondido en algún lugar seguro y silencioso en vez de llamar. ¿Qué debería recordar Alex?",
              "choices": [
                {
                  "text": "No hacer ruido y esconderse bien es la forma más segura de esperar a los bomberos.",
                  "correct": false,
                  "outcome": [
                    "Alex empieza a creer que esconderse en silencio es la mejor forma de esperar.",
                    "En una emergencia futura, Alex se esconde en un clóset en vez de llamar o pedir ayuda.",
                    "Los bomberos no saben en qué cuarto está Alex, así que encontrar a Alex tarda mucho más."
                  ],
                  "feedback": "Esconderte hace que sea más difícil encontrarte — pedir ayuda es mucho más seguro."
                },
                {
                  "text": "Pedir ayuda desde una ventana, o quedarte al teléfono con el 911, es lo que realmente ayuda a los bomberos a encontrarte.",
                  "correct": true,
                  "feedback": "Exactamente — que te vean o puedan comunicarse contigo es lo que realmente ayuda a los bomberos a encontrarte."
                }
              ]
            }
          ],
          "recap": [
            "Si una puerta se siente caliente durante un incendio, no la abras — el fuego podría estar justo afuera.",
            "Si no puedes salir de una habitación, sella las rendijas bajo la puerta, pide ayuda desde una ventana si es posible, y llama al 911.",
            "Esconderse hace más difícil que los bomberos te encuentren — pedir ayuda es más seguro.",
            "Conoce al menos dos salidas de tu casa en caso de que un camino esté bloqueado.",
            "Que te vean o puedan comunicarse contigo es lo que realmente ayuda a los bomberos a encontrarte."
          ],
          "flashcards": [
            {
              "front": "La alarma de humo te despierta en la noche. La puerta de tu cuarto se siente caliente.",
              "back": "“No puedo salir. Manden ayuda, por favor.”",
              "act": "Llama al 911, da tu dirección y en qué cuarto estás, y no cuelgues.",
              "say": true,
              "alts": [
                "Estás en {place}, y el humo bloquea la única salida.",
                {
                  "front": "Llamas al 911 porque no puedes salir, y te preguntan dónde estás.",
                  "act": "Da tu dirección, el piso y el cuarto. Pon una toalla debajo de la puerta."
                }
              ],
              "slots": {
                "place": [
                  "un cuarto del segundo piso",
                  "un cuarto de hotel",
                  "el departamento de tu amigo",
                  "el sótano"
                ]
              }
            },
            {
              "front": "El pasillo está lleno de humo, y tienes tu teléfono contigo en tu cuarto.",
              "back": "“No puedo salir. Manden ayuda, por favor.”",
              "act": "Cierra la puerta, llama al 911 y tapa la rendija de abajo con ropa.",
              "say": true
            },
            {
              "front": "La alarma está sonando, y la puerta del pasillo está caliente.",
              "back": "“Puerta caliente. Uso mi segunda salida.”",
              "act": "Deja la puerta cerrada y usa la ventana u otra salida.",
              "say": true,
              "alts": [
                "Suena la alarma. En la puerta de tu cuarto, {sign}.",
                "Tocas la puerta de tu cuarto con el dorso de la mano, y se siente caliente."
              ],
              "slots": {
                "sign": [
                  "entra humo por las orillas",
                  "la perilla se siente caliente",
                  "ves un brillo anaranjado por debajo"
                ]
              }
            },
            {
              "front": "En casa de un amigo, suena la alarma y la puerta del pasillo se siente caliente.",
              "back": "“Puerta caliente. Uso mi segunda salida.”",
              "act": "Usa la salida de respaldo y ve al punto de reunión.",
              "say": true
            },
            {
              "front": "No puedes salir de tu cuarto y oyes los camiones de bomberos afuera.",
              "back": "“¡Aquí arriba! ¡Estoy en la ventana!”",
              "act": "Mueve algo de color brillante y sigue gritando.",
              "say": true,
              "alts": [
                "Estás esperando ayuda en {place}, y ves bomberos abajo.",
                "Un amigo dice que deberías esconderte sin hacer ruido hasta que te encuentren los bomberos."
              ],
              "slots": {
                "place": [
                  "un cuarto del segundo piso",
                  "un cuarto de hotel",
                  "un departamento",
                  "una oficina"
                ]
              }
            },
            {
              "front": "Ves la linterna de un bombero afuera de tu ventana en la noche.",
              "back": "“¡Aquí arriba! ¡Estoy en la ventana!”",
              "act": "Prende una luz o una linterna y muévela.",
              "say": true
            },
            {
              "front": "Estás cocinando, y el aceite del sartén se prende.",
              "back": "“¡Le pongo la tapa y apago la estufa!”",
              "act": "Pon una tapa sobre el sartén y apaga la estufa. Nunca uses agua.",
              "say": true,
              "alts": [
                "Estás {cooking}, y salen llamas pequeñas del sartén.",
                {
                  "front": "Tu hermanito está cocinando contigo, y el aceite del sartén empieza a echar llamas.",
                  "act": "Mantenlo lejos, pon una tapa sobre el sartén y apaga la estufa."
                }
              ],
              "slots": {
                "cooking": [
                  "friendo huevos",
                  "haciendo un sándwich de queso",
                  "cocinando tocino",
                  "salteando verduras"
                ]
              }
            },
            {
              "front": "Un amigo agarra un vaso de agua para echárselo a un sartén con aceite en llamas.",
              "back": "“¡Le pongo la tapa y apago la estufa!”",
              "act": "Detenlo. Tapa el sartén, apaga la estufa, y si el fuego crece, salgan y llamen al 911.",
              "say": true
            },
            {
              "front": "La alarma de humo sigue pitando cada minuto.",
              "back": "“La alarma de humo necesita pila nueva.”",
              "act": "Avísale hoy a un adulto para que la cambie.",
              "say": true,
              "alts": [
                "En tu casa notas que {sign}.",
                "La alarma de humo hace un pitido corto a media noche."
              ],
              "slots": {
                "sign": [
                  "a una alarma de humo le quitaron la pila",
                  "la luz de la alarma de humo está apagada",
                  "el botón de prueba no hace ningún sonido"
                ]
              }
            },
            {
              "front": "Tu familia prueba las alarmas de humo, y una no suena.",
              "back": "“La alarma de humo necesita pila nueva.”",
              "act": "Ayuda a un adulto a ponerle una pila nueva y vuelvan a probarla.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "¿Qué debes hacer en el momento en que suena una alarma de incendios?",
        "back": "Salir de inmediato, con calma, sin detenerte por tus pertenencias."
      },
      {
        "front": "¿Deberías correr al evacuar por un incendio?",
        "back": "No — camina rápido y con calma para que nadie se lastime."
      },
      {
        "front": "¿Por qué deberías agacharte si hay humo?",
        "back": "El humo sube, así que el aire es más limpio cerca del piso."
      },
      {
        "front": "Hueles humo pero ninguna alarma ha sonado. ¿Qué debes hacer?",
        "back": "Avisarle a un adulto de inmediato — no necesitas esperar a que suene una alarma."
      },
      {
        "front": "Una puerta se siente caliente durante un incendio. ¿Deberías abrirla?",
        "back": "No — una puerta caliente generalmente significa que el fuego está cerca del otro lado."
      },
      {
        "front": "¿Por qué debería cada familia conocer dos salidas de su casa?",
        "back": "Porque un incendio podría bloquear un camino, así que una segunda salida es un respaldo."
      }
    ],
    "video": {
      "youtubeId": "0jvgWghAagI",
      "title": "Lo básico sobre seguridad contra incendios",
      "checkpoints": [
        {
          "time": 25,
          "question": "La alarma de incendios suena durante la clase. ¿Qué debería hacer el personaje?",
          "choices": [
            {
              "text": "Hacer fila y caminar afuera con calma con la clase.",
              "correct": true
            },
            {
              "text": "Agarrar su mochila primero.",
              "correct": false
            }
          ]
        },
        {
          "time": 65,
          "question": "Hay humo en el pasillo. ¿Qué debería hacer el personaje?",
          "choices": [
            {
              "text": "Agacharse y cubrirse la boca y la nariz.",
              "correct": true
            },
            {
              "text": "Pararse derecho y seguir caminando normalmente.",
              "correct": false
            }
          ]
        },
        {
          "time": 150,
          "question": "La clase llega al punto de encuentro afuera. ¿Qué debería hacer el personaje mientras espera?",
          "choices": [
            {
              "text": "Quedarse con la clase y esperar a que el maestro pase lista.",
              "correct": true
            },
            {
              "text": "Alejarse para ver qué está pasando.",
              "correct": false
            }
          ]
        },
        {
          "time": 230,
          "question": "El personaje escucha que el simulacro terminó. ¿Qué es lo más seguro que debe recordar?",
          "choices": [
            {
              "text": "Tratar cada alarma como una emergencia real hasta que un adulto diga que es seguro.",
              "correct": true
            },
            {
              "text": "Las alarmas casi siempre son simulacros, así que no hay que apurarse la próxima vez.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
