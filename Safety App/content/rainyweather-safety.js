/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['rainyweather-safety'] = {
  "en": {
    "title": "Staying Safe in Bad Weather",
    "tagline": "What to do during rain, thunder, and storms.",
    "practicePrompt": "This week, talk with a grown-up about what to do if you hear thunder while you're outside.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "storm-outside",
              "kicker": "Step 1",
              "text": "Alex is playing outside when it suddenly starts raining hard, and Alex hears thunder rumble in the distance.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-outside",
              "kicker": "What should Alex do?",
              "text": "It’s raining and there’s thunder. What’s the safest thing to do?",
              "choices": [
                {
                  "text": "Keep playing outside since it’s just a little rain.",
                  "correct": false,
                  "outcome": [
                    "Alex keeps playing outside.",
                    "The thunder gets louder and closer.",
                    "Alex is still outside in the storm."
                  ],
                  "feedback": "Thunder means lightning is nearby — even a little rain with thunder means it’s time to head inside."
                },
                {
                  "text": "Go inside right away, away from windows, until the storm passes.",
                  "correct": true,
                  "feedback": "Yes — heading inside as soon as you hear thunder is the safest move."
                },
                {
                  "text": "Stand under a tall tree until the rain stops.",
                  "correct": false,
                  "outcome": [
                    "Alex stands under a tall tree.",
                    "Lightning flashes close by.",
                    "Thunder booms, and Alex is still outside instead of safe inside."
                  ],
                  "feedback": "Tall trees can attract lightning — standing under one during a storm isn’t safe. Going inside is best."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-outside",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "It’s just a little rain, let’s keep playing!"
                },
                {
                  "speaker": "Alex",
                  "text": "No, I hear thunder — we should go inside."
                }
              ],
              "choices": [
                {
                  "text": "Agree and keep playing outside.",
                  "correct": false,
                  "outcome": [
                    "Alex and the friend keep playing.",
                    "The thunder booms even louder.",
                    "Now they are both outside in the storm."
                  ],
                  "feedback": "Thunder means lightning is close — it’s time to go inside, not keep playing."
                },
                {
                  "text": "Agree with Alex and head inside.",
                  "correct": true,
                  "feedback": "Yes — going inside as soon as you hear thunder is exactly right."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "storm-safe",
              "kicker": "Step 2",
              "text": "Alex goes inside, dries off, and watches the storm safely through a window from a distance.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-safe",
              "kicker": "One more check",
              "text": "A good rule to remember is “When thunder roars, go indoors.” Why does that rule make sense?",
              "choices": [
                {
                  "text": "Because hearing thunder means lightning is close enough to be dangerous.",
                  "correct": true,
                  "feedback": "Exactly — if you can hear thunder, lightning is close enough that it’s time to be inside."
                },
                {
                  "text": "Because thunder means it’s about to snow.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks thunder means snow.",
                    "Alex waits outside to see snow.",
                    "No snow comes, but the lightning does."
                  ],
                  "feedback": "Thunder is linked to lightning, not snow — the important thing is it means lightning is nearby."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-safe",
              "lines": [
                {
                  "speaker": "Mom",
                  "text": "Good call coming inside as soon as you heard thunder."
                },
                {
                  "speaker": "Alex",
                  "text": "What if I only see lightning but don’t hear thunder yet?"
                }
              ],
              "choices": [
                {
                  "text": "Wait outside until you hear thunder too.",
                  "correct": false,
                  "outcome": [
                    "Alex waits outside for thunder.",
                    "Lightning flashes again, closer now.",
                    "Alex is still outside while danger is near."
                  ],
                  "feedback": "Seeing lightning already means danger is close — don’t wait for thunder to go inside."
                },
                {
                  "text": "Go inside anyway, since lightning close enough to see is still a danger.",
                  "correct": true,
                  "feedback": "Exactly right — seeing lightning is reason enough to head inside."
                }
              ],
              "replySpeaker": "Mom"
            },
            {
              "type": "decision",
              "illustration": "storm-safe",
              "kicker": "One more check",
              "text": "The rain stops, but Alex can still hear thunder. A friend asks, “Can we go back outside now?” What should Alex do?",
              "choices": [
                {
                  "text": "Go back outside to play.",
                  "correct": false,
                  "outcome": [
                    "Alex goes outside.",
                    "Alex hears more thunder.",
                    "Mom calls Alex to come back inside."
                  ],
                  "feedback": "If you can still hear thunder, stay inside. Wait for a grown-up to say it is safe."
                },
                {
                  "text": "Stay inside until a grown-up says it is safe.",
                  "correct": true,
                  "feedback": "Yes — if you can still hear thunder, stay inside. A grown-up will tell you when it is safe."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "storm-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "“When thunder roars, go indoors”",
                  "right": "A rule to remember during storms"
                },
                {
                  "left": "Hearing thunder",
                  "right": "Means lightning is close enough to be dangerous"
                },
                {
                  "left": "Standing under a tall tree",
                  "right": "Not safe during a storm"
                }
              ]
            }
          ],
          "recap": [
            "When you hear thunder, head inside right away — “When thunder roars, go indoors.”",
            "Don’t stand under tall trees during a storm.",
            "Wait 30 minutes after the last thunder before going back outside.",
            "Watching a storm from inside, through a window, is a safe way to see it.",
            "Seeing lightning, even without hearing thunder yet, is also a reason to go inside."
          ],
          "flashcards": [
            {
              "front": "You are playing outside and hear thunder.",
              "back": "“When thunder roars, go indoors!”",
              "act": "Go inside with your grown-up right away.",
              "say": true,
              "alts": [
                "You are at the {place} and hear thunder.",
                "You see a flash of lightning in the sky while you play outside."
              ],
              "slots": {
                "place": [
                  "park",
                  "playground",
                  "pool",
                  "beach",
                  "soccer field"
                ]
              }
            },
            {
              "front": "Dark clouds come, and you hear a loud rumble in the sky.",
              "back": "“When thunder roars, go indoors!”",
              "act": "Go inside right away and stay away from windows.",
              "say": true
            },
            {
              "front": "It starts to storm. Your friend says, “Let’s hide under the big tree!”",
              "back": "“Not under a tree!”",
              "act": "Go inside a building or a car with your grown-up.",
              "say": true,
              "alts": [
                "There is thunder at the {place}. Your {who} runs to stand under a tall tree.",
                "Your friend wants to wait out the storm under a tall tree."
              ],
              "slots": {
                "place": [
                  "park",
                  "playground",
                  "campground"
                ],
                "who": [
                  "friend",
                  "cousin",
                  "brother",
                  "sister"
                ]
              }
            },
            {
              "front": "It’s raining hard with thunder, and the only shade nearby is a tall tree.",
              "back": "“Not under a tree!”",
              "act": "Go inside a building or a car instead.",
              "say": true
            },
            {
              "front": "The sidewalk is wet from the rain.",
              "back": "“Slow feet. It’s slippery.”",
              "act": "Walk slowly with small steps.",
              "say": true,
              "alts": [
                "The {place} is wet from the rain.",
                {
                  "front": "The slide at the playground is wet after the rain.",
                  "act": "Wait until it’s dry, or ask your grown-up to wipe it."
                }
              ],
              "slots": {
                "place": [
                  "floor by the door",
                  "school hallway",
                  "driveway",
                  "parking lot"
                ]
              }
            },
            {
              "front": "You step off the bus, and the ground is covered with puddles.",
              "back": "“Slow feet. It’s slippery.”",
              "act": "Walk slowly and go around the puddles.",
              "say": true
            },
            {
              "front": "You look outside. It’s raining, and it’s time to go to school.",
              "back": "“I need my raincoat.”",
              "act": "Put on your raincoat and rain boots.",
              "say": true,
              "alts": [
                "It’s raining, and you are going to the {place}.",
                "Your grown-up says, “It’s raining. Let’s go to the car.”"
              ],
              "slots": {
                "place": [
                  "store",
                  "bus stop",
                  "library",
                  "doctor"
                ]
              }
            },
            {
              "front": "You hear rain on the roof, and you want to go outside to play.",
              "back": "“I need my raincoat.”",
              "act": "Put on your raincoat and boots. Only play outside if there is no thunder.",
              "say": true
            },
            {
              "front": "The thunder is very loud at night, and you feel scared.",
              "back": "“I’m scared of the storm.”",
              "act": "Go to your grown-up. You are safe inside.",
              "say": true,
              "alts": [
                "{thing} during the storm, and you feel scared.",
                "The storm is so loud you can’t fall asleep."
              ],
              "slots": {
                "thing": [
                  "The lights flicker",
                  "The wind howls",
                  "The rain is very loud",
                  "The windows rattle"
                ]
              }
            },
            {
              "front": "A big flash of lightning lights up your room.",
              "back": "“I’m scared of the storm.”",
              "act": "Tell your grown-up. Stay inside, away from the window.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "storm-outside",
              "kicker": "Step 1",
              "text": "Alex is walking home from a friend’s house when it starts raining hard, and the sidewalk gets slippery with puddles.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-outside",
              "kicker": "What should Alex do?",
              "text": "It’s just rain, no thunder, but the ground is slippery and it’s hard to see. What’s the safest choice?",
              "choices": [
                {
                  "text": "Run the rest of the way home to get out of the rain faster.",
                  "correct": false,
                  "outcome": [
                    "Alex runs fast down the wet, slippery sidewalk.",
                    "Alex’s shoe slides on a puddle, and Alex falls down.",
                    "Alex’s knee gets scraped, and now Alex is wet and sore."
                  ],
                  "feedback": "Running on a wet, slippery sidewalk makes it much easier to fall — walking carefully is safer, even if it takes a bit longer."
                },
                {
                  "text": "Walk carefully, watch for puddles and slippery spots, and stay extra alert near streets since drivers may have trouble seeing you.",
                  "correct": true,
                  "feedback": "Right — walking carefully and staying extra visible to drivers matters a lot in rain, when everyone’s vision is worse."
                },
                {
                  "text": "Take a shortcut through a grassy area that looks like it might flood.",
                  "correct": false,
                  "outcome": [
                    "Alex cuts across the grassy area to get home faster.",
                    "The grass is hiding thick mud and deep puddles.",
                    "Alex’s shoes get stuck, and the shortcut takes even longer."
                  ],
                  "feedback": "Grassy areas can flood or hide uneven, slippery ground — sticking to a familiar, walkable path is safer."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-outside",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "Race you home before we get soaked!"
                },
                {
                  "speaker": "Alex",
                  "text": "Let’s walk carefully instead — running on wet sidewalks is slippery."
                }
              ],
              "choices": [
                {
                  "text": "Race and run as fast as possible.",
                  "correct": false,
                  "outcome": [
                    "Alex races the friend as fast as possible.",
                    "Alex slips on a wet spot and tumbles onto the sidewalk.",
                    "Alex’s hands get scraped, and Alex has to walk home slowly and sore."
                  ],
                  "feedback": "Running on wet sidewalks makes it much easier to slip and fall."
                },
                {
                  "text": "Walk carefully instead.",
                  "correct": true,
                  "feedback": "Yes — walking carefully is the safer choice on wet, slippery ground."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "storm-safe",
              "kicker": "Step 2",
              "text": "Alex walks carefully, avoids the deep puddles, and gets home a little wet but safely.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-safe",
              "kicker": "One more check",
              "text": "Why is it extra important to be visible to drivers when it’s raining?",
              "choices": [
                {
                  "text": "Because rain and gray skies make it harder for drivers to see people walking.",
                  "correct": true,
                  "feedback": "Yes — in rain, drivers’ visibility is already reduced, so being extra noticeable helps keep you safe."
                },
                {
                  "text": "Because rain makes cars go slower automatically, so it doesn’t matter.",
                  "correct": false,
                  "outcome": [
                    "Alex believes rain makes every car slow down.",
                    "Alex steps toward the street without looking carefully.",
                    "A driver doesn’t see Alex in the rain and has to brake hard and honk."
                  ],
                  "feedback": "Rain doesn’t automatically make every driver slow down or notice pedestrians — staying visible is still important."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-safe",
              "lines": [
                {
                  "speaker": "Mom",
                  "text": "You got a little wet but made it home safe."
                },
                {
                  "speaker": "Alex",
                  "text": "Why did I need to be extra careful near the street?"
                }
              ],
              "choices": [
                {
                  "text": "Because drivers have a harder time seeing pedestrians in the rain.",
                  "correct": true,
                  "feedback": "Exactly — reduced visibility means you need to be extra noticeable near streets."
                },
                {
                  "text": "Because cars can’t drive at all when it’s raining.",
                  "correct": false,
                  "outcome": [
                    "Alex believes cars can’t drive when it’s raining.",
                    "Alex walks right by the street without watching for cars.",
                    "A car splashes past very close, and Alex gets soaked with muddy water."
                  ],
                  "feedback": "Cars can absolutely still drive in the rain — that’s exactly why staying visible matters."
                }
              ],
              "replySpeaker": "Mom"
            },
            {
              "type": "decision",
              "illustration": "storm-outside",
              "kicker": "One more check",
              "text": "On another rainy walk, Alex comes to a spot where water is running across the sidewalk and covering it. What should Alex do?",
              "choices": [
                {
                  "text": "Walk through the water quickly, since it looks shallow.",
                  "correct": false,
                  "outcome": [
                    "Alex steps into the water.",
                    "It is deeper and moving faster than it looked.",
                    "Alex’s shoes fill with water, and Alex almost slips."
                  ],
                  "feedback": "Never walk through water that covers the path. It can be deeper or faster than it looks. Turn around and find another way."
                },
                {
                  "text": "Turn around and take a different path, or call a grown-up for help.",
                  "correct": true,
                  "feedback": "Yes — turn around and find another way. Never walk through water that covers the path."
                },
                {
                  "text": "Jump into the water to make a big splash.",
                  "correct": false,
                  "outcome": [
                    "Alex jumps in with a big splash.",
                    "The water is deeper than it looked, and Alex slips.",
                    "Alex gets home soaked, with a scraped knee."
                  ],
                  "feedback": "Water running across the path is not a puddle to play in. Turn around and find another way."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "storm-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Walking carefully in the rain",
                  "right": "Helps you watch for puddles and slippery spots"
                },
                {
                  "left": "Running on a wet sidewalk",
                  "right": "Increases the chance of slipping and falling"
                },
                {
                  "left": "Rain and gray skies",
                  "right": "Make it harder for drivers to see people walking"
                }
              ]
            }
          ],
          "recap": [
            "Rain and wet sidewalks make it easier to slip — walk, don’t run.",
            "Watch for deep puddles, and avoid flooded-looking grassy shortcuts.",
            "Be extra careful near streets — drivers have a harder time seeing in the rain.",
            "It’s okay to get a little wet if it means getting home safely.",
            "Running on wet sidewalks increases the chance of slipping and falling."
          ],
          "flashcards": [
            {
              "front": "You are walking home from a friend’s house, and the sidewalk is wet and slippery.",
              "back": "“I’ll walk, not run, on wet ground.”",
              "act": "Walk carefully and watch for slippery spots.",
              "say": true,
              "alts": [
                "It starts raining hard, and you want to run to the {place}.",
                "Your friend says, “Race you home in the rain!”"
              ],
              "slots": {
                "place": [
                  "bus",
                  "car",
                  "front door",
                  "school door"
                ]
              }
            },
            {
              "front": "The steps outside school are wet from the rain.",
              "back": "“I’ll walk, not run, on wet ground.”",
              "act": "Hold the railing and walk down one step at a time.",
              "say": true
            },
            {
              "front": "You need to cross the street on a gray, rainy day.",
              "back": "“Rain makes it hard for drivers to see me.”",
              "act": "Wear something bright, and wait until cars have stopped before you cross.",
              "say": true,
              "alts": [
                "You are walking {road} in the rain.",
                "Your friend wants to dash across the street in the rain to get out of it faster."
              ],
              "slots": {
                "road": [
                  "along a busy street",
                  "on a road with no sidewalk",
                  "through the parking lot",
                  "up the school driveway"
                ]
              }
            },
            {
              "front": "It’s raining hard, and the car windshields are foggy.",
              "back": "“Rain makes it hard for drivers to see me.”",
              "act": "Stay on the sidewalk and make sure drivers see you before you cross.",
              "say": true
            },
            {
              "front": "On your walk home, a big puddle covers the whole sidewalk.",
              "back": "“Too deep. I’ll go around.”",
              "act": "Go around it or take another way.",
              "say": true,
              "alts": [
                "{water} after the storm.",
                "Your friend wants to splash through a deep puddle by the storm drain."
              ],
              "slots": {
                "water": [
                  "Water covers the path in the park",
                  "Rainwater fills the low spot on your street",
                  "The bike path is under water",
                  "Water covers the sidewalk by the creek"
                ]
              }
            },
            {
              "front": "You can’t see the bottom of a muddy puddle on the path.",
              "back": "“Too deep. I’ll go around.”",
              "act": "Go around it. You can’t tell how deep it is.",
              "say": true
            },
            {
              "front": "You are at soccer practice and hear thunder.",
              "back": "“Thunder means lightning. Let’s go in.”",
              "act": "Go inside a building or a hard-top car and wait.",
              "say": true,
              "alts": [
                "You are {activity} when you hear thunder far away.",
                "Your friend says, “It’s just a little thunder. Let’s finish the game!”"
              ],
              "slots": {
                "activity": [
                  "swimming at the pool",
                  "riding bikes",
                  "playing at the park",
                  "walking the dog"
                ]
              }
            },
            {
              "front": "The sky is getting dark, and you see lightning far away.",
              "back": "“Thunder means lightning. Let’s go in.”",
              "act": "Go inside now. Don’t wait for it to get closer.",
              "say": true
            },
            {
              "front": "After the storm, the creek near your house is full of fast, muddy water.",
              "back": "“Stay back from the fast water.”",
              "act": "Keep far from the edge and tell a grown-up.",
              "say": true,
              "alts": [
                "Your friend wants to {plan} after the rain.",
                "Water is rushing into the storm drain at the end of your street."
              ],
              "slots": {
                "plan": [
                  "throw sticks in the creek",
                  "look over the edge of the ditch",
                  "float a toy boat in the rushing water",
                  "walk along the river bank"
                ]
              }
            },
            {
              "front": "The ditch by the road is full of rushing water.",
              "back": "“Stay back from the fast water.”",
              "act": "Walk on the far side of the path, away from the water.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "storm-outside",
              "kicker": "Step 1",
              "text": "Alex is at home during a big storm when the local weather alert on the TV mentions possible flooding in the area, and Alex notices water starting to pool near the front door.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-outside",
              "kicker": "What should Alex do?",
              "text": "There’s a flood warning and water is starting to collect outside. What’s the safest choice?",
              "choices": [
                {
                  "text": "Go outside to check how deep the water is.",
                  "correct": false,
                  "outcome": [
                    "Alex opens the front door and steps outside to check how deep the water is.",
                    "The water is deeper than it looked, and it tugs hard at Alex’s legs.",
                    "Alex struggles back inside, soaked and frightened, and no grown-up even knew Alex had gone out."
                  ],
                  "feedback": "Floodwater can be deeper, faster-moving, or more dangerous than it looks — it’s safer to stay inside and tell a grown-up."
                },
                {
                  "text": "Tell a grown-up right away about the water and the warning, and stay away from the water and any doors leading outside.",
                  "correct": true,
                  "feedback": "Yes — letting a grown-up know immediately, and staying clear of the water, is the safest response to a flood warning."
                },
                {
                  "text": "Ignore it since it’s probably just a little bit of water.",
                  "correct": false,
                  "outcome": [
                    "Alex decides it’s just a little water and goes back to watching TV.",
                    "While nobody is paying attention, the water keeps creeping closer to the door.",
                    "By the time the family notices, water is seeping inside and there’s much less time to move things or get ready."
                  ],
                  "feedback": "Even a small amount of water outside is worth telling a grown-up about during a flood warning — conditions can change quickly."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-outside",
              "lines": [
                {
                  "speaker": "Sibling",
                  "text": "Should we go outside to see how deep the water is?"
                },
                {
                  "speaker": "Alex",
                  "text": "No, let’s tell Mom and Dad right away instead."
                }
              ],
              "choices": [
                {
                  "text": "Go check the water together.",
                  "correct": false,
                  "outcome": [
                    "Alex and the sibling slip out the door together to check the water.",
                    "The water is deeper than it looked, and the sibling trips on something hidden underneath.",
                    "Now they’re both outside in rising water while Mom and Dad search the house for them."
                  ],
                  "feedback": "Floodwater can be more dangerous than it looks — checking it yourselves isn’t safe."
                },
                {
                  "text": "Tell a grown-up right away and stay away from the water.",
                  "correct": true,
                  "feedback": "Exactly — that’s the safest response to a flood warning."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "storm-safe",
              "kicker": "Step 2",
              "text": "Alex’s family moves important items away from low areas and stays updated on the warning until it’s lifted.",
              "cta": "story_next"
            },
            {
              "type": "sequence",
              "illustration": "storm-safe",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "There was a flood warning, and water started collecting outside.",
                "Alex told a grown-up right away.",
                "Alex stayed away from the water and any doors leading outside."
              ],
              "text": "The water outside keeps rising. What should Alex remember about it?",
              "choices": [
                {
                  "text": "Floodwater is always completely still and shallow, so it’s fine to check.",
                  "correct": false,
                  "outcome": [
                    "Alex believes floodwater is always still and shallow.",
                    "Alex wades in to check, and the water is moving faster than it looked.",
                    "Alex loses balance on something hidden under the surface and has to scramble back, soaked and shaken."
                  ],
                  "feedback": "Floodwater is often unpredictable, not calm and shallow — that’s exactly why it’s safer to avoid it."
                },
                {
                  "text": "It can be deeper, hide hazards, or move faster than it appears, so it’s safer to stay away.",
                  "correct": true,
                  "feedback": "Exactly — floodwater can hide drop-offs, debris, or fast currents."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-safe",
              "lines": [
                {
                  "speaker": "Dad",
                  "text": "Good thing you told us about the water pooling."
                },
                {
                  "speaker": "Alex",
                  "text": "Why can’t we just guess how deep it is by looking?"
                }
              ],
              "choices": [
                {
                  "text": "Because floodwater can be deeper or faster-moving than it looks.",
                  "correct": true,
                  "feedback": "Exactly right — looks can be deceiving, so it’s never safe to guess."
                },
                {
                  "text": "Because floodwater is always shallow and safe to check.",
                  "correct": false,
                  "outcome": [
                    "Alex believes floodwater is always shallow and safe to check.",
                    "Alex guesses the depth by looking and steps off the porch.",
                    "The water is much deeper than it looked, and Alex ends up soaked to the waist and has to wade back to the porch."
                  ],
                  "feedback": "That’s not true — floodwater is often unpredictable and can hide real danger."
                }
              ],
              "replySpeaker": "Dad"
            },
            {
              "type": "decision",
              "illustration": "storm-safe",
              "kicker": "Last check",
              "text": "If a flood warning is lifted, what should you still do before assuming everything’s back to normal?",
              "choices": [
                {
                  "text": "Wait for a trusted adult to confirm it’s safe.",
                  "correct": true,
                  "feedback": "Exactly — a trusted adult’s confirmation is what tells you it’s really safe again."
                },
                {
                  "text": "Immediately go check everything yourself.",
                  "correct": false,
                  "outcome": [
                    "As soon as the warning is lifted, Alex runs outside alone to check everything.",
                    "The yard is still muddy and slippery, with a deep dip hidden under a puddle.",
                    "Alex slips and scrapes a knee, and no grown-up is there to help."
                  ],
                  "feedback": "Checking it yourself first isn’t safe — wait for a trusted adult to confirm it."
                }
              ]
            }
          ],
          "recap": [
            "During a flood warning, stay inside and away from the water.",
            "Tell a grown-up right away if you notice water pooling or rising.",
            "Floodwater can be deeper, faster, or more dangerous than it looks — never go check it yourself.",
            "Stay updated on warnings until a trusted adult says it’s safe.",
            "Even after a warning lifts, wait for a trusted adult to confirm it’s truly safe."
          ],
          "flashcards": [
            {
              "front": "You are walking home, and water is covering the road ahead.",
              "back": "“Turn around, don’t drown.”",
              "act": "Turn back and find another way. Never walk or ride through flood water.",
              "say": true,
              "alts": [
                {
                  "front": "A friend is driving you home and wants to drive through {water}.",
                  "act": "Ask them to turn around and find another road."
                },
                "You are riding your bike, and {water} is blocking the path."
              ],
              "slots": {
                "water": [
                  "a flooded underpass",
                  "water covering the road",
                  "a flooded low bridge"
                ]
              }
            },
            {
              "front": "A friend says, “The water on the road is only a few inches. Let’s walk through it.”",
              "back": "“Turn around, don’t drown.”",
              "act": "Find another way. Moving water can knock you down, and it can be deeper than it looks.",
              "say": true
            },
            {
              "front": "A weather alert on your phone says there is a flood warning for your area.",
              "back": "“There’s a flood warning. Did you see it?”",
              "act": "Show an adult the alert, and stay away from the water.",
              "say": true,
              "alts": [
                "The TV news says there is a flood warning, and {sign}.",
                "You are home with your older cousin when a flood warning alarm sounds on both your phones."
              ],
              "slots": {
                "sign": [
                  "water is pooling by the front door",
                  "the street outside is filling with water",
                  "water is coming into the basement"
                ]
              }
            },
            {
              "front": "You hear a weather alarm on the radio while your parent is busy in another room.",
              "back": "“There’s a flood warning. Did you see it?”",
              "act": "Go tell your parent right away and listen to the plan together.",
              "say": true
            },
            {
              "front": "The rain stops, and your friends want to go right back into the pool.",
              "back": "“Let’s wait 30 minutes after the thunder.”",
              "act": "Stay inside until 30 minutes pass with no thunder.",
              "say": true,
              "alts": [
                "The storm moves on, and your friends want to {plan} right away.",
                "The sun comes out, but you just heard thunder a few minutes ago."
              ],
              "slots": {
                "plan": [
                  "finish the soccer game",
                  "go back to the lake",
                  "go hiking",
                  "get back on the bikes"
                ]
              }
            },
            {
              "front": "Your coach is about to restart practice, but you heard thunder five minutes ago.",
              "back": "“Let’s wait 30 minutes after the thunder.”",
              "act": "Tell the coach. Stay inside until 30 minutes pass with no thunder.",
              "say": true
            },
            {
              "front": "After the storm, you see a power line lying on the sidewalk.",
              "back": "“Power line down! Stay back!”",
              "act": "Stay far away and tell an adult to call 911.",
              "say": true,
              "alts": [
                "After the storm, a power line is {where}.",
                "Your friend wants to walk closer to look at a fallen wire."
              ],
              "slots": {
                "where": [
                  "hanging low over the street",
                  "touching a puddle",
                  "lying across a fence",
                  "tangled in a fallen tree"
                ]
              }
            },
            {
              "front": "A tree fell in the storm and pulled a wire down into your yard.",
              "back": "“Power line down! Stay back!”",
              "act": "Stay inside or far away, and have an adult call 911.",
              "say": true
            },
            {
              "front": "The flood warning is lifted, and your friend wants to check out the flooded yard.",
              "back": "“I’ll wait until an adult says it’s safe.”",
              "act": "Stay inside and away from the water until an adult checks.",
              "say": true,
              "alts": [
                "After the storm, {thing}.",
                "The rain stopped, and a friend texts, “Come see how high the river is!”"
              ],
              "slots": {
                "thing": [
                  "there is water in the basement",
                  "the garage floor is flooded",
                  "the back yard is full of standing water"
                ]
              }
            },
            {
              "front": "The power is back on after the storm, but there is still water on the floor.",
              "back": "“I’ll wait until an adult says it’s safe.”",
              "act": "Stay out of the water and don’t touch anything electric.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What should you do the moment you hear thunder?",
        "back": "Go inside right away — “When thunder roars, go indoors.”"
      },
      {
        "front": "Is it safe to stand under a tall tree during a storm?",
        "back": "No — tall trees can attract lightning."
      },
      {
        "front": "Why should you walk, not run, on a wet sidewalk?",
        "back": "Because running on a slippery, wet surface makes it much easier to fall."
      },
      {
        "front": "Why is it extra important to be visible to drivers in the rain?",
        "back": "Because rain and gray skies make it harder for drivers to see people walking."
      },
      {
        "front": "You notice floodwater pooling near your home. What should you do?",
        "back": "Tell a grown-up right away and stay away from the water."
      },
      {
        "front": "Why can floodwater be more dangerous than it looks?",
        "back": "It can be deeper, faster, or hide hazards you can’t see."
      }
    ],
    "video": {
      "youtubeId": "aCdLPJqAoUw",
      "title": "Staying safe in storms",
      "checkpoints": [
        {
          "time": 20,
          "question": "The character hears thunder while playing outside. What should they do?",
          "choices": [
            {
              "text": "Go inside right away.",
              "correct": true
            },
            {
              "text": "Keep playing since it’s just a little rain.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "The sidewalk is wet and slippery. What’s the safest way to walk?",
          "choices": [
            {
              "text": "Walk carefully and watch for puddles.",
              "correct": true
            },
            {
              "text": "Run to get home faster.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Cómo mantenerse seguro en mal tiempo",
    "tagline": "Qué hacer durante lluvia, truenos y tormentas.",
    "practicePrompt": "Esta semana, habla con un adulto sobre qué hacer si escuchas truenos mientras estás afuera.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "storm-outside",
              "kicker": "Paso 1",
              "text": "Alex está jugando afuera cuando de repente empieza a llover fuerte, y Alex escucha un trueno retumbar a la distancia.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-outside",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Está lloviendo y hay truenos. ¿Qué es lo más seguro que se puede hacer?",
              "choices": [
                {
                  "text": "Seguir jugando afuera ya que es solo un poco de lluvia.",
                  "correct": false,
                  "outcome": [
                    "Alex sigue jugando afuera.",
                    "Los truenos suenan más fuerte y más cerca.",
                    "Alex sigue afuera en la tormenta."
                  ],
                  "feedback": "Un trueno significa que hay un rayo cerca — incluso con poca lluvia, escuchar truenos significa que es momento de entrar."
                },
                {
                  "text": "Entrar de inmediato, lejos de las ventanas, hasta que pase la tormenta.",
                  "correct": true,
                  "feedback": "Sí — entrar en cuanto escuchas un trueno es lo más seguro."
                },
                {
                  "text": "Quedarse debajo de un árbol alto hasta que deje de llover.",
                  "correct": false,
                  "outcome": [
                    "Alex se queda debajo de un árbol alto.",
                    "Un rayo brilla muy cerca.",
                    "Truena fuerte, y Alex sigue afuera en vez de estar a salvo adentro."
                  ],
                  "feedback": "Los árboles altos pueden atraer los rayos — quedarse debajo de uno durante una tormenta no es seguro. Entrar es lo mejor."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-outside",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "¡Es solo un poco de lluvia, sigamos jugando!"
                },
                {
                  "speaker": "Alex",
                  "text": "No, escucho truenos — deberíamos entrar."
                }
              ],
              "choices": [
                {
                  "text": "Estar de acuerdo y seguir jugando afuera.",
                  "correct": false,
                  "outcome": [
                    "Alex y su amigo siguen jugando.",
                    "El trueno retumba todavía más fuerte.",
                    "Ahora los dos están afuera en la tormenta."
                  ],
                  "feedback": "Un trueno significa que hay un rayo cerca — es momento de entrar, no de seguir jugando."
                },
                {
                  "text": "Estar de acuerdo con Alex y entrar.",
                  "correct": true,
                  "feedback": "Sí — entrar en cuanto escuchas un trueno es exactamente lo correcto."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "storm-safe",
              "kicker": "Paso 2",
              "text": "Alex entra, se seca, y observa la tormenta con seguridad desde una ventana, a distancia.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-safe",
              "kicker": "Una pregunta más",
              "text": "Una buena regla para recordar es “Si hay truenos, adentro.” ¿Por qué tiene sentido esa regla?",
              "choices": [
                {
                  "text": "Porque escuchar truenos significa que el rayo está lo suficientemente cerca para ser peligroso.",
                  "correct": true,
                  "feedback": "Exactamente — si puedes escuchar un trueno, el rayo está lo suficientemente cerca como para que sea momento de estar adentro."
                },
                {
                  "text": "Porque los truenos significan que va a nevar.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que los truenos significan nieve.",
                    "Alex espera afuera para ver la nieve.",
                    "No llega la nieve, pero sí llegan los rayos."
                  ],
                  "feedback": "Los truenos están relacionados con los rayos, no con la nieve — lo importante es que significa que hay un rayo cerca."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-safe",
              "lines": [
                {
                  "speaker": "Mamá",
                  "text": "Hiciste bien en entrar en cuanto escuchaste el trueno."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Qué pasa si solo veo un rayo pero todavía no escucho un trueno?"
                }
              ],
              "choices": [
                {
                  "text": "Esperar afuera hasta escuchar también un trueno.",
                  "correct": false,
                  "outcome": [
                    "Alex espera afuera hasta oír un trueno.",
                    "Otro rayo brilla, ahora más cerca.",
                    "Alex sigue afuera mientras el peligro está cerca."
                  ],
                  "feedback": "Ver un rayo ya significa que el peligro está cerca — no esperes al trueno para entrar."
                },
                {
                  "text": "Entrar de todas formas, ya que un rayo visible es también un peligro.",
                  "correct": true,
                  "feedback": "Exactamente correcto — ver un rayo ya es razón suficiente para entrar."
                }
              ],
              "replySpeaker": "Mamá"
            },
            {
              "type": "decision",
              "illustration": "storm-safe",
              "kicker": "Una pregunta más",
              "text": "La lluvia para, pero Alex todavía escucha truenos. Un amigo pregunta: “¿Ya podemos salir otra vez?” ¿Qué debe hacer Alex?",
              "choices": [
                {
                  "text": "Salir otra vez a jugar.",
                  "correct": false,
                  "outcome": [
                    "Alex sale.",
                    "Alex escucha otro trueno.",
                    "Mamá le dice a Alex que vuelva a entrar."
                  ],
                  "feedback": "Si todavía escuchas truenos, quédate adentro. Espera a que un adulto diga que es seguro."
                },
                {
                  "text": "Quedarse adentro hasta que un adulto diga que es seguro.",
                  "correct": true,
                  "feedback": "Sí — si todavía escuchas truenos, quédate adentro. Un adulto te dirá cuándo es seguro."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "storm-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "“Si hay truenos, adentro”",
                  "right": "Una regla para recordar durante las tormentas"
                },
                {
                  "left": "Escuchar truenos",
                  "right": "Significa que el rayo está lo bastante cerca para ser peligroso"
                },
                {
                  "left": "Quedarse bajo un árbol alto",
                  "right": "No es seguro durante una tormenta"
                }
              ]
            }
          ],
          "recap": [
            "Cuando escuches un trueno, entra de inmediato — “Si hay truenos, adentro.”",
            "No te quedes debajo de árboles altos durante una tormenta.",
            "Espera 30 minutos después del último trueno antes de volver a salir.",
            "Observar una tormenta desde adentro, por una ventana, es una forma segura de verla.",
            "Ver un rayo, incluso sin escuchar un trueno todavía, también es razón para entrar."
          ],
          "flashcards": [
            {
              "front": "Estás jugando afuera y oyes un trueno.",
              "back": "“¡Si hay truenos, adentro!”",
              "act": "Entra con tu mamá o tu papá de inmediato.",
              "say": true,
              "alts": [
                "Estás en {place} y oyes un trueno.",
                "Ves un relámpago en el cielo mientras juegas afuera."
              ],
              "slots": {
                "place": [
                  "el parque",
                  "los juegos",
                  "la piscina",
                  "la playa",
                  "la cancha de fútbol"
                ]
              }
            },
            {
              "front": "Llegan nubes oscuras, y oyes un ruido fuerte en el cielo.",
              "back": "“¡Si hay truenos, adentro!”",
              "act": "Entra de inmediato y aléjate de las ventanas.",
              "say": true
            },
            {
              "front": "Empieza una tormenta. Tu amigo dice: “¡Vamos a escondernos debajo del árbol grande!”",
              "back": "“¡Debajo de un árbol no!”",
              "act": "Entra a un edificio o a un carro con tu mamá o tu papá.",
              "say": true,
              "alts": [
                "Hay truenos en {place}. {who} corre a pararse debajo de un árbol alto.",
                "Tu amigo quiere esperar a que pase la tormenta debajo de un árbol alto."
              ],
              "slots": {
                "place": [
                  "el parque",
                  "los juegos",
                  "el campamento"
                ],
                "who": [
                  "Tu amigo",
                  "Tu primo",
                  "Tu hermano",
                  "Tu hermana"
                ]
              }
            },
            {
              "front": "Está lloviendo fuerte con truenos, y lo único que da sombra cerca es un árbol alto.",
              "back": "“¡Debajo de un árbol no!”",
              "act": "Mejor entra a un edificio o a un carro.",
              "say": true
            },
            {
              "front": "La acera está mojada por la lluvia.",
              "back": "“Despacito. Está resbaloso.”",
              "act": "Camina despacio, con pasos cortos.",
              "say": true,
              "alts": [
                "{place} está mojado por la lluvia.",
                {
                  "front": "El tobogán del parque está mojado después de la lluvia.",
                  "act": "Espera a que se seque, o pídele a tu mamá o tu papá que lo seque."
                }
              ],
              "slots": {
                "place": [
                  "El piso junto a la puerta",
                  "El pasillo de la escuela",
                  "El camino de la entrada",
                  "El estacionamiento"
                ]
              }
            },
            {
              "front": "Te bajas del autobús, y el piso está lleno de charcos.",
              "back": "“Despacito. Está resbaloso.”",
              "act": "Camina despacio y rodea los charcos.",
              "say": true
            },
            {
              "front": "Miras afuera. Está lloviendo, y es hora de ir a la escuela.",
              "back": "“Necesito mi impermeable.”",
              "act": "Ponte el impermeable y las botas de lluvia.",
              "say": true,
              "alts": [
                "Está lloviendo, y vas a ir {place}.",
                "Tu mamá dice: “Está lloviendo. Vamos al carro.”"
              ],
              "slots": {
                "place": [
                  "a la tienda",
                  "a la parada del autobús",
                  "a la biblioteca",
                  "al doctor"
                ]
              }
            },
            {
              "front": "Oyes la lluvia en el techo, y quieres salir a jugar.",
              "back": "“Necesito mi impermeable.”",
              "act": "Ponte el impermeable y las botas. Juega afuera solo si no hay truenos.",
              "say": true
            },
            {
              "front": "En la noche los truenos suenan muy fuerte, y sientes miedo.",
              "back": "“Me da miedo la tormenta.”",
              "act": "Ve con tu mamá o tu papá. Adentro estás a salvo.",
              "say": true,
              "alts": [
                "{thing} durante la tormenta, y sientes miedo.",
                "La tormenta hace tanto ruido que no te puedes dormir."
              ],
              "slots": {
                "thing": [
                  "Las luces parpadean",
                  "El viento sopla muy fuerte",
                  "La lluvia suena muy fuerte",
                  "Las ventanas vibran"
                ]
              }
            },
            {
              "front": "Un relámpago grande ilumina tu cuarto.",
              "back": "“Me da miedo la tormenta.”",
              "act": "Avísale a tu mamá o tu papá. Quédate adentro, lejos de la ventana.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "storm-outside",
              "kicker": "Paso 1",
              "text": "Alex camina de vuelta a casa desde la casa de un amigo cuando empieza a llover fuerte, y la acera se vuelve resbalosa con charcos.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-outside",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Es solo lluvia, sin truenos, pero el suelo está resbaloso y es difícil ver. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Correr el resto del camino a casa para salir de la lluvia más rápido.",
                  "correct": false,
                  "outcome": [
                    "Alex corre rápido por la acera mojada y resbalosa.",
                    "El zapato de Alex se resbala en un charco, y Alex se cae.",
                    "Alex se raspa la rodilla, y ahora tiene la ropa empapada y le duele."
                  ],
                  "feedback": "Correr en una acera mojada y resbalosa hace que sea mucho más fácil caerse — caminar con cuidado es más seguro, aunque tome un poco más de tiempo."
                },
                {
                  "text": "Caminar con cuidado, fijarse en los charcos y lugares resbalosos, y estar muy alerta cerca de las calles, ya que a los conductores les puede costar verte.",
                  "correct": true,
                  "feedback": "Correcto — caminar con cuidado y asegurarte de que los conductores te vean importa mucho con lluvia, cuando todos ven peor."
                },
                {
                  "text": "Tomar un atajo por un área de pasto que parece que podría inundarse.",
                  "correct": false,
                  "outcome": [
                    "Alex toma el atajo por el área de pasto para llegar más rápido.",
                    "El pasto esconde lodo espeso y charcos profundos.",
                    "Los zapatos de Alex se atoran, y el atajo tarda todavía más."
                  ],
                  "feedback": "Las áreas de pasto pueden inundarse u ocultar suelo desnivelado y resbaloso — quedarte en un camino conocido y transitable es más seguro."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-outside",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "¡Corramos a casa antes de mojarnos más!"
                },
                {
                  "speaker": "Alex",
                  "text": "Mejor caminemos con cuidado — correr en aceras mojadas es resbaloso."
                }
              ],
              "choices": [
                {
                  "text": "Competir y correr lo más rápido posible.",
                  "correct": false,
                  "outcome": [
                    "Alex compite con su amigo y corre lo más rápido posible.",
                    "Alex se resbala en un lugar mojado y se cae en la acera.",
                    "Alex se raspa las manos y tiene que caminar a casa despacio, con dolor."
                  ],
                  "feedback": "Correr en aceras mojadas hace que sea mucho más fácil resbalar y caer."
                },
                {
                  "text": "Mejor caminar con cuidado.",
                  "correct": true,
                  "feedback": "Sí — caminar con cuidado es la opción más segura en suelo mojado y resbaloso."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "storm-safe",
              "kicker": "Paso 2",
              "text": "Alex camina con cuidado, evita los charcos profundos, y llega a casa a salvo, aunque con la ropa un poco mojada.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-safe",
              "kicker": "Una pregunta más",
              "text": "¿Por qué es muy importante que los conductores te vean cuando está lloviendo?",
              "choices": [
                {
                  "text": "Porque la lluvia y el cielo gris hacen más difícil que los conductores vean a las personas caminando.",
                  "correct": true,
                  "feedback": "Sí — con lluvia, los conductores ya ven menos, así que hacerte notar ayuda a mantenerte a salvo."
                },
                {
                  "text": "Porque la lluvia hace que los carros vayan más lento automáticamente, así que no importa.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que la lluvia hace que todos los carros vayan más lento.",
                    "Alex se acerca a la calle sin mirar con cuidado.",
                    "Un conductor no ve a Alex por la lluvia y tiene que frenar fuerte y tocar la bocina."
                  ],
                  "feedback": "La lluvia no hace que todos los conductores vayan más lento o vean a los peatones — sigue siendo importante que te vean."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-safe",
              "lines": [
                {
                  "speaker": "Mamá",
                  "text": "Te mojaste un poco, pero llegaste a casa a salvo."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Por qué debía tener más cuidado cerca de la calle?"
                }
              ],
              "choices": [
                {
                  "text": "Porque a los conductores les cuesta más ver a los peatones con lluvia.",
                  "correct": true,
                  "feedback": "Exactamente — como los conductores ven menos, necesitas hacerte notar más cerca de las calles."
                },
                {
                  "text": "Porque los carros no pueden manejar en absoluto cuando llueve.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que los carros no pueden manejar cuando llueve.",
                    "Alex camina junto a la calle sin fijarse en los carros.",
                    "Un carro pasa salpicando muy cerca, y Alex termina con la ropa empapada de agua sucia."
                  ],
                  "feedback": "Los carros sí pueden seguir manejando en la lluvia — precisamente por eso ser visible importa."
                }
              ],
              "replySpeaker": "Mamá"
            },
            {
              "type": "decision",
              "illustration": "storm-outside",
              "kicker": "Una pregunta más",
              "text": "En otra caminata con lluvia, Alex llega a un lugar donde el agua corre por encima de la acera y la cubre. ¿Qué debe hacer Alex?",
              "choices": [
                {
                  "text": "Cruzar el agua rápido, porque se ve poco profunda.",
                  "correct": false,
                  "outcome": [
                    "Alex pisa el agua.",
                    "Está más profunda y corre más rápido de lo que parecía.",
                    "Los zapatos de Alex se llenan de agua, y Alex casi se resbala."
                  ],
                  "feedback": "Nunca camines por agua que cubre el camino. Puede estar más profunda o correr más rápido de lo que parece. Da la vuelta y busca otro camino."
                },
                {
                  "text": "Dar la vuelta y tomar otro camino, o llamar a un adulto para pedir ayuda.",
                  "correct": true,
                  "feedback": "Sí — da la vuelta y busca otro camino. Nunca camines por agua que cubre el camino."
                },
                {
                  "text": "Saltar al agua para salpicar mucho.",
                  "correct": false,
                  "outcome": [
                    "Alex salta y salpica mucho.",
                    "El agua está más profunda de lo que parecía, y Alex se resbala.",
                    "Alex llega a casa con la ropa empapada y un raspón en la rodilla."
                  ],
                  "feedback": "El agua que corre por el camino no es un charco para jugar. Da la vuelta y busca otro camino."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "storm-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Caminar con cuidado bajo la lluvia",
                  "right": "Te ayuda a notar charcos y lugares resbalosos"
                },
                {
                  "left": "Correr en una acera mojada",
                  "right": "Aumenta la posibilidad de resbalar y caer"
                },
                {
                  "left": "La lluvia y el cielo gris",
                  "right": "Hacen más difícil que los conductores vean a los peatones"
                }
              ]
            }
          ],
          "recap": [
            "La lluvia y las aceras mojadas hacen que sea más fácil resbalar — camina, no corras.",
            "Ten cuidado con los charcos profundos, y evita atajos de pasto que parezcan inundados.",
            "Ten mucho cuidado cerca de las calles — a los conductores les cuesta más ver con la lluvia.",
            "Está bien mojarte un poco si eso significa llegar a casa con seguridad.",
            "Correr en aceras mojadas aumenta la posibilidad de resbalar y caer."
          ],
          "flashcards": [
            {
              "front": "Vas caminando a casa desde la casa de un amigo, y la acera está mojada y resbalosa.",
              "back": "“En el piso mojado, camino y no corro.”",
              "act": "Camina con cuidado y fíjate en los lugares resbalosos.",
              "say": true,
              "alts": [
                "Empieza a llover fuerte, y quieres correr hasta {place}.",
                "Tu amigo dice: “¡Te echo una carrera hasta la casa bajo la lluvia!”"
              ],
              "slots": {
                "place": [
                  "el autobús",
                  "el carro",
                  "la puerta de la casa",
                  "la escuela"
                ]
              }
            },
            {
              "front": "Los escalones afuera de la escuela están mojados por la lluvia.",
              "back": "“En el piso mojado, camino y no corro.”",
              "act": "Agárrate del barandal y baja un escalón a la vez.",
              "say": true
            },
            {
              "front": "Tienes que cruzar la calle en un día gris y lluvioso.",
              "back": "“Con la lluvia, a los conductores les cuesta verme.”",
              "act": "Usa algo de color brillante, y espera a que los carros se detengan antes de cruzar.",
              "say": true,
              "alts": [
                "Vas caminando por {road} bajo la lluvia.",
                "Tu amigo quiere cruzar corriendo la calle para salir rápido de la lluvia."
              ],
              "slots": {
                "road": [
                  "una calle con mucho tráfico",
                  "un camino sin acera",
                  "el estacionamiento",
                  "la entrada de la escuela"
                ]
              }
            },
            {
              "front": "Está lloviendo fuerte, y los parabrisas de los carros están empañados.",
              "back": "“Con la lluvia, a los conductores les cuesta verme.”",
              "act": "Quédate en la acera y asegúrate de que los conductores te vean antes de cruzar.",
              "say": true
            },
            {
              "front": "De camino a casa, un charco grande cubre toda la acera.",
              "back": "“Está muy hondo. Le doy la vuelta.”",
              "act": "Rodéalo o toma otro camino.",
              "say": true,
              "alts": [
                "{water} después de la tormenta.",
                "Tu amigo quiere chapotear en un charco hondo junto a la coladera."
              ],
              "slots": {
                "water": [
                  "El agua cubre el camino del parque",
                  "El agua de lluvia llena la parte baja de tu calle",
                  "La ciclovía está bajo el agua",
                  "El agua cubre la acera junto al arroyo"
                ]
              }
            },
            {
              "front": "No puedes ver el fondo de un charco de lodo en el camino.",
              "back": "“Está muy hondo. Le doy la vuelta.”",
              "act": "Rodéalo. No sabes qué tan hondo es.",
              "say": true
            },
            {
              "front": "Estás en el entrenamiento de fútbol y oyes un trueno.",
              "back": "“Si hay truenos, hay rayos. Vamos adentro.”",
              "act": "Entra a un edificio o a un carro con techo de metal y espera.",
              "say": true,
              "alts": [
                "Estás {activity} cuando oyes un trueno a lo lejos.",
                "Tu amigo dice: “Es solo un truenito. ¡Terminemos el partido!”"
              ],
              "slots": {
                "activity": [
                  "nadando en la piscina",
                  "andando en bici",
                  "jugando en el parque",
                  "paseando al perro"
                ]
              }
            },
            {
              "front": "El cielo se está poniendo oscuro, y ves rayos a lo lejos.",
              "back": "“Si hay truenos, hay rayos. Vamos adentro.”",
              "act": "Entra ahora. No esperes a que se acerquen.",
              "say": true
            },
            {
              "front": "Después de la tormenta, el arroyo cerca de tu casa está lleno de agua rápida y lodosa.",
              "back": "“Lejos del agua que corre rápido.”",
              "act": "Mantente lejos de la orilla y avísale a un adulto.",
              "say": true,
              "alts": [
                "Tu amigo quiere {plan} después de la lluvia.",
                "El agua entra con fuerza a la coladera al final de tu calle."
              ],
              "slots": {
                "plan": [
                  "tirar palitos al arroyo",
                  "asomarse a la orilla de la zanja",
                  "echar un barquito en el agua que corre",
                  "caminar por la orilla del río"
                ]
              }
            },
            {
              "front": "La zanja junto a la calle está llena de agua que corre rápido.",
              "back": "“Lejos del agua que corre rápido.”",
              "act": "Camina por el lado del camino que está más lejos del agua.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "storm-outside",
              "kicker": "Paso 1",
              "text": "Alex está en casa durante una tormenta grande cuando la alerta meteorológica local en la televisión menciona una posible inundación en la zona, y Alex nota que empieza a acumularse agua cerca de la puerta principal.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "storm-outside",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Hay una alerta de inundación y el agua empieza a acumularse afuera. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Salir a revisar qué tan profunda está el agua.",
                  "correct": false,
                  "outcome": [
                    "Alex abre la puerta principal y sale a revisar qué tan profunda está el agua.",
                    "El agua es más profunda de lo que parecía, y jala con fuerza las piernas de Alex.",
                    "Alex logra volver adentro, con la ropa empapada y mucho miedo, y ningún adulto sabía que había salido."
                  ],
                  "feedback": "El agua de una inundación puede ser más profunda, más rápida, o más peligrosa de lo que parece — es más seguro quedarse adentro y avisarle a un adulto."
                },
                {
                  "text": "Avisarle a un adulto de inmediato sobre el agua y la alerta, y mantenerse lejos del agua y de cualquier puerta que dé afuera.",
                  "correct": true,
                  "feedback": "Sí — avisarle a un adulto de inmediato, y mantenerse lejos del agua, es la respuesta más segura a una alerta de inundación."
                },
                {
                  "text": "Ignorarlo porque probablemente es solo un poco de agua.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que es solo un poco de agua y vuelve a ver la televisión.",
                    "Mientras nadie presta atención, el agua sigue acercándose a la puerta.",
                    "Cuando la familia se da cuenta, el agua ya está entrando y hay mucho menos tiempo para mover cosas o prepararse."
                  ],
                  "feedback": "Incluso una pequeña cantidad de agua afuera vale la pena contársela a un adulto durante una alerta de inundación — las condiciones pueden cambiar rápido."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-outside",
              "lines": [
                {
                  "speaker": "Hermano",
                  "text": "¿Salimos a ver qué tan profunda está el agua?"
                },
                {
                  "speaker": "Alex",
                  "text": "No, mejor avisémosle a mamá y papá de inmediato."
                }
              ],
              "choices": [
                {
                  "text": "Salir a revisar el agua juntos.",
                  "correct": false,
                  "outcome": [
                    "Alex y su hermano salen juntos por la puerta a revisar el agua.",
                    "El agua es más profunda de lo que parecía, y el hermano se tropieza con algo escondido debajo.",
                    "Ahora los dos están afuera en el agua que sube, mientras mamá y papá los buscan por toda la casa."
                  ],
                  "feedback": "El agua de una inundación puede ser más peligrosa de lo que parece — revisarla ustedes mismos no es seguro."
                },
                {
                  "text": "Avisarle a un adulto de inmediato y mantenerse alejados del agua.",
                  "correct": true,
                  "feedback": "Exactamente — esa es la respuesta más segura a una alerta de inundación."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "storm-safe",
              "kicker": "Paso 2",
              "text": "La familia de Alex mueve las cosas importantes lejos de las áreas bajas y se mantiene informada sobre la alerta hasta que se levanta.",
              "cta": "story_next"
            },
            {
              "type": "sequence",
              "illustration": "storm-safe",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Había una alerta de inundación, y el agua empezó a acumularse afuera.",
                "Alex le avisó a un adulto de inmediato.",
                "Alex se mantuvo lejos del agua y de las puertas que dan hacia afuera."
              ],
              "text": "El agua afuera sigue subiendo. ¿Qué debería recordar Alex sobre ella?",
              "choices": [
                {
                  "text": "El agua de una inundación siempre está completamente quieta y poco profunda, así que está bien revisarla.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que el agua de una inundación siempre está quieta y poco profunda.",
                    "Alex se mete a revisarla, y el agua se mueve más rápido de lo que parecía.",
                    "Alex pierde el equilibrio con algo escondido bajo el agua y tiene que regresar como puede, con la ropa empapada y temblando de miedo."
                  ],
                  "feedback": "El agua de una inundación suele ser impredecible, no tranquila y poco profunda — por eso es más seguro evitarla."
                },
                {
                  "text": "Puede ser más profunda, ocultar peligros, o moverse más rápido de lo que parece, así que es más seguro mantenerse lejos.",
                  "correct": true,
                  "feedback": "Exactamente — el agua de una inundación puede ocultar desniveles, escombros, o corrientes rápidas."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "storm-safe",
              "lines": [
                {
                  "speaker": "Papá",
                  "text": "Qué bueno que nos avisaste del agua que se estaba acumulando."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Por qué no podemos adivinar qué tan profunda está con solo mirarla?"
                }
              ],
              "choices": [
                {
                  "text": "Porque el agua de una inundación puede ser más profunda o rápida de lo que parece.",
                  "correct": true,
                  "feedback": "Exactamente correcto — las apariencias pueden engañar, así que nunca es seguro adivinar."
                },
                {
                  "text": "Porque el agua de una inundación siempre es poco profunda y segura de revisar.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que el agua de la inundación siempre es poco profunda y segura de revisar.",
                    "Alex adivina la profundidad mirándola y baja del porche.",
                    "El agua es mucho más profunda de lo que parecía: a Alex le llega hasta la cintura, y tiene que regresar con dificultad al porche."
                  ],
                  "feedback": "Eso no es cierto — el agua de una inundación suele ser impredecible y puede ocultar peligro real."
                }
              ],
              "replySpeaker": "Papá"
            },
            {
              "type": "decision",
              "illustration": "storm-safe",
              "kicker": "Última pregunta",
              "text": "Si se levanta una alerta de inundación, ¿qué deberías hacer antes de asumir que todo volvió a la normalidad?",
              "choices": [
                {
                  "text": "Esperar a que un adulto de confianza confirme que es seguro.",
                  "correct": true,
                  "feedback": "Exactamente — la confirmación de un adulto de confianza es lo que te dice que realmente es seguro otra vez."
                },
                {
                  "text": "Ir de inmediato a revisar todo por tu cuenta.",
                  "correct": false,
                  "outcome": [
                    "En cuanto se levanta la alerta, Alex sale sin ningún adulto a revisar todo.",
                    "El patio sigue lleno de lodo y resbaloso, con un hoyo profundo escondido bajo un charco.",
                    "Alex se resbala y se raspa la rodilla, y no hay ningún adulto ahí para ayudar."
                  ],
                  "feedback": "Revisarlo por tu cuenta primero no es seguro — espera a que un adulto de confianza lo confirme."
                }
              ]
            }
          ],
          "recap": [
            "Durante una alerta de inundación, quédate adentro y alejado del agua.",
            "Avísale a un adulto de inmediato si notas que se acumula o sube el agua.",
            "El agua de una inundación puede ser más profunda, más rápida, o más peligrosa de lo que parece — nunca vayas a revisarla tú mismo.",
            "Mantente informado sobre las alertas hasta que un adulto de confianza diga que es seguro.",
            "Incluso después de que se levante una alerta, espera a que un adulto de confianza confirme que es realmente seguro."
          ],
          "flashcards": [
            {
              "front": "Vas caminando a casa, y el agua cubre la calle de enfrente.",
              "back": "“Date la vuelta, no te ahogues.”",
              "act": "Regresa y busca otro camino. Nunca camines ni pases en bici por agua de inundación.",
              "say": true,
              "alts": [
                {
                  "front": "Un amigo te lleva a casa en su carro y quiere pasar por {water}.",
                  "act": "Pídele que se dé la vuelta y busque otra calle."
                },
                "Vas en bici, y {water} bloquea el camino."
              ],
              "slots": {
                "water": [
                  "un paso a desnivel inundado",
                  "el agua que cubre la calle",
                  "un puente bajo inundado"
                ]
              }
            },
            {
              "front": "Un amigo dice: “El agua en la calle solo tiene unos centímetros. Vamos a cruzarla.”",
              "back": "“Date la vuelta, no te ahogues.”",
              "act": "Busca otro camino. El agua que corre te puede tumbar y puede estar más honda de lo que parece.",
              "say": true
            },
            {
              "front": "Una alerta del clima en tu teléfono dice que hay aviso de inundación en tu zona.",
              "back": "“Hay un aviso de inundación. ¿Ya lo viste?”",
              "act": "Enséñale la alerta a un adulto y mantente lejos del agua.",
              "say": true,
              "alts": [
                "En las noticias dicen que hay aviso de inundación, y {sign}.",
                "Estás en casa con tu primo mayor cuando suena una alerta de inundación en los teléfonos de los dos."
              ],
              "slots": {
                "sign": [
                  "se está juntando agua junto a la puerta",
                  "la calle de afuera se está llenando de agua",
                  "está entrando agua al sótano"
                ]
              }
            },
            {
              "front": "Oyes una alarma del clima en el radio mientras tu mamá está ocupada en otro cuarto.",
              "back": "“Hay un aviso de inundación. ¿Ya lo viste?”",
              "act": "Ve a avisarle de inmediato y escuchen juntos el plan.",
              "say": true
            },
            {
              "front": "Deja de llover, y tus amigos quieren volver a meterse a la piscina enseguida.",
              "back": "“Esperemos 30 minutos después del último trueno.”",
              "act": "Quédate adentro hasta que pasen 30 minutos sin truenos.",
              "say": true,
              "alts": [
                "La tormenta se aleja, y tus amigos quieren {plan} enseguida.",
                "Sale el sol, pero oíste un trueno hace unos minutos."
              ],
              "slots": {
                "plan": [
                  "terminar el partido de fútbol",
                  "volver al lago",
                  "ir de excursión",
                  "volver a andar en bici"
                ]
              }
            },
            {
              "front": "Tu entrenador va a empezar otra vez la práctica, pero oíste un trueno hace cinco minutos.",
              "back": "“Esperemos 30 minutos después del último trueno.”",
              "act": "Díselo al entrenador. Quédate adentro hasta que pasen 30 minutos sin truenos.",
              "say": true
            },
            {
              "front": "Después de la tormenta, ves un cable de luz tirado en la acera.",
              "back": "“¡Un cable caído! ¡No te acerques!”",
              "act": "Mantente muy lejos y pídele a un adulto que llame al 911.",
              "say": true,
              "alts": [
                "Después de la tormenta, hay un cable de luz {where}.",
                "Tu amigo quiere acercarse a ver un cable que se cayó."
              ],
              "slots": {
                "where": [
                  "colgando bajito sobre la calle",
                  "tocando un charco",
                  "tirado sobre una cerca",
                  "enredado en un árbol caído"
                ]
              }
            },
            {
              "front": "Un árbol se cayó en la tormenta y tiró un cable a tu patio.",
              "back": "“¡Un cable caído! ¡No te acerques!”",
              "act": "Quédate adentro o muy lejos, y pide que un adulto llame al 911.",
              "say": true
            },
            {
              "front": "Ya quitaron el aviso de inundación, y tu amigo quiere ir a ver el patio inundado.",
              "back": "“Voy a esperar a que un adulto diga que es seguro.”",
              "act": "Quédate adentro y lejos del agua hasta que un adulto revise.",
              "say": true,
              "alts": [
                "Después de la tormenta, {thing}.",
                "Dejó de llover, y un amigo te escribe: “¡Ven a ver qué tan alto está el río!”"
              ],
              "slots": {
                "thing": [
                  "hay agua en el sótano",
                  "el piso de la cochera está inundado",
                  "el patio de atrás está lleno de agua estancada"
                ]
              }
            },
            {
              "front": "Ya regresó la luz después de la tormenta, pero todavía hay agua en el piso.",
              "back": "“Voy a esperar a que un adulto diga que es seguro.”",
              "act": "No te metas al agua y no toques nada eléctrico.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "¿Qué debes hacer en el momento en que escuchas un trueno?",
        "back": "Entrar de inmediato — “Si hay truenos, adentro.”"
      },
      {
        "front": "¿Es seguro quedarse debajo de un árbol alto durante una tormenta?",
        "back": "No — los árboles altos pueden atraer los rayos."
      },
      {
        "front": "¿Por qué deberías caminar, no correr, en una acera mojada?",
        "back": "Porque correr en una superficie mojada y resbalosa hace que sea mucho más fácil caerse."
      },
      {
        "front": "¿Por qué es muy importante que los conductores te vean cuando llueve?",
        "back": "Porque la lluvia y el cielo gris hacen más difícil que los conductores vean a las personas caminando."
      },
      {
        "front": "Notas que se acumula agua de inundación cerca de tu casa. ¿Qué debes hacer?",
        "back": "Avisarle a un adulto de inmediato y mantenerte alejado del agua."
      },
      {
        "front": "¿Por qué el agua de una inundación puede ser más peligrosa de lo que parece?",
        "back": "Puede ser más profunda, más rápida, u ocultar peligros que no puedes ver."
      }
    ],
    "video": {
      "youtubeId": "aCdLPJqAoUw",
      "title": "Cómo mantenerse seguro en tormentas",
      "checkpoints": [
        {
          "time": 20,
          "question": "El personaje escucha un trueno mientras juega afuera. ¿Qué debería hacer?",
          "choices": [
            {
              "text": "Entrar de inmediato.",
              "correct": true
            },
            {
              "text": "Seguir jugando ya que es solo un poco de lluvia.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "La acera está mojada y resbalosa. ¿Cuál es la forma más segura de caminar?",
          "choices": [
            {
              "text": "Caminar con cuidado y observar los charcos.",
              "correct": true
            },
            {
              "text": "Correr para llegar a casa más rápido.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
