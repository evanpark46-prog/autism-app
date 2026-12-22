/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['home-safety'] = {
  "en": {
    "title": "Staying Safe at Home",
    "tagline": "Simple rules for being safe when you’re at home.",
    "practicePrompt": "This week, walk through your home with a grown-up and find one thing to make safer.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "home-alone",
              "kicker": "Step 1",
              "text": "Alex is home and hears the doorbell ring. Through the window, Alex sees someone unfamiliar standing outside.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-alone",
              "kicker": "What should Alex do?",
              "text": "Someone Alex doesn’t know is at the door. What’s the safest choice?",
              "choices": [
                {
                  "text": "Open the door to see who it is.",
                  "correct": false,
                  "outcome": [
                    "Alex opens the door.",
                    "The person steps closer and asks questions.",
                    "No grown-up knows the door is open."
                  ],
                  "feedback": "Opening the door to someone unfamiliar isn’t safe — it’s better to not open it and get a grown-up."
                },
                {
                  "text": "Don’t open the door, and get a grown-up right away.",
                  "correct": true,
                  "feedback": "Yes! Not opening the door and getting a grown-up is exactly the safe choice."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-safe",
              "lines": [
                {
                  "speaker": "Grown-up",
                  "text": "Good thing you didn’t open the door."
                },
                {
                  "speaker": "Alex",
                  "text": "Should I have opened the door a little to see who it was?"
                }
              ],
              "choices": [
                {
                  "text": "Alex should have opened the door to see who it was.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks, “Next time, I will open the door.”",
                    "Next time, Alex opens it for someone new.",
                    "The person is right there, and no grown-up knows."
                  ],
                  "feedback": "Opening the door isn’t safe — not opening it was the right call."
                },
                {
                  "text": "Not opening the door and getting a grown-up was exactly right.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly the safe response."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "home-safe",
              "kicker": "Step 2",
              "text": "Alex’s grown-up checks and handles the door. Alex stays safely inside.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-safe",
              "kicker": "One more check",
              "text": "Is it okay to run around wildly near stairs, or in the kitchen while someone is cooking?",
              "choices": [
                {
                  "text": "No — it’s safer to walk carefully in those spots.",
                  "correct": true,
                  "feedback": "Exactly right — walking carefully near stairs or a hot stove helps prevent falls and accidents."
                },
                {
                  "text": "Yes, running is fine anywhere in the house.",
                  "correct": false,
                  "outcome": [
                    "Alex runs fast in the kitchen.",
                    "Alex bumps into the grown-up by the hot stove.",
                    "The hot pot almost spills. Everyone is startled."
                  ],
                  "feedback": "Running near stairs or a hot stove can lead to falls or burns — walking carefully in those spots is safer."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-safe",
              "lines": [
                {
                  "speaker": "Sibling",
                  "text": "Race you to the stairs!"
                },
                {
                  "speaker": "Alex",
                  "text": "Let’s walk carefully instead, especially near the stairs."
                }
              ],
              "choices": [
                {
                  "text": "Running is fine anywhere in the house, even near stairs.",
                  "correct": false,
                  "outcome": [
                    "Alex races to the stairs.",
                    "Alex’s foot slips on a step.",
                    "Alex falls down and scrapes a knee."
                  ],
                  "feedback": "Running near stairs can lead to falls — walking carefully was safer."
                },
                {
                  "text": "Walking carefully near stairs was the safer choice.",
                  "correct": true,
                  "feedback": "Yes — walking carefully near stairs is exactly the safer choice."
                }
              ]
            },
            {
              "type": "decision",
              "illustration": "home-alone",
              "kicker": "One more check",
              "text": "Later, the doorbell rings again. A voice says, “I have a package for you. Open the door!” The grown-up is in the backyard. What should Alex do?",
              "choices": [
                {
                  "text": "Open the door to take the package.",
                  "correct": false,
                  "outcome": [
                    "Alex opens the door.",
                    "A person Alex does not know is standing right there.",
                    "The grown-up has to come running from the backyard."
                  ],
                  "feedback": "Even when someone says they have a package, keep the door closed and get a grown-up."
                },
                {
                  "text": "Keep the door closed, and go get the grown-up.",
                  "correct": true,
                  "feedback": "Yes — a package can wait. Keep the door closed and let a grown-up handle it."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "home-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Stairs",
                  "right": "A spot where falls are a real risk"
                },
                {
                  "left": "A hot stove",
                  "right": "A spot where burns are a real risk"
                },
                {
                  "left": "Walking carefully",
                  "right": "The safest way to move near stairs or a stove"
                }
              ]
            }
          ],
          "recap": [
            "Don’t open the door to someone you don’t know — get a grown-up.",
            "Walk, don’t run, near stairs or where someone is cooking.",
            "Home is usually safe, but a few careful habits keep it that way.",
            "Always get a grown-up for anything unexpected.",
            "Stairs and stoves carry specific real risks — that’s why extra care matters there."
          ],
          "flashcards": [
            {
              "front": "The doorbell rings. You see someone you don’t know outside.",
              "back": "“Someone is at the door!”",
              "act": "Don’t open the door. Go get your grown-up.",
              "say": true,
              "alts": [
                "Someone you don’t know knocks and says, “{line}”",
                "You hear a knock. You don’t know who it is."
              ],
              "slots": {
                "line": [
                  "I have a package for you.",
                  "Can you open the door?",
                  "I’m here to fix something."
                ]
              }
            },
            {
              "front": "A delivery person rings the bell and waits at the door.",
              "back": "“Someone is at the door!”",
              "act": "Stay inside. Tell your grown-up.",
              "say": true
            },
            {
              "front": "You find pills on the floor.",
              "back": "“Don’t touch. Tell a grown-up!”",
              "act": "Leave them there. Go get your grown-up.",
              "say": true,
              "alts": [
                {
                  "front": "You find {thing} {where}.",
                  "act": "Don’t pick anything up. Go get your grown-up."
                },
                {
                  "front": "You see a gun in a drawer.",
                  "act": "Don’t touch it. Leave the room and tell a grown-up."
                }
              ],
              "slots": {
                "thing": [
                  "a lighter",
                  "matches",
                  "a bottle of medicine",
                  "a spray bottle of cleaner"
                ],
                "where": [
                  "on the floor",
                  "under the couch"
                ]
              }
            },
            {
              "front": "You see a bottle under the sink. It smells strong.",
              "back": "“Don’t touch. Tell a grown-up!”",
              "act": "Close the cabinet and get a grown-up.",
              "say": true
            },
            {
              "front": "You want to race down the stairs.",
              "back": "“Walk, don’t run.”",
              "act": "Hold the rail and walk.",
              "say": true,
              "alts": [
                {
                  "front": "You are near {place}, and you want to run.",
                  "act": "Slow down and walk carefully."
                },
                {
                  "front": "Your toy fell to the bottom of the stairs.",
                  "act": "Walk down slowly and hold the rail."
                }
              ],
              "slots": {
                "place": [
                  "the stairs",
                  "the hot stove",
                  "someone who is cooking"
                ]
              }
            },
            {
              "front": "Mom is cooking at the stove. You want to run to the kitchen to see.",
              "back": "“Walk, don’t run.”",
              "act": "Walk slowly and stay back from the stove.",
              "say": true
            },
            {
              "front": "A pot is bubbling on the stove.",
              "back": "“Hot! Stay back.”",
              "act": "Stay back. Let a grown-up handle it.",
              "say": true,
              "alts": [
                "You see {thing}."
              ],
              "slots": {
                "thing": [
                  "the oven door open",
                  "steam coming from a pot",
                  "a hot iron on the table",
                  "a candle burning"
                ]
              }
            },
            {
              "front": "Dad just took cookies out of the oven. The pan is on the counter.",
              "back": "“Hot! Stay back.”",
              "act": "Don’t touch the pan. Wait for Dad.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "home-alone",
              "kicker": "Step 1",
              "text": "While home with an older sibling, Alex notices the sibling is about to try cooking something on the stove without a parent knowing.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-alone",
              "kicker": "What should Alex do?",
              "text": "This involves the stove and no parent knowing. What’s the safest choice?",
              "choices": [
                {
                  "text": "Say nothing since it’s the sibling’s choice.",
                  "correct": false,
                  "outcome": [
                    "Alex stays quiet and lets the sibling turn on the stove.",
                    "The sibling steps away for a minute, and the pan starts to smoke.",
                    "Now both kids are alone with a smoking pan, and no parent knows."
                  ],
                  "feedback": "Using the stove without a parent’s knowledge, especially for kids, carries real risk — it’s worth saying something."
                },
                {
                  "text": "Suggest waiting for a parent, or texting to check first.",
                  "correct": true,
                  "feedback": "Yes — suggesting a check-in with a parent first is a smart, safety-focused idea."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-alone",
              "lines": [
                {
                  "speaker": "Sibling",
                  "text": "Let’s just cook this without telling mom."
                },
                {
                  "speaker": "Alex",
                  "text": "Let’s text her to check first."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have said nothing since it’s the sibling’s choice.",
                  "correct": false,
                  "outcome": [
                    "Alex decides to say nothing next time.",
                    "Next time, the sibling cooks alone and forgets a pan on the burner.",
                    "The kitchen fills with smoke, and no parent even knew anyone was cooking."
                  ],
                  "feedback": "This carries real risk — saying something was the better move."
                },
                {
                  "text": "Suggesting they check with a parent first was a smart idea.",
                  "correct": true,
                  "feedback": "Yes — checking first is exactly the smart, safety-focused move."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "home-safe",
              "kicker": "Step 2",
              "text": "The sibling texts a parent, who says it’s fine with a few safety reminders. They cook together safely.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-safe",
              "kicker": "One more check",
              "text": "Why does using the stove or oven usually need a parent’s okay, even for older kids?",
              "choices": [
                {
                  "text": "Because stoves and ovens have real risks like burns or fire that are worth double-checking on.",
                  "correct": true,
                  "feedback": "Exactly — checking in about stove or oven use is a reasonable safety habit, not just an arbitrary rule."
                },
                {
                  "text": "Because kids should never be in the kitchen at all, ever.",
                  "correct": false,
                  "outcome": [
                    "Alex believes kids should never be in the kitchen at all.",
                    "Alex won’t even go in to get a glass of water or help set the table.",
                    "Alex misses helping with dinner, and still doesn’t learn what makes the stove risky."
                  ],
                  "feedback": "That’s too strict — the point is checking in about specific risky tasks like the stove, not avoiding the kitchen altogether."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-safe",
              "lines": [
                {
                  "speaker": "Parent (by text)",
                  "text": "Sure, go ahead, just be careful with the burner."
                },
                {
                  "speaker": "Alex",
                  "text": "Why did we even need to ask, since we’re not little kids?"
                }
              ],
              "choices": [
                {
                  "text": "Kids should never be in the kitchen at all, ever.",
                  "correct": false,
                  "outcome": [
                    "Alex tells the sibling, “Kids should never be in the kitchen, ever.”",
                    "The sibling rolls their eyes and stops listening to Alex.",
                    "Now, when Alex has a real safety worry, the sibling may not take it seriously."
                  ],
                  "feedback": "That’s too strict — checking in is about the specific risk, not avoiding the kitchen entirely."
                },
                {
                  "text": "Checking in about stove use is a reasonable safety habit at any age.",
                  "correct": true,
                  "feedback": "Exactly right — that habit makes sense no matter the age."
                }
              ],
              "replySpeaker": "Parent"
            },
            {
              "type": "decision",
              "illustration": "home-safe",
              "kicker": "One more check",
              "text": "While they cook, the sibling’s phone rings. The sibling walks out of the kitchen to talk, and the burner is still on. What should Alex do?",
              "choices": [
                {
                  "text": "Leave it, since the sibling will come back soon.",
                  "correct": false,
                  "outcome": [
                    "The pan keeps getting hotter.",
                    "A little smoke starts to rise from the pan.",
                    "The sibling runs back to turn off the burner."
                  ],
                  "feedback": "Someone should always stay with a stove that is on. Tell the sibling right away."
                },
                {
                  "text": "Move the hot pan off the stove alone.",
                  "correct": false,
                  "outcome": [
                    "The pan handle is very hot.",
                    "Alex pulls back fast and almost drops the pan.",
                    "The sibling comes back and moves the pan with an oven mitt."
                  ],
                  "feedback": "Hot pans can burn you. Tell the sibling right away instead of moving the pan."
                },
                {
                  "text": "Tell the sibling right away that the burner is still on.",
                  "correct": true,
                  "feedback": "Yes — a stove that is on needs someone watching it. Telling right away can stop an accident before it happens."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "home-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "A quick text to check first",
                  "right": "Can prevent a real accident before it happens"
                },
                {
                  "left": "The stove or oven",
                  "right": "Has real risks like burns or fire worth double-checking on"
                },
                {
                  "left": "Waiting for a parent",
                  "right": "The safest choice before using the stove alone"
                }
              ]
            }
          ],
          "recap": [
            "Using the stove or oven usually needs a parent’s okay, even for older kids.",
            "It’s okay to suggest checking with a parent first, even to a sibling.",
            "This is about real risks like burns or fire, not just a random rule.",
            "A quick text to check in can prevent a real accident.",
            "Checking in about stove use is a reasonable habit at any age, not just for little kids."
          ],
          "flashcards": [
            {
              "front": "Your big sister is about to cook on the stove, but Mom doesn’t know.",
              "back": "“Let’s ask a grown-up before we use that.”",
              "act": "Suggest texting Mom first, or waiting for her.",
              "say": true,
              "alts": [
                {
                  "front": "Your {who} wants to {task} without asking a grown-up.",
                  "act": "Wait, and go ask a grown-up together."
                }
              ],
              "slots": {
                "who": [
                  "friend",
                  "big brother",
                  "cousin"
                ],
                "task": [
                  "make popcorn on the stove",
                  "bake cookies in the oven",
                  "light a candle"
                ]
              }
            },
            {
              "front": "Your friend finds a lighter and wants to try it.",
              "back": "“Let’s ask a grown-up before we use that.”",
              "act": "Don’t touch it. Tell a grown-up.",
              "say": true
            },
            {
              "front": "The doorbell rings. Through the window, you see a person you don’t know.",
              "back": "“Someone I don’t know is at the door.”",
              "act": "Don’t open it. Tell your grown-up.",
              "say": true,
              "alts": [
                "A person at the door says, “{line}”",
                "A neighbor you’ve never met knocks and asks to borrow something."
              ],
              "slots": {
                "line": [
                  "I’m from the gas company. Let me in.",
                  "I lost my dog. Can you come help me look?",
                  "I have a package. Open the door to sign."
                ]
              }
            },
            {
              "front": "Someone keeps knocking and says, “I know your mom. Open up!”",
              "back": "“Someone I don’t know is at the door.”",
              "act": "Keep the door locked and get your grown-up.",
              "say": true
            },
            {
              "front": "Your little brother finds pills that look like candy.",
              "back": "“Don’t touch that! I’m getting a grown-up.”",
              "act": "Call loudly for a grown-up. Stay close by.",
              "say": true,
              "alts": [
                "Your {who} picks up {thing}.",
                {
                  "front": "Your friend finds a gun in a closet at their house.",
                  "act": "Don’t touch it. Leave the room and tell a grown-up right away."
                }
              ],
              "slots": {
                "who": [
                  "little sister",
                  "baby cousin",
                  "little brother"
                ],
                "thing": [
                  "a laundry pod",
                  "a bottle of cleaner",
                  "a lighter",
                  "a bottle of medicine"
                ]
              }
            },
            {
              "front": "Your friend wants to play with matches in the backyard.",
              "back": "“Don’t touch that! I’m getting a grown-up.”",
              "act": "Walk away and tell a grown-up.",
              "say": true
            },
            {
              "front": "You want a snack from the top shelf. You think about climbing on the counter.",
              "back": "“That’s a grown-up job. I’ll ask for help.”",
              "act": "Ask a grown-up to reach it for you.",
              "say": true,
              "alts": [
                {
                  "front": "You want to {task}.",
                  "act": "Ask a grown-up to do it or to help you."
                }
              ],
              "slots": {
                "task": [
                  "cut an apple with a big sharp knife",
                  "plug in the space heater",
                  "take a hot pan out of the oven",
                  "fix a broken lamp cord"
                ]
              }
            },
            {
              "front": "The smoke alarm chirps for a new battery, and you want to climb a ladder to fix it.",
              "back": "“That’s a grown-up job. I’ll ask for help.”",
              "act": "Stay off the ladder. Tell a grown-up.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "home-alone",
              "kicker": "Step 1",
              "text": "Alex is home alone for a longer stretch than usual (with permission) when a small kitchen fire starts from something left on the stove.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-alone",
              "kicker": "What should Alex do?",
              "text": "There’s an actual small fire starting. What’s the safest choice?",
              "choices": [
                {
                  "text": "Try to put it out with water.",
                  "correct": false,
                  "outcome": [
                    "Alex grabs a cup of water and throws it on the pan.",
                    "The burning grease splatters, and the flames jump up higher.",
                    "The small fire is suddenly bigger, and Alex has to back away from the stove."
                  ],
                  "feedback": "Water can make certain kitchen fires (like grease fires) much worse — the safer response depends on the type, but leaving and calling for help is usually safest if unsure."
                },
                {
                  "text": "If it’s very small and Alex can safely reach the stove, turn off the burner and slide a lid onto the pan, and leave the lid on; if it doesn’t go out right away, it’s growing, or Alex is unsure, get out, close the door, and call 911 from outside.",
                  "correct": true,
                  "feedback": "Yes — knowing your limits, acting only if it’s simple and safe, and getting out and calling 911 when in doubt is exactly the right approach."
                },
                {
                  "text": "Try to handle it completely alone no matter how big it gets, to avoid worrying anyone.",
                  "correct": false,
                  "outcome": [
                    "Alex keeps trying to fight the fire alone, so nobody will worry.",
                    "The fire grows faster than Alex can handle, and smoke fills the kitchen.",
                    "Alex is now in a smoky room, and still no one knows Alex needs help."
                  ],
                  "feedback": "Trying to handle a growing fire completely alone is risky — getting out and calling 911 is always an acceptable, safe choice."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-alone",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "There’s a small fire on the stove!"
                },
                {
                  "speaker": "Alex (thinking)",
                  "text": "I know how to turn off this burner and put a lid on the pan."
                }
              ],
              "choices": [
                {
                  "text": "Alex should try to put it out with water no matter what.",
                  "correct": false,
                  "outcome": [
                    "Alex believes water should always be used, no matter what kind of fire it is.",
                    "Next time a greasy pan flares up, Alex pours water on it.",
                    "The flames spread across the stove, turning a small problem into a much bigger one."
                  ],
                  "feedback": "Water can make certain fires worse — turning off the burner and covering the pan was the safer move."
                },
                {
                  "text": "Turning off the burner, covering the pan, and then calling a parent was the right approach.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly the right approach for a small, manageable fire."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "home-safe",
              "kicker": "Step 2",
              "text": "Alex turns off the burner and slides a lid onto the pan. The small fire goes out, and Alex still calls a parent right away to let them know what happened.",
              "cta": "story_next"
            },
            {
              "type": "sequence",
              "illustration": "home-safe",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "A small fire started near the stove.",
                "Alex turned off the burner and covered the pan, and the fire went out.",
                "Alex called a parent right away to tell them what happened."
              ],
              "text": "A grown-up says the fire was already handled, so maybe calling wasn’t needed. What should Alex remember?",
              "choices": [
                {
                  "text": "Every single fire, no matter how small, always requires firefighters to come out.",
                  "correct": false,
                  "outcome": [
                    "Alex believes every tiny fire needs firefighters to come out in person.",
                    "After a tiny flare-up is put out in seconds, Alex panics and insists the fire trucks must come.",
                    "Next time something small happens, Alex stays quiet instead of telling anyone, so no grown-up checks it."
                  ],
                  "feedback": "Not every situation requires firefighters in person, but calling to report it is always a reasonable, safe choice."
                },
                {
                  "text": "It’s always better to let a grown-up or 911 know, even if things end up fine — you’re never in trouble for calling.",
                  "correct": true,
                  "feedback": "Exactly — calling is always an acceptable choice, even for something that turns out okay."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-safe",
              "lines": [
                {
                  "speaker": "Parent",
                  "text": "I’m glad you called to tell me, even though it was already out."
                },
                {
                  "speaker": "Alex",
                  "text": "Was I wrong to call since it turned out fine?"
                }
              ],
              "choices": [
                {
                  "text": "Every single fire always requires firefighters to come out in person.",
                  "correct": false,
                  "outcome": [
                    "Alex tells the parent that every fire needs firefighters in person.",
                    "Alex starts treating even a quick call as a sign that something huge went wrong.",
                    "Next time a small fire starts, Alex doesn’t call or tell anyone, so no help is on the way."
                  ],
                  "feedback": "Not every fire needs firefighters in person — but calling to report it is always reasonable."
                },
                {
                  "text": "You’re never wrong for calling, even if it turns out to be manageable.",
                  "correct": true,
                  "feedback": "Exactly right — calling is always an acceptable choice."
                }
              ],
              "replySpeaker": "Parent"
            },
            {
              "type": "decision",
              "illustration": "home-safe",
              "kicker": "Last check",
              "text": "Why can water make certain kitchen fires worse instead of putting them out?",
              "choices": [
                {
                  "text": "Because water can spread a grease fire instead of smothering it.",
                  "correct": true,
                  "feedback": "Exactly — that’s why water isn’t a safe default for every kitchen fire."
                },
                {
                  "text": "Because water always makes every single type of fire completely worse.",
                  "correct": false,
                  "outcome": [
                    "Alex believes water makes every type of fire worse.",
                    "On a camping trip, Alex panics when the grown-ups use water to put out the campfire.",
                    "Alex argues with the grown-ups instead of helping, and never learns which fires water is safe for."
                  ],
                  "feedback": "Not every fire, but specific types like grease fires — that’s exactly why it’s risky to guess."
                }
              ]
            }
          ],
          "recap": [
            "Know your limits — only handle a fire yourself if it’s small, simple, and you know how.",
            "If it’s growing, or you’re unsure, get out and call 911 immediately.",
            "Water can make certain fires (like grease fires) worse — when unsure, don’t guess, just get out and call for help.",
            "You’re never wrong for calling 911, even if things turn out to be manageable.",
            "Water can spread a grease fire instead of putting it out — that’s why guessing is risky."
          ],
          "flashcards": [
            {
              "front": "A small fire starts in a pan on the stove while you’re cooking.",
              "back": "“Turn off the burner and put on a lid.”",
              "act": "If it’s small and you can reach safely, do it. Leave the lid on.",
              "say": true,
              "alts": [
                "Oil in your frying pan starts to {what}.",
                {
                  "front": "The pan of oil is on fire. Someone yells, “Throw water on it!”",
                  "act": "No water on grease. Turn off the burner and slide a lid on."
                }
              ],
              "slots": {
                "what": [
                  "smoke and then flame up",
                  "flame up"
                ]
              }
            },
            {
              "front": "Small flames pop up from the pan of bacon you’re cooking.",
              "back": "“Turn off the burner and put on a lid.”",
              "act": "Turn off the burner, cover the pan, and leave the lid on.",
              "say": true
            },
            {
              "front": "The pan fire doesn’t go out after you cover it.",
              "back": "“It’s too big. Get out and call 911.”",
              "act": "Get out, close the door behind you, and call 911 from outside.",
              "say": true,
              "alts": [
                "{what} while you’re home without an adult.",
                {
                  "front": "A fire starts in the kitchen, and you aren’t sure how to put it out.",
                  "act": "Don’t guess. Get out and call 911 from outside."
                }
              ],
              "slots": {
                "what": [
                  "Flames spread to the cabinet",
                  "Smoke fills the kitchen fast",
                  "The curtains near the stove catch fire"
                ]
              }
            },
            {
              "front": "The toaster oven catches fire, and the flames are getting bigger.",
              "back": "“It’s too big. Get out and call 911.”",
              "act": "Get out, close the door, and call 911.",
              "say": true
            },
            {
              "front": "Your friend grabs a cup of water to throw on a burning pan of oil.",
              "back": "“No water on a grease fire!”",
              "act": "Stop them. If it’s safe, turn off the burner and cover the pan.",
              "say": true,
              "alts": [
                "A pan of oil catches fire. Your {who} runs to the sink to get water."
              ],
              "slots": {
                "who": [
                  "little brother",
                  "cousin",
                  "friend"
                ]
              }
            },
            {
              "front": "Fries are cooking in oil and catch fire. Someone fills a glass with water.",
              "back": "“No water on a grease fire!”",
              "act": "Tell them to stop. Cover the pan, or get out and call 911.",
              "say": true
            },
            {
              "front": "You put a lid on a small pan fire, and it went out. Your parents are at work.",
              "back": "“There was a small fire. Everyone’s okay.”",
              "act": "Call or text a parent right away and tell them what happened.",
              "say": true,
              "alts": [
                "You stopped a small fire in the {where}. Now it’s out."
              ],
              "slots": {
                "where": [
                  "toaster oven",
                  "microwave",
                  "frying pan"
                ]
              }
            },
            {
              "front": "Your little sister’s paper caught fire from a candle. You put it out.",
              "back": "“There was a small fire. Everyone’s okay.”",
              "act": "Tell a parent right away, even though it’s out.",
              "say": true
            },
            {
              "front": "You’re home without an adult. A stranger knocks and says they need to use your phone.",
              "back": "“Sorry, I can’t open the door right now.”",
              "act": "Keep the door locked and text a parent. Call 911 if they won’t leave.",
              "say": true,
              "alts": [
                "A person at the door says they’re from {who} and need to come in."
              ],
              "slots": {
                "who": [
                  "the gas company",
                  "the cable company",
                  "the city"
                ]
              }
            },
            {
              "front": "A delivery driver says, “I need you to open the door and sign.”",
              "back": "“Sorry, I can’t open the door right now.”",
              "act": "Keep the door locked and text a parent.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Someone unfamiliar rings the doorbell. What should you do?",
        "back": "Don’t open the door — get a grown-up right away."
      },
      {
        "front": "Should you run near stairs or a hot stove?",
        "back": "No — walk carefully in those spots."
      },
      {
        "front": "Why does using the stove usually need a parent’s okay?",
        "back": "Because of real risks like burns or fire."
      },
      {
        "front": "A small kitchen fire starts. What should you do if you’re unsure how to handle it?",
        "back": "Get out and call 911 immediately."
      },
      {
        "front": "Is water always safe to use on a kitchen fire?",
        "back": "No — it can make some fires, like grease fires, worse."
      },
      {
        "front": "Are you ever wrong for calling 911, even if things turn out okay?",
        "back": "No — you’re never wrong for calling."
      }
    ],
    "video": {
      "youtubeId": "VNYI3JIrSeY",
      "title": "Staying safe at home",
      "checkpoints": [
        {
          "time": 20,
          "question": "Someone unfamiliar is at the door. What should the character do?",
          "choices": [
            {
              "text": "Not open it and get a grown-up.",
              "correct": true
            },
            {
              "text": "Open the door to see who it is.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "A small kitchen fire starts and the character isn’t sure how to handle it. What should they do?",
          "choices": [
            {
              "text": "Get out and call 911.",
              "correct": true
            },
            {
              "text": "Try to handle it alone no matter what.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Estar seguro en casa",
    "tagline": "Reglas simples para estar seguro cuando estás en casa.",
    "practicePrompt": "Esta semana, recorre tu casa con un adulto y encuentra algo que puedan hacer más seguro.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "home-alone",
              "kicker": "Paso 1",
              "text": "Alex está en casa y escucha que suena el timbre. Por la ventana, Alex ve a alguien desconocido parado afuera.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-alone",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Alguien que Alex no conoce está en la puerta. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Abrir la puerta para ver quién es.",
                  "correct": false,
                  "outcome": [
                    "Alex abre la puerta.",
                    "La persona se acerca y hace preguntas.",
                    "Ningún adulto sabe que la puerta está abierta."
                  ],
                  "feedback": "Abrirle la puerta a alguien desconocido no es seguro — es mejor no abrirla y buscar a un adulto."
                },
                {
                  "text": "No abrir la puerta, y buscar a un adulto de inmediato.",
                  "correct": true,
                  "feedback": "¡Sí! No abrir la puerta y buscar a un adulto es exactamente la opción segura."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-safe",
              "lines": [
                {
                  "speaker": "Adulto",
                  "text": "Qué bueno que no abriste la puerta."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Debí abrir la puerta un poquito para ver quién era?"
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber abierto la puerta para ver quién era.",
                  "correct": false,
                  "outcome": [
                    "Alex piensa: “La próxima vez, abriré la puerta.”",
                    "La próxima vez, Alex le abre a alguien nuevo.",
                    "La persona está ahí mismo, y ningún adulto lo sabe."
                  ],
                  "feedback": "Abrir la puerta no es seguro — no abrirla fue la decisión correcta."
                },
                {
                  "text": "No abrir la puerta y buscar a un adulto fue exactamente lo correcto.",
                  "correct": true,
                  "feedback": "Sí — esa es exactamente la respuesta segura."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "home-safe",
              "kicker": "Paso 2",
              "text": "El adulto de Alex revisa y se encarga de la puerta. Alex se queda adentro, a salvo.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-safe",
              "kicker": "Una pregunta más",
              "text": "¿Está bien correr sin control cerca de las escaleras, o en la cocina mientras alguien está cocinando?",
              "choices": [
                {
                  "text": "No — es más seguro caminar con cuidado en esos lugares.",
                  "correct": true,
                  "feedback": "Exactamente correcto — caminar con cuidado cerca de las escaleras o una estufa caliente ayuda a prevenir caídas y accidentes."
                },
                {
                  "text": "Sí, correr está bien en cualquier parte de la casa.",
                  "correct": false,
                  "outcome": [
                    "Alex corre rápido en la cocina.",
                    "Alex choca con el adulto junto a la estufa caliente.",
                    "La olla caliente casi se cae. Todos se asustan."
                  ],
                  "feedback": "Correr cerca de las escaleras o una estufa caliente puede causar caídas o quemaduras — caminar con cuidado en esos lugares es más seguro."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-safe",
              "lines": [
                {
                  "speaker": "Hermano",
                  "text": "¡A ver quién llega primero a las escaleras!"
                },
                {
                  "speaker": "Alex",
                  "text": "Mejor caminemos con cuidado, especialmente cerca de las escaleras."
                }
              ],
              "choices": [
                {
                  "text": "Correr está bien en cualquier parte de la casa, incluso cerca de las escaleras.",
                  "correct": false,
                  "outcome": [
                    "Alex corre hacia las escaleras.",
                    "El pie de Alex se resbala en un escalón.",
                    "Alex se cae y se raspa la rodilla."
                  ],
                  "feedback": "Correr cerca de las escaleras puede causar caídas — caminar con cuidado fue más seguro."
                },
                {
                  "text": "Caminar con cuidado cerca de las escaleras fue la opción más segura.",
                  "correct": true,
                  "feedback": "Sí — caminar con cuidado cerca de las escaleras es exactamente la opción más segura."
                }
              ]
            },
            {
              "type": "decision",
              "illustration": "home-alone",
              "kicker": "Una pregunta más",
              "text": "Más tarde, el timbre suena otra vez. Una voz dice: “Tengo un paquete para ti. ¡Abre la puerta!” El adulto está en el patio de atrás. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Abrir la puerta para recibir el paquete.",
                  "correct": false,
                  "outcome": [
                    "Alex abre la puerta.",
                    "Una persona que Alex no conoce está parada ahí mismo.",
                    "El adulto tiene que venir corriendo desde el patio."
                  ],
                  "feedback": "Aunque alguien diga que tiene un paquete, deja la puerta cerrada y busca a un adulto."
                },
                {
                  "text": "Dejar la puerta cerrada e ir a buscar al adulto.",
                  "correct": true,
                  "feedback": "Sí — un paquete puede esperar. Deja la puerta cerrada y que un adulto se encargue."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "home-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Las escaleras",
                  "right": "Un lugar donde las caídas son un riesgo real"
                },
                {
                  "left": "Una estufa caliente",
                  "right": "Un lugar donde las quemaduras son un riesgo real"
                },
                {
                  "left": "Caminar con cuidado",
                  "right": "La forma más segura de moverse cerca de escaleras o una estufa"
                }
              ]
            }
          ],
          "recap": [
            "No le abras la puerta a alguien que no conoces — busca a un adulto.",
            "Camina, no corras, cerca de las escaleras o donde alguien está cocinando.",
            "La casa suele ser segura, pero unos hábitos cuidadosos ayudan a mantenerla así.",
            "Siempre busca a un adulto para cualquier cosa inesperada.",
            "Las escaleras y estufas tienen riesgos reales específicos — por eso el cuidado extra importa ahí."
          ],
          "flashcards": [
            {
              "front": "Suena el timbre. Ves afuera a alguien que no conoces.",
              "back": "“¡Hay alguien en la puerta!”",
              "act": "No abras la puerta. Ve a buscar a tu adulto.",
              "say": true,
              "alts": [
                "Alguien que no conoces toca la puerta y dice: “{line}”",
                "Oyes que tocan la puerta. No sabes quién es."
              ],
              "slots": {
                "line": [
                  "Tengo un paquete para ti.",
                  "¿Me abres la puerta?",
                  "Vengo a arreglar algo."
                ]
              }
            },
            {
              "front": "Un repartidor toca el timbre y espera en la puerta.",
              "back": "“¡Hay alguien en la puerta!”",
              "act": "Quédate adentro. Avísale a tu adulto.",
              "say": true
            },
            {
              "front": "Encuentras unas pastillas en el piso.",
              "back": "“¡Eso no se toca! Le aviso a un adulto.”",
              "act": "Déjalas ahí. Ve a buscar a tu adulto.",
              "say": true,
              "alts": [
                {
                  "front": "Encuentras {thing} {where}.",
                  "act": "No toques nada. Ve a buscar a tu adulto."
                },
                {
                  "front": "Ves una pistola en un cajón.",
                  "act": "No la toques. Sal del cuarto y avísale a un adulto."
                }
              ],
              "slots": {
                "thing": [
                  "un encendedor",
                  "unos cerillos",
                  "un frasco de medicina",
                  "una botella de limpiador"
                ],
                "where": [
                  "en el piso",
                  "debajo del sillón"
                ]
              }
            },
            {
              "front": "Ves una botella debajo del fregadero. Huele muy fuerte.",
              "back": "“¡Eso no se toca! Le aviso a un adulto.”",
              "act": "Cierra el gabinete y busca a un adulto.",
              "say": true
            },
            {
              "front": "Quieres bajar las escaleras corriendo.",
              "back": "“Camino, no corro.”",
              "act": "Agárrate del barandal y camina.",
              "say": true,
              "alts": [
                {
                  "front": "Estás cerca de {place} y quieres correr.",
                  "act": "Ve más despacio y camina con cuidado."
                },
                {
                  "front": "Tu juguete se cayó hasta abajo de las escaleras.",
                  "act": "Baja despacio y agárrate del barandal."
                }
              ],
              "slots": {
                "place": [
                  "las escaleras",
                  "la estufa caliente",
                  "alguien que está cocinando"
                ]
              }
            },
            {
              "front": "Mamá está cocinando en la estufa. Quieres ir corriendo a la cocina a ver.",
              "back": "“Camino, no corro.”",
              "act": "Camina despacio y no te acerques a la estufa.",
              "say": true
            },
            {
              "front": "Una olla está hirviendo en la estufa.",
              "back": "“¡Caliente! Me alejo.”",
              "act": "Aléjate. Deja que un adulto se encargue.",
              "say": true,
              "alts": [
                "Ves {thing}."
              ],
              "slots": {
                "thing": [
                  "la puerta del horno abierta",
                  "vapor saliendo de una olla",
                  "una plancha caliente en la mesa",
                  "una vela encendida"
                ]
              }
            },
            {
              "front": "Papá acaba de sacar galletas del horno. La charola está en la barra.",
              "back": "“¡Caliente! Me alejo.”",
              "act": "No toques la charola. Espera a papá.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "home-alone",
              "kicker": "Paso 1",
              "text": "Mientras está en casa con un hermano mayor, Alex nota que el hermano está a punto de intentar cocinar algo en la estufa sin que mamá lo sepa.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-alone",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Se trata de la estufa, y mamá no lo sabe. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "No decir nada ya que es la decisión del hermano.",
                  "correct": false,
                  "outcome": [
                    "Alex no dice nada y deja que el hermano prenda la estufa.",
                    "El hermano se aleja un minuto, y la sartén empieza a echar humo.",
                    "Ahora los dos están solos con una sartén humeante, y mamá no lo sabe."
                  ],
                  "feedback": "Que los niños usen la estufa sin que mamá o papá lo sepan es un riesgo real — vale la pena decir algo."
                },
                {
                  "text": "Sugerir esperar a mamá, o mandarle un mensaje para preguntarle primero.",
                  "correct": true,
                  "feedback": "Sí — sugerir preguntarle primero a mamá es una idea inteligente y pensada en la seguridad."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-alone",
              "lines": [
                {
                  "speaker": "Hermano",
                  "text": "Vamos a cocinar esto sin decirle a mamá."
                },
                {
                  "speaker": "Alex",
                  "text": "Mejor mandémosle un mensaje para consultar primero."
                }
              ],
              "choices": [
                {
                  "text": "Alex no debería haber dicho nada, ya que es la decisión del hermano.",
                  "correct": false,
                  "outcome": [
                    "Alex decide no decir nada la próxima vez.",
                    "La próxima vez, el hermano cocina solo y olvida una sartén en la hornilla.",
                    "La cocina se llena de humo, y mamá ni siquiera sabía que alguien estaba cocinando."
                  ],
                  "feedback": "Esto tiene un riesgo real — decir algo fue la mejor decisión."
                },
                {
                  "text": "Sugerir preguntarle primero a mamá fue una idea inteligente.",
                  "correct": true,
                  "feedback": "Sí — consultar primero es exactamente la idea inteligente y enfocada en la seguridad."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "home-safe",
              "kicker": "Paso 2",
              "text": "El hermano le manda un mensaje a mamá, que dice que está bien, con algunos recordatorios de seguridad. Cocinan juntos de forma segura.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-safe",
              "kicker": "Una pregunta más",
              "text": "¿Por qué, normalmente, se necesita el permiso de mamá o papá para usar la estufa o el horno, incluso para niños mayores?",
              "choices": [
                {
                  "text": "Porque las estufas y hornos tienen riesgos reales como quemaduras o incendios que vale la pena verificar.",
                  "correct": true,
                  "feedback": "Exactamente — consultar sobre el uso de la estufa u horno es un hábito de seguridad razonable, no solo una regla arbitraria."
                },
                {
                  "text": "Porque los niños nunca deberían estar en la cocina, nunca.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que los niños nunca deberían estar en la cocina.",
                    "Alex ni siquiera entra a buscar un vaso de agua o a ayudar a poner la mesa.",
                    "Alex no ayuda con la cena, y todavía no aprende qué hace riesgosa a la estufa."
                  ],
                  "feedback": "Eso es demasiado estricto — lo importante es consultar sobre tareas riesgosas específicas como la estufa, no evitar la cocina por completo."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-safe",
              "lines": [
                {
                  "speaker": "Mamá (por mensaje)",
                  "text": "Claro, adelante, solo cuídense con la hornilla."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Por qué tuvimos que preguntar, si ya no somos tan pequeños?"
                }
              ],
              "choices": [
                {
                  "text": "Los niños nunca deberían estar en la cocina, nunca.",
                  "correct": false,
                  "outcome": [
                    "Alex le dice al hermano: “Los niños nunca deberían estar en la cocina, nunca.”",
                    "El hermano pone los ojos en blanco y deja de escuchar a Alex.",
                    "Ahora, cuando Alex tenga una preocupación real de seguridad, tal vez el hermano no le haga caso."
                  ],
                  "feedback": "Eso es demasiado estricto — preguntar primero tiene que ver con el riesgo específico, no con evitar la cocina por completo."
                },
                {
                  "text": "Consultar sobre el uso de la estufa es un hábito de seguridad razonable a cualquier edad.",
                  "correct": true,
                  "feedback": "Exactamente correcto — ese hábito tiene sentido sin importar la edad."
                }
              ],
              "replySpeaker": "Mamá"
            },
            {
              "type": "decision",
              "illustration": "home-safe",
              "kicker": "Una pregunta más",
              "text": "Mientras cocinan, suena el teléfono del hermano. El hermano sale de la cocina para hablar, y la hornilla sigue prendida. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Dejarlo así, porque el hermano va a volver pronto.",
                  "correct": false,
                  "outcome": [
                    "La sartén se calienta cada vez más.",
                    "Empieza a salir un poco de humo de la sartén.",
                    "El hermano vuelve corriendo para apagar la hornilla."
                  ],
                  "feedback": "Siempre debe haber alguien junto a una estufa prendida. Avísale al hermano de inmediato."
                },
                {
                  "text": "Quitar la sartén caliente de la estufa sin ayuda.",
                  "correct": false,
                  "outcome": [
                    "El mango de la sartén está muy caliente.",
                    "Alex retira la mano rápido y casi se le cae la sartén.",
                    "El hermano vuelve y mueve la sartén con un guante de cocina."
                  ],
                  "feedback": "Las sartenes calientes pueden quemarte. Avísale al hermano de inmediato en vez de mover la sartén."
                },
                {
                  "text": "Avisarle al hermano de inmediato que la hornilla sigue prendida.",
                  "correct": true,
                  "feedback": "Sí — una estufa prendida necesita a alguien que la vigile. Avisar de inmediato puede evitar un accidente antes de que pase."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "home-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Un mensaje rápido para consultar",
                  "right": "Puede prevenir un accidente real antes de que pase"
                },
                {
                  "left": "La estufa o el horno",
                  "right": "Tiene riesgos reales, como quemaduras o fuego, que vale la pena consultar"
                },
                {
                  "left": "Esperar a mamá o papá",
                  "right": "La opción más segura antes de usar la estufa sin un adulto"
                }
              ]
            }
          ],
          "recap": [
            "Para usar la estufa o el horno, normalmente se necesita el permiso de mamá o papá, incluso para niños mayores.",
            "Está bien sugerir preguntarles primero a mamá o papá, incluso a un hermano.",
            "Se trata de riesgos reales como quemaduras o incendios, no de una regla al azar.",
            "Un mensaje rápido para consultar puede prevenir un accidente real.",
            "Consultar sobre el uso de la estufa es un hábito razonable a cualquier edad, no solo para niños pequeños."
          ],
          "flashcards": [
            {
              "front": "Tu hermana mayor va a cocinar en la estufa, pero mamá no sabe.",
              "back": "“Vamos a preguntarle a un adulto antes de usar eso.”",
              "act": "Sugiere mandarle un mensaje a mamá primero, o esperarla.",
              "say": true,
              "alts": [
                {
                  "front": "{who} quiere {task} sin preguntarle a un adulto.",
                  "act": "Esperen y vayan juntos a preguntarle a un adulto."
                }
              ],
              "slots": {
                "who": [
                  "Tu amigo",
                  "Tu hermano mayor",
                  "Tu prima"
                ],
                "task": [
                  "hacer palomitas en la estufa",
                  "hornear galletas",
                  "prender una vela"
                ]
              }
            },
            {
              "front": "Tu amiga encuentra un encendedor y quiere probarlo.",
              "back": "“Vamos a preguntarle a un adulto antes de usar eso.”",
              "act": "No lo toques. Avísale a un adulto.",
              "say": true
            },
            {
              "front": "Suena el timbre. Por la ventana ves a una persona que no conoces.",
              "back": "“Hay alguien que no conozco en la puerta.”",
              "act": "No abras. Avísale a tu adulto.",
              "say": true,
              "alts": [
                "Una persona en la puerta dice: “{line}”",
                "Un vecino que nunca has visto toca la puerta y pide algo prestado."
              ],
              "slots": {
                "line": [
                  "Soy de la compañía de gas. Déjame entrar.",
                  "Perdí a mi perro. ¿Me ayudas a buscarlo?",
                  "Traigo un paquete. Abre la puerta para firmar."
                ]
              }
            },
            {
              "front": "Alguien sigue tocando y dice: “Conozco a tu mamá. ¡Ábreme!”",
              "back": "“Hay alguien que no conozco en la puerta.”",
              "act": "Deja la puerta con llave y busca a tu adulto.",
              "say": true
            },
            {
              "front": "Tu hermanito encuentra unas pastillas que parecen dulces.",
              "back": "“¡No toques eso! Voy a buscar a un adulto.”",
              "act": "Llama a un adulto en voz alta. Quédate cerca.",
              "say": true,
              "alts": [
                "{who} agarra {thing}.",
                {
                  "front": "Tu amigo encuentra una pistola en un clóset de su casa.",
                  "act": "No la toques. Sal del cuarto y avísale a un adulto de inmediato."
                }
              ],
              "slots": {
                "who": [
                  "Tu hermanita",
                  "Tu primito bebé",
                  "Tu hermanito"
                ],
                "thing": [
                  "una cápsula de detergente",
                  "una botella de limpiador",
                  "un encendedor",
                  "un frasco de medicina"
                ]
              }
            },
            {
              "front": "Tu amigo quiere jugar con cerillos en el patio.",
              "back": "“¡No toques eso! Voy a buscar a un adulto.”",
              "act": "Aléjate y avísale a un adulto.",
              "say": true
            },
            {
              "front": "Quieres algo de comer del estante de arriba. Piensas en subirte a la barra.",
              "back": "“Eso le toca a un adulto. Voy a pedir ayuda.”",
              "act": "Pídele a un adulto que te lo alcance.",
              "say": true,
              "alts": [
                {
                  "front": "Quieres {task}.",
                  "act": "Pídele a un adulto que lo haga o que te ayude."
                }
              ],
              "slots": {
                "task": [
                  "cortar una manzana con un cuchillo grande y filoso",
                  "conectar el calentador eléctrico",
                  "sacar una charola caliente del horno",
                  "arreglar el cable roto de una lámpara"
                ]
              }
            },
            {
              "front": "La alarma de humo pita porque necesita batería nueva, y quieres subirte a una escalera para cambiarla.",
              "back": "“Eso le toca a un adulto. Voy a pedir ayuda.”",
              "act": "No te subas a la escalera. Avísale a un adulto.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "home-alone",
              "kicker": "Paso 1",
              "text": "A Alex le toca quedarse en casa sin adultos más tiempo de lo normal (con permiso) cuando empieza un pequeño incendio en la cocina por algo que quedó en la estufa.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "home-alone",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Está empezando un pequeño incendio de verdad. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Intentar apagarlo con agua.",
                  "correct": false,
                  "outcome": [
                    "Alex agarra un vaso de agua y lo echa sobre la sartén.",
                    "La grasa encendida salpica, y las llamas suben más alto.",
                    "El pequeño incendio de repente es más grande, y Alex tiene que alejarse de la estufa."
                  ],
                  "feedback": "El agua puede empeorar mucho ciertos incendios de cocina (como los de grasa) — la respuesta más segura depende del tipo, pero si no estás seguro, salir y pedir ayuda suele ser lo más seguro."
                },
                {
                  "text": "Si es muy pequeño y Alex puede llegar a la estufa sin peligro, apagar la hornilla y poner una tapa sobre la sartén, y dejar la tapa puesta; si no se apaga enseguida, si está creciendo o si Alex tiene dudas, salir, cerrar la puerta y llamar al 911 desde afuera.",
                  "correct": true,
                  "feedback": "Sí — conocer tus límites, actuar solo si es simple y seguro, y salir y llamar al 911 cuando tienes dudas es exactamente el enfoque correcto."
                },
                {
                  "text": "Intentar encargarse sin ayuda, sin importar qué tan grande se ponga, para no preocupar a nadie.",
                  "correct": false,
                  "outcome": [
                    "Alex sigue intentando apagar el fuego sin ayuda, para que nadie se preocupe.",
                    "El fuego crece más rápido de lo que Alex puede manejar, y el humo llena la cocina.",
                    "Ahora Alex está en un cuarto lleno de humo, y todavía nadie sabe que necesita ayuda."
                  ],
                  "feedback": "Intentar manejar un incendio creciente completamente solo es riesgoso — salir y llamar al 911 siempre es una opción segura y aceptable."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-alone",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "¡Hay un pequeño incendio en la estufa!"
                },
                {
                  "speaker": "Alex (pensando)",
                  "text": "Sé cómo apagar esta hornilla y ponerle una tapa a la sartén."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería intentar apagarlo con agua, pase lo que pase.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que siempre hay que usar agua, sin importar qué tipo de incendio sea.",
                    "La próxima vez que una sartén con grasa se enciende, Alex le echa agua.",
                    "Las llamas se extienden por la estufa, y un problema pequeño se vuelve mucho más grande."
                  ],
                  "feedback": "El agua puede empeorar ciertos incendios — apagar la hornilla y tapar la sartén fue la decisión más segura."
                },
                {
                  "text": "Apagar la hornilla, tapar la sartén y luego llamar a mamá fue lo correcto.",
                  "correct": true,
                  "feedback": "Sí — ese es exactamente el enfoque correcto para un incendio pequeño y manejable."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "home-safe",
              "kicker": "Paso 2",
              "text": "Alex apaga la hornilla y pone una tapa sobre la sartén. El pequeño incendio se apaga, y Alex igual llama de inmediato a su mamá para contarle lo que pasó.",
              "cta": "story_next"
            },
            {
              "type": "sequence",
              "illustration": "home-safe",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Un pequeño incendio comenzó cerca de la estufa.",
                "Alex apagó la hornilla y tapó la sartén, y el fuego se apagó.",
                "Alex llamó de inmediato a su mamá para contarle lo que pasó."
              ],
              "text": "Un adulto dice que el incendio ya estaba controlado, así que tal vez no era necesario llamar. ¿Qué debería recordar Alex?",
              "choices": [
                {
                  "text": "Cada incendio, sin importar qué tan pequeño, siempre requiere que vengan bomberos.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que cada pequeño incendio necesita que vengan bomberos en persona.",
                    "Después de que un fueguito se apaga en segundos, Alex entra en pánico e insiste en que vengan los camiones de bomberos.",
                    "La próxima vez que pasa algo pequeño, Alex no le cuenta a nadie, y ningún adulto lo revisa."
                  ],
                  "feedback": "No toda situación requiere bomberos en persona, pero llamar para reportarlo siempre es una opción razonable y segura."
                },
                {
                  "text": "Siempre es mejor avisarle a un adulto o al 911, aunque las cosas terminen bien — nunca te vas a meter en problemas por llamar.",
                  "correct": true,
                  "feedback": "Exactamente — llamar siempre es una opción aceptable, aunque algo termine bien."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "home-safe",
              "lines": [
                {
                  "speaker": "Mamá",
                  "text": "Me alegra que me llamaras para contarme, aunque ya se había apagado."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Estuvo mal llamar, si al final todo salió bien?"
                }
              ],
              "choices": [
                {
                  "text": "Cada incendio siempre requiere que vengan bomberos en persona.",
                  "correct": false,
                  "outcome": [
                    "Alex le dice a su mamá que cada incendio necesita bomberos en persona.",
                    "Alex empieza a pensar que hasta una llamada rápida significa que algo enorme salió mal.",
                    "La próxima vez que empieza un fuego pequeño, Alex no llama ni le cuenta a nadie, así que nadie viene a ayudar."
                  ],
                  "feedback": "No todo incendio necesita bomberos en persona — pero llamar para reportarlo siempre es razonable."
                },
                {
                  "text": "Nunca te equivocas por llamar, aunque resulte ser manejable.",
                  "correct": true,
                  "feedback": "Exactamente correcto — llamar siempre es una opción aceptable."
                }
              ],
              "replySpeaker": "Mamá"
            },
            {
              "type": "decision",
              "illustration": "home-safe",
              "kicker": "Última pregunta",
              "text": "¿Por qué el agua puede empeorar ciertos incendios de cocina en lugar de apagarlos?",
              "choices": [
                {
                  "text": "Porque el agua puede esparcir un incendio de grasa en lugar de sofocarlo.",
                  "correct": true,
                  "feedback": "Exactamente — por eso el agua no es una opción segura por defecto para todo incendio de cocina."
                },
                {
                  "text": "Porque el agua siempre empeora completamente cada tipo de incendio.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que el agua empeora cada tipo de incendio.",
                    "En un campamento, Alex se asusta cuando los adultos usan agua para apagar la fogata.",
                    "Alex discute con los adultos en vez de ayudar, y nunca aprende en qué incendios sí se puede usar agua."
                  ],
                  "feedback": "No todo incendio, pero tipos específicos como los de grasa — por eso adivinar es riesgoso."
                }
              ]
            }
          ],
          "recap": [
            "Conoce tus límites — solo maneja un incendio tú mismo si es pequeño, simple, y sabes cómo.",
            "Si está creciendo, o no estás seguro, sal y llama al 911 de inmediato.",
            "El agua puede empeorar ciertos incendios (como los de grasa) — cuando no estés seguro, no adivines, solo sal y pide ayuda.",
            "Nunca te equivocas por llamar al 911, aunque las cosas resulten manejables.",
            "El agua puede esparcir un incendio de grasa en lugar de apagarlo — por eso adivinar es riesgoso."
          ],
          "flashcards": [
            {
              "front": "Se prende un fuego pequeño en una sartén mientras cocinas.",
              "back": "“Apago la hornilla y pongo una tapa.”",
              "act": "Si es pequeño y puedes llegar sin peligro, hazlo. Deja la tapa puesta.",
              "say": true,
              "alts": [
                "El aceite de tu sartén empieza a {what}.",
                {
                  "front": "La sartén con aceite está en llamas. Alguien grita: “¡Échale agua!”",
                  "act": "Nada de agua en la grasa. Apaga la hornilla y desliza una tapa encima."
                }
              ],
              "slots": {
                "what": [
                  "echar humo y luego llamas",
                  "echar llamas"
                ]
              }
            },
            {
              "front": "Salen llamitas de la sartén de tocino que estás cocinando.",
              "back": "“Apago la hornilla y pongo una tapa.”",
              "act": "Apaga la hornilla, tapa la sartén y deja la tapa puesta.",
              "say": true
            },
            {
              "front": "El fuego de la sartén no se apaga después de taparla.",
              "back": "“Es muy grande. Salgo y llamo al 911.”",
              "act": "Sal, cierra la puerta detrás de ti y llama al 911 desde afuera.",
              "say": true,
              "alts": [
                "{what} mientras estás en casa sin un adulto.",
                {
                  "front": "Empieza un fuego en la cocina y no sabes bien cómo apagarlo.",
                  "act": "No adivines. Sal y llama al 911 desde afuera."
                }
              ],
              "slots": {
                "what": [
                  "Las llamas llegan al gabinete",
                  "La cocina se llena de humo muy rápido",
                  "Las cortinas junto a la estufa se prenden"
                ]
              }
            },
            {
              "front": "El horno tostador se prende en llamas, y el fuego está creciendo.",
              "back": "“Es muy grande. Salgo y llamo al 911.”",
              "act": "Sal, cierra la puerta y llama al 911.",
              "say": true
            },
            {
              "front": "Tu amigo agarra un vaso de agua para echárselo a una sartén con aceite en llamas.",
              "back": "“¡Nada de agua en un fuego de grasa!”",
              "act": "Dile que pare. Si es seguro, apaga la hornilla y tapa la sartén.",
              "say": true,
              "alts": [
                "Una sartén con aceite se prende en llamas. {who} corre al fregadero por agua."
              ],
              "slots": {
                "who": [
                  "Tu hermanito",
                  "Tu prima",
                  "Tu amigo"
                ]
              }
            },
            {
              "front": "Unas papas se están friendo en aceite y se prenden. Alguien llena un vaso de agua.",
              "back": "“¡Nada de agua en un fuego de grasa!”",
              "act": "Dile que se detenga. Tapa la sartén, o sal y llama al 911.",
              "say": true
            },
            {
              "front": "Pusiste una tapa sobre un fuego pequeño en la sartén y se apagó. Tus papás están en el trabajo.",
              "back": "“Hubo un fuego pequeño. Todos estamos bien.”",
              "act": "Llama o manda un mensaje a tu mamá o tu papá de inmediato y cuéntales lo que pasó.",
              "say": true,
              "alts": [
                "Apagaste un fuego pequeño en {where}. Ya se apagó."
              ],
              "slots": {
                "where": [
                  "el horno tostador",
                  "el microondas",
                  "la sartén"
                ]
              }
            },
            {
              "front": "Una vela prendió el papel de tu hermanita. Tú lo apagaste.",
              "back": "“Hubo un fuego pequeño. Todos estamos bien.”",
              "act": "Avísale a tu mamá o tu papá de inmediato, aunque ya esté apagado.",
              "say": true
            },
            {
              "front": "Estás en casa sin un adulto. Un desconocido toca y dice que necesita usar tu teléfono.",
              "back": "“Lo siento, ahorita no puedo abrir la puerta.”",
              "act": "Deja la puerta con llave y mándale un mensaje a tu mamá o tu papá. Llama al 911 si no se va.",
              "say": true,
              "alts": [
                "Una persona en la puerta dice que es de {who} y que necesita entrar."
              ],
              "slots": {
                "who": [
                  "la compañía de gas",
                  "la compañía de cable",
                  "la ciudad"
                ]
              }
            },
            {
              "front": "Un repartidor dice: “Necesito que abras la puerta y firmes.”",
              "back": "“Lo siento, ahorita no puedo abrir la puerta.”",
              "act": "Deja la puerta con llave y mándale un mensaje a tu mamá o tu papá.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Alguien desconocido toca el timbre. ¿Qué debes hacer?",
        "back": "No abrir la puerta — buscar a un adulto de inmediato."
      },
      {
        "front": "¿Deberías correr cerca de las escaleras o una estufa caliente?",
        "back": "No — camina con cuidado en esos lugares."
      },
      {
        "front": "¿Por qué normalmente se necesita el permiso de mamá o papá para usar la estufa?",
        "back": "Por riesgos reales como quemaduras o incendios."
      },
      {
        "front": "Empieza un pequeño incendio en la cocina. ¿Qué debes hacer si no estás seguro de cómo manejarlo?",
        "back": "Salir y llamar al 911 de inmediato."
      },
      {
        "front": "¿Es el agua siempre segura de usar en un incendio de cocina?",
        "back": "No — puede empeorar algunos incendios, como los de grasa."
      },
      {
        "front": "¿Te equivocas alguna vez por llamar al 911, aunque las cosas resulten bien?",
        "back": "No — nunca te equivocas por llamar."
      }
    ],
    "video": {
      "youtubeId": "VNYI3JIrSeY",
      "title": "Estar seguro en casa",
      "checkpoints": [
        {
          "time": 20,
          "question": "Alguien desconocido está en la puerta. ¿Qué debería hacer el personaje?",
          "choices": [
            {
              "text": "No abrirla y buscar a un adulto.",
              "correct": true
            },
            {
              "text": "Abrir la puerta para ver quién es.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "Empieza un pequeño incendio en la cocina y el personaje no está seguro de cómo manejarlo. ¿Qué debería hacer?",
          "choices": [
            {
              "text": "Salir y llamar al 911.",
              "correct": true
            },
            {
              "text": "Intentar manejarlo sin ayuda, pase lo que pase.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
