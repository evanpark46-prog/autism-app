/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['bike-safety'] = {
  "en": {
    "title": "Bicycle Safety",
    "tagline": "Riding a bike safely — helmets, hand signals, and watching for traffic.",
    "practicePrompt": "This week, check that your helmet fits before your next bike ride.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "bike-ride",
              "kicker": "Step 1",
              "text": "Alex is excited to ride a new bike but forgot to put on a helmet first.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-ride",
              "kicker": "What should Alex do?",
              "text": "Alex is about to ride without a helmet. What’s the safest choice?",
              "choices": [
                {
                  "text": "Ride now and put the helmet on later.",
                  "correct": false,
                  "outcome": [
                    "Alex rides off with no helmet.",
                    "Alex hits a bump and falls down.",
                    "Nothing was on Alex’s head. Alex cries and stops."
                  ],
                  "feedback": "A helmet needs to be on before riding, not after — it protects your head if you ever fall."
                },
                {
                  "text": "Put the helmet on first, then ride.",
                  "correct": true,
                  "feedback": "Yes! Helmet first, every single time, before you start riding."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-ride",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "Come on, let’s just go, you can put the helmet on later!"
                },
                {
                  "speaker": "Alex",
                  "text": "No, helmet first, then we ride."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have ridden now and put the helmet on later.",
                  "correct": false,
                  "outcome": [
                    "Alex leaves the helmet on the grass.",
                    "Alex wobbles and tips over.",
                    "Alex’s knee gets scraped. Alex’s head had no helmet."
                  ],
                  "feedback": "A helmet needs to be on before riding, not after."
                },
                {
                  "text": "Putting the helmet on first was exactly right.",
                  "correct": true,
                  "feedback": "Yes — helmet first, every single time, is exactly right."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "bike-safe",
              "kicker": "Step 2",
              "text": "Alex puts the helmet on snugly and rides safely around the driveway.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-safe",
              "kicker": "One more check",
              "text": "Should you wear a helmet every time you ride, even for a short ride?",
              "choices": [
                {
                  "text": "Yes — every time, no matter how short the ride.",
                  "correct": true,
                  "feedback": "Exactly right! Every ride, every time, helmet on."
                },
                {
                  "text": "Only for long bike rides.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks short rides need no helmet.",
                    "Alex rides around the block without it.",
                    "Alex falls at the corner and gets a bump on the head."
                  ],
                  "feedback": "Falls can happen on short rides too — wear a helmet every time, no matter the distance."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-safe",
              "lines": [
                {
                  "speaker": "Grown-up",
                  "text": "Good job wearing your helmet even for a short ride."
                },
                {
                  "speaker": "Alex",
                  "text": "Do I really need it just for a quick ride around the block?"
                }
              ],
              "choices": [
                {
                  "text": "A helmet is only needed for long bike rides.",
                  "correct": false,
                  "outcome": [
                    "Alex skips the helmet for a quick ride.",
                    "Alex turns too fast and falls.",
                    "Alex’s knee gets scraped. The ride is over for today."
                  ],
                  "feedback": "Falls can happen on short rides too — the rule is every ride, every time."
                },
                {
                  "text": "Yes, every time, no matter how short the ride.",
                  "correct": true,
                  "feedback": "Exactly right — the rule never changes based on distance."
                }
              ],
              "replySpeaker": "Grown-up"
            },
            {
              "type": "decision",
              "illustration": "bike-safe",
              "kicker": "One more check",
              "text": "The next day, Alex puts on the helmet, but the strap under the chin is not buckled. What should Alex do?",
              "choices": [
                {
                  "text": "Ride with the strap open.",
                  "correct": false,
                  "outcome": [
                    "Alex starts to ride.",
                    "The helmet wobbles and slides on Alex’s head.",
                    "Alex has to stop and fix it."
                  ],
                  "feedback": "A helmet must be buckled so it stays on. Buckle the strap before you ride."
                },
                {
                  "text": "Buckle the strap, then ride.",
                  "correct": true,
                  "feedback": "Yes — buckle the strap so the helmet stays in place."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "bike-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "A helmet",
                  "right": "Protects your head if you ever fall"
                },
                {
                  "left": "A short, familiar ride",
                  "right": "Still needs a helmet, just like any ride"
                },
                {
                  "left": "Falls",
                  "right": "Can happen anywhere, even close to home"
                }
              ]
            }
          ],
          "recap": [
            "Always put your helmet on before riding, every single time.",
            "Short rides need a helmet too, not just long ones.",
            "A helmet protects your head if you ever fall.",
            "Helmet first, then ride.",
            "Falls can happen on any ride, no matter how short or familiar it is."
          ],
          "flashcards": [
            {
              "front": "You get on your new bike to ride.",
              "back": "“Helmet on first!”",
              "act": "Put on your helmet and click the strap, then ride.",
              "say": true,
              "alts": [
                "You get your {ride} out to ride {where}.",
                "Your friend says, “Let’s ride bikes now!”"
              ],
              "slots": {
                "ride": [
                  "bike",
                  "scooter",
                  "trike"
                ],
                "where": [
                  "in the driveway",
                  "at the park",
                  "on the sidewalk"
                ]
              }
            },
            {
              "front": "Your helmet is on the hook, and your bike is ready.",
              "back": "“Helmet on first!”",
              "act": "Put on your helmet and click the strap, then ride.",
              "say": true
            },
            {
              "front": "Your friend says, “It’s a short ride. No helmet!”",
              "back": "“Helmet for short rides too!”",
              "act": "Put on your helmet anyway, then ride.",
              "say": true,
              "alts": [
                "You only want to ride to the {spot}.",
                "You just want to ride one time around the driveway."
              ],
              "slots": {
                "spot": [
                  "mailbox",
                  "corner",
                  "end of the driveway",
                  "next house"
                ]
              }
            },
            {
              "front": "You want to take a quick ride to your friend’s house next door.",
              "back": "“Helmet for short rides too!”",
              "act": "Put on your helmet before you go.",
              "say": true
            },
            {
              "front": "Your helmet strap is loose.",
              "back": "“Can you fix my helmet?”",
              "act": "Ask your grown-up to make it snug.",
              "say": true,
              "alts": [
                "Your helmet {problem}.",
                {
                  "front": "You can’t click the buckle on your helmet.",
                  "act": "Ask your grown-up to help you click it."
                }
              ],
              "slots": {
                "problem": [
                  "slides back on your head",
                  "wiggles when you shake your head",
                  "falls over your eyes"
                ]
              }
            },
            {
              "front": "Your helmet feels too big today.",
              "back": "“Can you fix my helmet?”",
              "act": "Ask your grown-up to make it fit snug.",
              "say": true
            },
            {
              "front": "You are riding in the driveway. A car starts to back out.",
              "back": "“Stop! A car!”",
              "act": "Stop and wait for your grown-up.",
              "say": true,
              "alts": [
                "You are riding your {ride} and see a car coming {where}.",
                "You hear a car engine start near you while you ride."
              ],
              "slots": {
                "ride": [
                  "bike",
                  "scooter",
                  "trike"
                ],
                "where": [
                  "into the driveway",
                  "down the street",
                  "out of the garage"
                ]
              }
            },
            {
              "front": "A car pulls into the parking lot where you are riding.",
              "back": "“Stop! A car!”",
              "act": "Stop and move to the side with your grown-up.",
              "say": true
            },
            {
              "front": "You want to ride to the end of the block.",
              "back": "“Can I ride over there?”",
              "act": "Wait for your grown-up to say yes and watch you.",
              "say": true,
              "alts": [
                "You want to ride your bike {where}.",
                "Your friend rides around the corner and calls, “Come on!”"
              ],
              "slots": {
                "where": [
                  "to your friend’s house",
                  "to the other side of the park",
                  "down the big hill",
                  "past the corner"
                ]
              }
            },
            {
              "front": "You want to ride where your grown-up can’t see you.",
              "back": "“Can I ride over there?”",
              "act": "Ask first. Stay where your grown-up can see you.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "bike-ride",
              "kicker": "Step 1",
              "text": "Alex is riding a bike on the sidewalk and reaches a driveway where a car is slowly backing out, not yet noticing Alex.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-ride",
              "kicker": "What should Alex do?",
              "text": "A car is backing out and hasn’t seen Alex yet. What’s the safest choice?",
              "choices": [
                {
                  "text": "Keep riding through at the same speed since Alex has the right of way.",
                  "correct": false,
                  "outcome": [
                    "Alex keeps riding at the same speed across the driveway.",
                    "The car keeps backing out, and the driver has to slam on the brakes.",
                    "Alex swerves, tips over onto the sidewalk, and scrapes a hand."
                  ],
                  "feedback": "Even if you technically have the right of way, a driver who hasn’t seen you yet is a real danger — it’s safer to slow down or stop until you’re sure they’ve noticed you."
                },
                {
                  "text": "Slow down or stop, and make sure the driver sees you before continuing.",
                  "correct": true,
                  "feedback": "Yes — slowing down and making sure the driver notices you is exactly the safe choice at a driveway."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-ride",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "That car probably sees us, keep going!"
                },
                {
                  "speaker": "Alex",
                  "text": "Let’s stop just to make sure the driver notices us first."
                }
              ],
              "choices": [
                {
                  "text": "Alex should keep riding at the same speed since they have the right of way.",
                  "correct": false,
                  "outcome": [
                    "Alex listens to the friend and keeps riding fast past the driveway.",
                    "The driver still hasn’t seen Alex and keeps backing up.",
                    "Alex has to swerve into the grass and falls, with a scraped elbow and a big scare."
                  ],
                  "feedback": "Right of way doesn’t protect you if the driver hasn’t actually seen you — stopping was safer."
                },
                {
                  "text": "Stopping to make sure the driver noticed was the safe choice.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly the safe choice at a driveway."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "bike-safe",
              "kicker": "Step 2",
              "text": "Alex stops, the driver notices and waits, and Alex continues riding safely past the driveway.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-safe",
              "kicker": "One more check",
              "text": "Why are driveways an extra-important spot to be careful on a bike?",
              "choices": [
                {
                  "text": "Because drivers backing out may not expect or see a bike on the sidewalk right away.",
                  "correct": true,
                  "feedback": "Exactly right — drivers backing out are often focused on the street behind them, not the sidewalk."
                },
                {
                  "text": "Because driveways are never a concern for bike riders.",
                  "correct": false,
                  "outcome": [
                    "Alex believes driveways are never a problem on a bike.",
                    "Alex zooms past every driveway without slowing down or looking.",
                    "A car pulls out right in front of Alex, and Alex stops so fast that Alex falls off the bike."
                  ],
                  "feedback": "That’s not true — driveways are actually one of the more important spots to watch carefully while biking."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-safe",
              "lines": [
                {
                  "speaker": "Driver (waving)",
                  "text": "Sorry, I didn’t see you at first — thanks for waiting!"
                },
                {
                  "speaker": "Alex",
                  "text": "I thought drivers always check the sidewalk before backing out."
                }
              ],
              "choices": [
                {
                  "text": "Driveways are never a concern for bike riders.",
                  "correct": false,
                  "outcome": [
                    "Alex decides driveways don’t really matter and stops watching them.",
                    "On the next street, a car backs out while the driver looks only at the road.",
                    "The driver doesn’t see Alex, and Alex has to skid to a stop with a pounding heart."
                  ],
                  "feedback": "That’s not true — driveways are actually an important spot to watch carefully."
                },
                {
                  "text": "Drivers backing out are often focused on the street, not the sidewalk.",
                  "correct": true,
                  "feedback": "Exactly right — that’s just what happened."
                }
              ],
              "replySpeaker": "Driver"
            },
            {
              "type": "decision",
              "illustration": "bike-ride",
              "kicker": "One more check",
              "text": "Later on the same ride, Alex comes to another driveway. A car is there with its engine running, but it is not moving yet. What is the safest choice?",
              "choices": [
                {
                  "text": "Ride past fast before the car starts moving.",
                  "correct": false,
                  "outcome": [
                    "Alex speeds up to get past.",
                    "The car starts to back out at the same moment.",
                    "The driver stops, and Alex has to brake hard."
                  ],
                  "feedback": "A car with its engine running can back out at any second. Slow down or stop until you know the driver sees you."
                },
                {
                  "text": "Ring the bell and keep riding at the same speed.",
                  "correct": false,
                  "outcome": [
                    "Alex rings the bell and keeps going.",
                    "The driver does not hear the bell from inside the car.",
                    "The car starts to move, and Alex has to stop fast."
                  ],
                  "feedback": "A bell is not enough if the driver has not seen you. Slow down or stop until you know the driver sees you."
                },
                {
                  "text": "Slow down or stop, and wait until the driver sees you or the car has gone.",
                  "correct": true,
                  "feedback": "Yes — a running car in a driveway may back out. Wait until you know the driver sees you."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "bike-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Having the right of way",
                  "right": "Doesn’t protect you if the driver hasn’t actually seen you"
                },
                {
                  "left": "A driver backing out of a driveway",
                  "right": "Often focused on the street, not the sidewalk"
                },
                {
                  "left": "Slowing down until you’re seen",
                  "right": "The safe choice at a driveway"
                }
              ]
            }
          ],
          "recap": [
            "Slow down or stop at driveways until you’re sure a driver has seen you.",
            "Having the right of way doesn’t protect you if a driver hasn’t noticed you.",
            "Drivers backing out are often focused on the street, not the sidewalk.",
            "A few extra seconds of caution at driveways is worth it.",
            "Being actually seen by a driver matters more than who technically has the right of way."
          ],
          "flashcards": [
            {
              "front": "You are riding on the sidewalk. A car is slowly backing out of a driveway.",
              "back": "“I’ll stop until the driver sees me.”",
              "act": "Stop and wait until the driver sees you or the car moves away.",
              "say": true,
              "alts": [
                "A car is {move} just ahead of you on your bike.",
                "You ride up to an alley. A car is about to pull out."
              ],
              "slots": {
                "move": [
                  "backing out of a garage",
                  "pulling out of a parking spot",
                  "pulling out of a driveway",
                  "turning into a driveway"
                ]
              }
            },
            {
              "front": "A driver at a stop sign is looking the other way as you ride up.",
              "back": "“I’ll stop until the driver sees me.”",
              "act": "Stop and wait. Go only when you are sure the driver sees you.",
              "say": true
            },
            {
              "front": "You ride up to a busy crosswalk.",
              "back": "“I’ll walk my bike across.”",
              "act": "Get off, look left-right-left, and walk your bike across.",
              "say": true,
              "alts": [
                "You ride to the corner by the {place}. You need to cross the street.",
                "The walk signal comes on while you are sitting on your bike at the curb."
              ],
              "slots": {
                "place": [
                  "school",
                  "park",
                  "library",
                  "pool"
                ]
              }
            },
            {
              "front": "Your friend wants to ride across the crosswalk fast.",
              "back": "“I’ll walk my bike across.”",
              "act": "Get off your bike and walk it across with your friend.",
              "say": true
            },
            {
              "front": "You are riding on a quiet street with a grown-up.",
              "back": "“I ride with traffic, on the right.”",
              "act": "Ride on the right side, going the same way as the cars.",
              "say": true,
              "alts": [
                "You are riding in the bike lane on the way to {place}.",
                "Your friend wants to ride on the left side of the road, facing the cars."
              ],
              "slots": {
                "place": [
                  "school",
                  "the park",
                  "your friend’s house"
                ]
              }
            },
            {
              "front": "You ride out of your driveway onto the street with your family.",
              "back": "“I ride with traffic, on the right.”",
              "act": "Stay on the right side of the road, close to the curb.",
              "say": true
            },
            {
              "front": "Your bike brakes feel soft and don’t stop well.",
              "back": "“Can you check my bike first?”",
              "act": "Don’t ride until a grown-up fixes it.",
              "say": true,
              "alts": [
                "{problem}",
                "You find your old bike in the garage after the winter."
              ],
              "slots": {
                "problem": [
                  "Your bike tire looks flat.",
                  "Your bike chain fell off.",
                  "Your bike seat is loose and wobbles.",
                  "Your handlebars are crooked."
                ]
              }
            },
            {
              "front": "You hear a loud scraping sound from your bike wheel.",
              "back": "“Can you check my bike first?”",
              "act": "Stop riding and walk your bike home to a grown-up.",
              "say": true
            },
            {
              "front": "Your friend says, “Come on, we don’t have time for helmets!”",
              "back": "“Wait, I need my helmet first.”",
              "act": "Put on your helmet and click the strap before you ride.",
              "say": true,
              "alts": [
                "A friend lets you borrow {ride}, but you don’t have a helmet.",
                "You left your helmet at home, and your friends want to ride now."
              ],
              "slots": {
                "ride": [
                  "their bike",
                  "their scooter",
                  "their skateboard"
                ]
              }
            },
            {
              "front": "Your cousin is already riding away and calls for you to catch up.",
              "back": "“Wait, I need my helmet first.”",
              "act": "Put your helmet on first, then catch up.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "bike-ride",
              "kicker": "Step 1",
              "text": "Alex is riding with friends on a street with light traffic and wants to turn left at an upcoming intersection, needing to signal and merge safely into the correct lane position first.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-ride",
              "kicker": "What should Alex do?",
              "text": "Turning left on a bike in traffic takes some planning. What’s the safest approach?",
              "choices": [
                {
                  "text": "Turn suddenly at the last second without signaling.",
                  "correct": false,
                  "outcome": [
                    "Alex swerves left at the last second without signaling or looking back.",
                    "A car behind the group wasn’t expecting it and has to brake hard and honk.",
                    "Alex wobbles through the turn, and the friends behind Alex have to brake hard and nearly bump into each other."
                  ],
                  "feedback": "Turning suddenly without signaling gives drivers no warning — that’s a common cause of bike accidents at intersections."
                },
                {
                  "text": "Look back for traffic, signal the turn with a hand signal, and move into the proper lane position well before the intersection.",
                  "correct": true,
                  "feedback": "Yes — checking traffic, signaling clearly, and positioning early are exactly the right steps for a safe turn."
                },
                {
                  "text": "Ride on the sidewalk through the intersection to avoid dealing with traffic at all.",
                  "correct": false,
                  "outcome": [
                    "Alex suddenly hops onto the sidewalk to cut through the intersection.",
                    "A person walking at the corner has to jump out of the way, and a turning car stops short.",
                    "The person walking calls out to Alex to slow down, and the group ends up split on two different sides of the street."
                  ],
                  "feedback": "Riding onto the sidewalk suddenly can surprise pedestrians and drivers turning at the corner — using proper lane position and signals in the street is generally safer for a planned turn like this."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-ride",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "Just turn now, no one’s really behind us!"
                },
                {
                  "speaker": "Alex",
                  "text": "Let me check behind and signal first, just to be sure."
                }
              ],
              "choices": [
                {
                  "text": "Alex should turn suddenly at the last second without signaling.",
                  "correct": false,
                  "outcome": [
                    "Alex listens to the friend and turns right away, without checking or signaling.",
                    "A car Alex didn’t see behind them has to brake hard, and the driver honks.",
                    "Alex makes it through, but the car was only a few feet away, and the friends have to stop and regroup."
                  ],
                  "feedback": "Sudden turns without signaling give drivers no warning — checking first was safer."
                },
                {
                  "text": "Checking behind and signaling first was the right approach.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly the right approach for a safe turn."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "bike-safe",
              "kicker": "Step 2",
              "text": "Alex checks behind, signals clearly with a hand, and moves into position early, completing the left turn safely with the group.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-safe",
              "kicker": "One more check",
              "text": "Why do signaling and positioning early matter more as bike riding gets closer to real traffic situations, compared to riding in a driveway or empty lot?",
              "choices": [
                {
                  "text": "Because drivers need time to notice and react to your intentions — last-second moves in traffic leave much less room for error.",
                  "correct": true,
                  "feedback": "Exactly — in real traffic, drivers need advance warning to adjust, so early, clear signals matter a lot more than in a quiet driveway."
                },
                {
                  "text": "Because signaling is only a formality that doesn’t actually affect what drivers do.",
                  "correct": false,
                  "outcome": [
                    "Alex believes signaling is just a formality that drivers ignore anyway.",
                    "Alex stops signaling and moves across the lane whenever it feels right.",
                    "Drivers keep getting surprised by Alex’s moves, and one has to swerve into the next lane, honking."
                  ],
                  "feedback": "That’s not accurate — clear, early signals genuinely help drivers anticipate and react safely to your movements."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-safe",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "That turn went really smoothly."
                },
                {
                  "speaker": "Alex",
                  "text": "Does signaling actually change what drivers do?"
                }
              ],
              "choices": [
                {
                  "text": "Signaling is only a formality that doesn’t actually affect drivers.",
                  "correct": false,
                  "outcome": [
                    "Alex tells the friend that signals don’t really change anything.",
                    "On the next ride, the friend skips signaling before a turn.",
                    "A driver behind them has to brake suddenly, and the friend is shaken, partly because of what Alex said."
                  ],
                  "feedback": "That’s not accurate — clear signals genuinely help drivers react."
                },
                {
                  "text": "Signaling genuinely helps drivers anticipate and react safely.",
                  "correct": true,
                  "feedback": "Exactly right — that smooth turn is a good example of it working."
                }
              ],
              "replySpeaker": "Friend"
            },
            {
              "type": "sequence",
              "illustration": "bike-safe",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "Alex wanted to turn left on a street with light traffic.",
                "Alex checked behind, signaled with a hand, and moved into position early.",
                "Alex completed the left turn safely with the group."
              ],
              "text": "A friend later says signaling doesn’t really matter since most drivers aren’t paying attention anyway. What should Alex remember?",
              "choices": [
                {
                  "text": "Signaling is just a formality that doesn’t actually change what drivers do.",
                  "correct": false,
                  "outcome": [
                    "Alex agrees that signaling doesn’t matter and starts skipping it.",
                    "At a busy intersection, Alex turns without any warning.",
                    "Even the driver who was paying attention has no time to react and stops suddenly, and the car behind nearly bumps into it."
                  ],
                  "feedback": "That’s not accurate — clear, early signals genuinely help drivers anticipate and react safely."
                },
                {
                  "text": "Drivers need advance warning to react safely, and last-second moves leave little room for error.",
                  "correct": true,
                  "feedback": "Exactly — that advance warning is what makes it work in real traffic."
                }
              ]
            }
          ],
          "recap": [
            "Check behind for traffic before making a turn.",
            "Signal your turn clearly with a hand signal.",
            "Move into proper lane position well before the intersection, not at the last second.",
            "In real traffic, drivers need advance warning — last-second moves leave little room for error.",
            "Signaling matters more in real traffic than in a quiet lot, since drivers need time to react."
          ],
          "flashcards": [
            {
              "front": "You are riding in light traffic and want to turn left at the next intersection.",
              "back": "“Look back, signal, then turn.”",
              "act": "Look over your shoulder, give a hand signal, and move over early.",
              "say": true,
              "alts": [
                "You are riding with friends and need to turn {dir} onto {street}.",
                {
                  "front": "A parked car blocks the bike lane ahead of you.",
                  "act": "Look over your shoulder, signal, and move out only when it is clear."
                }
              ],
              "slots": {
                "dir": [
                  "left",
                  "right"
                ],
                "street": [
                  "your street",
                  "a busy road",
                  "the street by school"
                ]
              }
            },
            {
              "front": "A friend says signaling doesn’t matter because drivers don’t pay attention.",
              "back": "“Look back, signal, then turn.”",
              "act": "Keep signaling early. Drivers need time to react to you.",
              "say": true
            },
            {
              "front": "It’s getting dark, and you still have a mile to ride home.",
              "back": "“Lights on. I need to be seen.”",
              "act": "Turn on your front and back lights and wear something bright.",
              "say": true,
              "alts": [
                "You are riding to {place} on a {weather} morning.",
                "You are leaving a friend’s house after sunset on your bike."
              ],
              "slots": {
                "place": [
                  "school",
                  "work",
                  "practice"
                ],
                "weather": [
                  "foggy",
                  "rainy",
                  "dark winter"
                ]
              }
            },
            {
              "front": "You ride into a long, dim tunnel on the bike path.",
              "back": "“Lights on. I need to be seen.”",
              "act": "Turn on your lights and ride slowly.",
              "say": true
            },
            {
              "front": "You and your friends are riding side by side, and a car comes up behind you.",
              "back": "“Car back! Single file!”",
              "act": "Move into one line on the right and let it pass.",
              "say": true,
              "alts": [
                "Your group rides onto a {road}, and you hear a car behind you.",
                "A truck is waiting behind your group of riders."
              ],
              "slots": {
                "road": [
                  "narrow road",
                  "road with no bike lane",
                  "curvy road",
                  "bridge"
                ]
              }
            },
            {
              "front": "You are in the back of your group, and you see a car coming up behind.",
              "back": "“Car back! Single file!”",
              "act": "Call it out loud so everyone moves into one line.",
              "say": true
            },
            {
              "front": "You are riding past a long row of parked cars.",
              "back": "“Watch for car doors!”",
              "act": "Ride a car door’s width away from the parked cars.",
              "say": true,
              "alts": [
                "You see {sign} in a parked car up ahead.",
                "Your friend is riding very close to the parked cars."
              ],
              "slots": {
                "sign": [
                  "a person sitting",
                  "a driver looking at their phone",
                  "someone moving"
                ]
              }
            },
            {
              "front": "A car just parked in front of you on the street.",
              "back": "“Watch for car doors!”",
              "act": "Slow down and move away from the car before you pass it.",
              "say": true
            },
            {
              "front": "Your phone buzzes with a text while you are riding.",
              "back": "“I’ll check it when I stop.”",
              "act": "Keep both hands on the handlebars. Pull over safely to check it.",
              "say": true,
              "alts": [
                "You want to {task} while you ride.",
                "Your friend sends you a funny video while you ride."
              ],
              "slots": {
                "task": [
                  "change your song",
                  "check the map",
                  "answer a call",
                  "read a message"
                ]
              }
            },
            {
              "front": "Your phone rings while you are riding down a hill.",
              "back": "“I’ll check it when I stop.”",
              "act": "Let it ring. Stop at a safe spot off the road, then call back.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "When should you put on your bike helmet?",
        "back": "Before riding, every single time."
      },
      {
        "front": "Do short bike rides need a helmet too?",
        "back": "Yes — every ride, no matter how short."
      },
      {
        "front": "A car is backing out of a driveway and hasn’t seen you. What should you do?",
        "back": "Slow down or stop until the driver notices you."
      },
      {
        "front": "Why are driveways an important spot to watch on a bike?",
        "back": "Drivers backing out may not expect a bike right away."
      },
      {
        "front": "What should you do before turning left on a bike in traffic?",
        "back": "Check behind, signal clearly, and move into position early."
      },
      {
        "front": "Why does signaling early matter more in real traffic than in an empty lot?",
        "back": "Drivers need advance warning to react safely."
      }
    ],
    "video": {
      "youtubeId": "C8qp8KZbqrM",
      "title": "Bicycle safety basics",
      "checkpoints": [
        {
          "time": 20,
          "question": "The character is about to ride without a helmet. What should they do?",
          "choices": [
            {
              "text": "Put the helmet on first.",
              "correct": true
            },
            {
              "text": "Ride now, helmet later.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "A car is backing out of a driveway and hasn’t seen the character. What should they do?",
          "choices": [
            {
              "text": "Slow down or stop until noticed.",
              "correct": true
            },
            {
              "text": "Keep riding at the same speed.",
              "correct": false
            }
          ]
        },
        {
          "time": 150,
          "question": "The character comes to a stop sign while riding. What’s the safest choice?",
          "choices": [
            {
              "text": "Come to a full stop and look both ways before continuing.",
              "correct": true
            },
            {
              "text": "Slow down a little and keep rolling through.",
              "correct": false
            }
          ]
        },
        {
          "time": 250,
          "question": "The character wants to turn left in traffic. What should they do first?",
          "choices": [
            {
              "text": "Look back, signal with an arm, and check that it’s clear.",
              "correct": true
            },
            {
              "text": "Turn right away without looking back or signaling.",
              "correct": false
            }
          ]
        },
        {
          "time": 350,
          "question": "It’s getting dark while the character is still riding. What helps drivers see them?",
          "choices": [
            {
              "text": "Wearing bright clothing and using bike lights or reflectors.",
              "correct": true
            },
            {
              "text": "Riding faster so the ride is over sooner.",
              "correct": false
            }
          ]
        },
        {
          "time": 450,
          "question": "The character’s chain comes loose while riding. What’s the safest choice?",
          "choices": [
            {
              "text": "Stop safely, get off the bike, and tell a grown-up.",
              "correct": true
            },
            {
              "text": "Keep riding carefully and fix it later.",
              "correct": false
            }
          ]
        },
        {
          "time": 520,
          "question": "Looking back at the ride, why does wearing a helmet matter every time, even for short rides?",
          "choices": [
            {
              "text": "Because accidents can happen anytime, even close to home.",
              "correct": true
            },
            {
              "text": "It only matters for long rides on busy streets.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Seguridad en bicicleta",
    "tagline": "Andar en bicicleta de forma segura — cascos, señales de mano y vigilar el tráfico.",
    "practicePrompt": "Esta semana, revisa que tu casco te quede bien antes de tu próximo paseo en bicicleta.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "bike-ride",
              "kicker": "Paso 1",
              "text": "Alex tiene muchas ganas de andar en su bicicleta nueva, pero olvidó ponerse el casco primero.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-ride",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Alex está a punto de andar sin casco. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Andar ahora y ponerse el casco después.",
                  "correct": false,
                  "outcome": [
                    "Alex sale a andar sin casco.",
                    "Alex pasa por un bache y se cae.",
                    "Su cabeza no tenía casco. Alex llora y para."
                  ],
                  "feedback": "Un casco debe ponerse antes de andar, no después — te protege la cabeza si alguna vez te caes."
                },
                {
                  "text": "Ponerse el casco primero, y luego andar.",
                  "correct": true,
                  "feedback": "¡Sí! Casco primero, cada vez, antes de empezar a andar."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-ride",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "¡Vamos, ya vámonos, te pones el casco después!"
                },
                {
                  "speaker": "Alex",
                  "text": "No, casco primero, luego andamos."
                }
              ],
              "choices": [
                {
                  "text": "Alex debió salir a andar ya y ponerse el casco después.",
                  "correct": false,
                  "outcome": [
                    "Alex deja el casco en el pasto.",
                    "Alex se tambalea y se cae.",
                    "Alex se raspa la rodilla. Su cabeza no tenía casco."
                  ],
                  "feedback": "Un casco debe ponerse antes de andar, no después."
                },
                {
                  "text": "Ponerse el casco primero fue exactamente correcto.",
                  "correct": true,
                  "feedback": "Sí — casco primero, cada vez, es exactamente correcto."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "bike-safe",
              "kicker": "Paso 2",
              "text": "Alex se pone el casco bien ajustado y anda de forma segura por la entrada de la casa.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-safe",
              "kicker": "Una pregunta más",
              "text": "¿Deberías usar casco cada vez que andas, incluso para un paseo corto?",
              "choices": [
                {
                  "text": "Sí — cada vez, sin importar qué tan corto sea el paseo.",
                  "correct": true,
                  "feedback": "¡Exactamente correcto! Cada paseo, cada vez, casco puesto."
                },
                {
                  "text": "Solo para paseos largos en bicicleta.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que en paseos cortos no se necesita casco.",
                    "Alex da la vuelta a la cuadra sin casco.",
                    "Alex se cae en la esquina y le sale un chichón en la cabeza."
                  ],
                  "feedback": "Las caídas también pueden pasar en paseos cortos — usa casco cada vez, sin importar la distancia."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-safe",
              "lines": [
                {
                  "speaker": "Adulto",
                  "text": "Muy bien por usar tu casco incluso para un paseo corto."
                },
                {
                  "speaker": "Alex",
                  "text": "¿De verdad lo necesito solo para dar la vuelta a la cuadra?"
                }
              ],
              "choices": [
                {
                  "text": "Un casco solo se necesita para paseos largos en bicicleta.",
                  "correct": false,
                  "outcome": [
                    "Alex no se pone el casco para un paseo rápido.",
                    "Alex gira muy rápido y se cae.",
                    "Alex se raspa la rodilla. El paseo se acaba por hoy."
                  ],
                  "feedback": "Las caídas también pueden pasar en paseos cortos — la regla es cada paseo, cada vez."
                },
                {
                  "text": "Sí, cada vez, sin importar qué tan corto sea el paseo.",
                  "correct": true,
                  "feedback": "Exactamente correcto — la regla nunca cambia según la distancia."
                }
              ],
              "replySpeaker": "Adulto"
            },
            {
              "type": "decision",
              "illustration": "bike-safe",
              "kicker": "Una pregunta más",
              "text": "Al día siguiente, Alex se pone el casco, pero la correa debajo de la barbilla no está abrochada. ¿Qué debe hacer Alex?",
              "choices": [
                {
                  "text": "Andar con la correa suelta.",
                  "correct": false,
                  "outcome": [
                    "Alex empieza a andar.",
                    "El casco se mueve y se resbala en la cabeza de Alex.",
                    "Alex tiene que detenerse para arreglarlo."
                  ],
                  "feedback": "El casco debe estar abrochado para que no se mueva. Abrocha la correa antes de andar."
                },
                {
                  "text": "Abrochar la correa y luego andar.",
                  "correct": true,
                  "feedback": "Sí — abrocha la correa para que el casco se quede en su lugar."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "bike-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Un casco",
                  "right": "Te protege la cabeza si alguna vez te caes"
                },
                {
                  "left": "Un paseo corto y conocido",
                  "right": "Igual necesita casco, como cualquier paseo"
                },
                {
                  "left": "Las caídas",
                  "right": "Pueden pasar en cualquier lugar, incluso cerca de casa"
                }
              ]
            }
          ],
          "recap": [
            "Siempre ponte el casco antes de andar, cada vez.",
            "Los paseos cortos también necesitan casco, no solo los largos.",
            "Un casco te protege la cabeza si alguna vez te caes.",
            "Casco primero, luego a andar.",
            "Las caídas pueden pasar en cualquier paseo, sin importar qué tan corto o conocido sea."
          ],
          "flashcards": [
            {
              "front": "Te subes a tu bicicleta nueva para andar.",
              "back": "“¡Primero el casco!”",
              "act": "Ponte el casco y abrocha la correa. Luego anda en tu bici.",
              "say": true,
              "alts": [
                "Sacas tu {ride} para andar {where}.",
                "Tu amigo dice: “¡Vamos a andar en bici!”"
              ],
              "slots": {
                "ride": [
                  "bicicleta",
                  "scooter",
                  "triciclo"
                ],
                "where": [
                  "en la entrada de la casa",
                  "en el parque",
                  "en la acera"
                ]
              }
            },
            {
              "front": "Tu casco está colgado y tu bicicleta está lista.",
              "back": "“¡Primero el casco!”",
              "act": "Ponte el casco y abrocha la correa. Luego anda en tu bici.",
              "say": true
            },
            {
              "front": "Tu amigo dice: “Es un paseo corto. ¡No necesitas casco!”",
              "back": "“¡Casco también en paseos cortos!”",
              "act": "Ponte el casco de todos modos y luego anda en tu bici.",
              "say": true,
              "alts": [
                "Solo quieres ir en bici hasta {spot}.",
                "Solo quieres dar una vuelta en la entrada de la casa."
              ],
              "slots": {
                "spot": [
                  "el buzón",
                  "la esquina",
                  "el final de la entrada",
                  "la casa de al lado"
                ]
              }
            },
            {
              "front": "Quieres ir rápido en bici a la casa de tu amigo, que vive al lado.",
              "back": "“¡Casco también en paseos cortos!”",
              "act": "Ponte el casco antes de ir.",
              "say": true
            },
            {
              "front": "La correa de tu casco está floja.",
              "back": "“¿Me ajustas el casco?”",
              "act": "Pídele a tu mamá o tu papá que te lo ajuste bien.",
              "say": true,
              "alts": [
                "Tu casco {problem}.",
                {
                  "front": "No puedes abrochar la hebilla de tu casco.",
                  "act": "Pídele a tu mamá o tu papá que te ayude a abrocharla."
                }
              ],
              "slots": {
                "problem": [
                  "se te resbala hacia atrás",
                  "se mueve cuando mueves la cabeza",
                  "se te cae sobre los ojos"
                ]
              }
            },
            {
              "front": "Hoy sientes que el casco te queda muy grande.",
              "back": "“¿Me ajustas el casco?”",
              "act": "Pídele a tu mamá o tu papá que te lo ajuste bien.",
              "say": true
            },
            {
              "front": "Estás andando en bici en la entrada de la casa. Un carro empieza a salir en reversa.",
              "back": "“¡Alto! ¡Un carro!”",
              "act": "Detente y espera a tu mamá o tu papá.",
              "say": true,
              "alts": [
                "Vas en tu {ride} y ves un carro que viene {where}.",
                "Oyes que se prende el motor de un carro cerca de ti mientras andas en bici."
              ],
              "slots": {
                "ride": [
                  "bicicleta",
                  "scooter",
                  "triciclo"
                ],
                "where": [
                  "hacia la entrada",
                  "por la calle",
                  "saliendo de la cochera"
                ]
              }
            },
            {
              "front": "Un carro entra al estacionamiento donde estás andando en bici.",
              "back": "“¡Alto! ¡Un carro!”",
              "act": "Detente y hazte a un lado con tu mamá o tu papá.",
              "say": true
            },
            {
              "front": "Quieres ir en bici hasta el final de la cuadra.",
              "back": "“¿Puedo ir en bici hasta allá?”",
              "act": "Espera a que tu mamá o tu papá diga que sí y te esté mirando.",
              "say": true,
              "alts": [
                "Quieres ir en bici {where}.",
                "Tu amigo da la vuelta a la esquina en bici y te grita: “¡Ven!”"
              ],
              "slots": {
                "where": [
                  "a la casa de tu amigo",
                  "al otro lado del parque",
                  "por la loma grande",
                  "más allá de la esquina"
                ]
              }
            },
            {
              "front": "Quieres andar en bici donde tu mamá o tu papá no te puede ver.",
              "back": "“¿Puedo ir en bici hasta allá?”",
              "act": "Pregunta primero. Quédate donde te puedan ver.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "bike-ride",
              "kicker": "Paso 1",
              "text": "Alex anda en bicicleta por la acera y llega a una entrada de auto donde un carro está saliendo lentamente en reversa, sin notar todavía a Alex.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-ride",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Un carro está saliendo en reversa y no ha visto a Alex todavía. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Seguir andando a la misma velocidad ya que Alex tiene el derecho de paso.",
                  "correct": false,
                  "outcome": [
                    "Alex sigue andando a la misma velocidad por la entrada de auto.",
                    "El carro sigue saliendo en reversa, y el conductor tiene que frenar de golpe.",
                    "Alex se desvía, se cae en la acera y se raspa una mano."
                  ],
                  "feedback": "Aunque técnicamente tengas el derecho de paso, un conductor que aún no te ha visto es un peligro real — es más seguro reducir la velocidad o detenerte hasta que sepas con seguridad que te vio."
                },
                {
                  "text": "Reducir la velocidad o detenerse, y asegurarse de que el conductor te vea antes de continuar.",
                  "correct": true,
                  "feedback": "Sí — reducir la velocidad y asegurarte de que el conductor te note es exactamente la opción segura en una entrada de auto."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-ride",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "Ese carro probablemente ya nos vio, ¡sigue andando!"
                },
                {
                  "speaker": "Alex",
                  "text": "Mejor detengámonos solo para asegurarnos de que el conductor nos vea."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería seguir andando a la misma velocidad ya que tiene el derecho de paso.",
                  "correct": false,
                  "outcome": [
                    "Alex le hace caso a su amigo y sigue andando rápido frente a la entrada.",
                    "El conductor todavía no ha visto a Alex y sigue retrocediendo.",
                    "Alex tiene que desviarse hacia el pasto y se cae, con el codo raspado y un gran susto."
                  ],
                  "feedback": "El derecho de paso no protege si el conductor no te ha visto realmente — detenerse fue más seguro."
                },
                {
                  "text": "Detenerse hasta que el conductor se diera cuenta fue la opción segura.",
                  "correct": true,
                  "feedback": "Sí — esa es exactamente la opción segura en una entrada de auto."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "bike-safe",
              "kicker": "Paso 2",
              "text": "Alex se detiene, el conductor se da cuenta y espera, y Alex sigue andando de forma segura más allá de la entrada.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-safe",
              "kicker": "Una pregunta más",
              "text": "¿Por qué las entradas de autos son un lugar especialmente importante para tener cuidado en bicicleta?",
              "choices": [
                {
                  "text": "Porque los conductores que salen en reversa podrían no esperar o ver una bicicleta en la acera de inmediato.",
                  "correct": true,
                  "feedback": "Exactamente correcto — los conductores que salen en reversa a menudo están concentrados en la calle detrás de ellos, no en la acera."
                },
                {
                  "text": "Porque las entradas de autos nunca son una preocupación para los que andan en bicicleta.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que las entradas de autos nunca son un problema en bicicleta.",
                    "Alex pasa rápido frente a cada entrada sin reducir la velocidad ni mirar.",
                    "Un carro sale justo frente a Alex, y Alex frena tan rápido que se cae de la bicicleta."
                  ],
                  "feedback": "Eso no es cierto — las entradas de autos son en realidad uno de los lugares más importantes para vigilar con cuidado mientras andas en bicicleta."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-safe",
              "lines": [
                {
                  "speaker": "Conductor (saludando)",
                  "text": "Perdón, no te vi al principio — ¡gracias por esperar!"
                },
                {
                  "speaker": "Alex",
                  "text": "Pensé que los conductores siempre revisaban la acera antes de salir en reversa."
                }
              ],
              "choices": [
                {
                  "text": "Las entradas de autos nunca son una preocupación para los ciclistas.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que las entradas de autos no importan y deja de vigilarlas.",
                    "En la siguiente calle, un carro sale en reversa mientras el conductor solo mira la calle.",
                    "El conductor no ve a Alex, y Alex tiene que frenar derrapando, con el corazón latiendo fuerte."
                  ],
                  "feedback": "Eso no es cierto — las entradas de autos son un lugar importante para vigilar con cuidado."
                },
                {
                  "text": "Los conductores que salen en reversa a menudo están concentrados en la calle, no en la acera.",
                  "correct": true,
                  "feedback": "Exactamente correcto — eso es justo lo que acaba de pasar."
                }
              ],
              "replySpeaker": "Conductor"
            },
            {
              "type": "decision",
              "illustration": "bike-ride",
              "kicker": "Una pregunta más",
              "text": "Más tarde en el mismo paseo, Alex llega a otra entrada de auto. Hay un carro con el motor encendido, pero todavía no se mueve. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Pasar rápido antes de que el carro empiece a moverse.",
                  "correct": false,
                  "outcome": [
                    "Alex acelera para pasar.",
                    "El carro empieza a salir en reversa en ese mismo momento.",
                    "El conductor se detiene, y Alex tiene que frenar fuerte."
                  ],
                  "feedback": "Un carro con el motor encendido puede salir en reversa en cualquier momento. Baja la velocidad o detente hasta saber que el conductor te ve."
                },
                {
                  "text": "Tocar el timbre y seguir andando a la misma velocidad.",
                  "correct": false,
                  "outcome": [
                    "Alex toca el timbre y sigue andando.",
                    "El conductor no oye el timbre desde adentro del carro.",
                    "El carro empieza a moverse, y Alex tiene que detenerse rápido."
                  ],
                  "feedback": "Un timbre no es suficiente si el conductor no te ha visto. Baja la velocidad o detente hasta saber que el conductor te ve."
                },
                {
                  "text": "Bajar la velocidad o detenerse, y esperar a que el conductor te vea o a que el carro se vaya.",
                  "correct": true,
                  "feedback": "Sí — un carro encendido en una entrada puede salir en reversa. Espera hasta saber que el conductor te ve."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "bike-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Tener el derecho de paso",
                  "right": "No te protege si el conductor no te ha visto realmente"
                },
                {
                  "left": "Un conductor saliendo en reversa",
                  "right": "A menudo concentrado en la calle, no en la acera"
                },
                {
                  "left": "Reducir la velocidad hasta que te vean",
                  "right": "La opción segura en una entrada de auto"
                }
              ]
            }
          ],
          "recap": [
            "Reduce la velocidad o detente en las entradas de autos hasta que sepas con seguridad que un conductor te ha visto.",
            "Tener el derecho de paso no te protege si un conductor no te ha notado.",
            "Los conductores que salen en reversa a menudo están concentrados en la calle, no en la acera.",
            "Unos segundos extra de precaución en las entradas de autos valen la pena.",
            "Que un conductor realmente te vea importa más que quién técnicamente tiene el derecho de paso."
          ],
          "flashcards": [
            {
              "front": "Vas en bici por la acera. Un carro está saliendo despacio en reversa de una entrada.",
              "back": "“Me detengo hasta que el conductor me vea.”",
              "act": "Detente y espera hasta que el conductor te vea o el carro se aleje.",
              "say": true,
              "alts": [
                "Un carro está {move} justo delante de ti mientras vas en bici.",
                "Llegas en bici a un callejón. Un carro está por salir."
              ],
              "slots": {
                "move": [
                  "saliendo en reversa de una cochera",
                  "saliendo de un lugar de estacionamiento",
                  "saliendo de una entrada",
                  "entrando a la cochera de una casa"
                ]
              }
            },
            {
              "front": "Llegas en bici a una señal de alto, y el conductor que está ahí mira hacia el otro lado.",
              "back": "“Me detengo hasta que el conductor me vea.”",
              "act": "Detente y espera. Avanza solo cuando sepas que el conductor te vio.",
              "say": true
            },
            {
              "front": "Llegas en bici a un cruce peatonal con mucho tráfico.",
              "back": "“Voy a cruzar caminando con mi bici.”",
              "act": "Bájate, mira a la izquierda, a la derecha y otra vez a la izquierda, y cruza caminando con tu bici.",
              "say": true,
              "alts": [
                "Llegas en bici a la esquina {place}. Tienes que cruzar la calle.",
                "Se enciende la señal para cruzar mientras esperas en tu bici en la orilla de la acera."
              ],
              "slots": {
                "place": [
                  "de la escuela",
                  "del parque",
                  "de la biblioteca",
                  "de la piscina"
                ]
              }
            },
            {
              "front": "Tu amigo quiere cruzar rápido en bici por el cruce peatonal.",
              "back": "“Voy a cruzar caminando con mi bici.”",
              "act": "Bájate de la bici y crucen caminando juntos.",
              "say": true
            },
            {
              "front": "Vas en bici por una calle tranquila con un adulto.",
              "back": "“Voy por la derecha, en la misma dirección que los carros.”",
              "act": "Anda por el lado derecho, en la misma dirección que los carros.",
              "say": true,
              "alts": [
                "Vas en el carril para bicicletas camino {place}.",
                "Tu amigo quiere andar por el lado izquierdo de la calle, de frente a los carros."
              ],
              "slots": {
                "place": [
                  "a la escuela",
                  "al parque",
                  "a la casa de tu amigo"
                ]
              }
            },
            {
              "front": "Sales en bici de la entrada de tu casa a la calle con tu familia.",
              "back": "“Voy por la derecha, en la misma dirección que los carros.”",
              "act": "Quédate en el lado derecho de la calle, cerca de la acera.",
              "say": true
            },
            {
              "front": "Los frenos de tu bici se sienten flojos y no frenan bien.",
              "back": "“¿Me puedes revisar la bici primero?”",
              "act": "No andes en ella hasta que un adulto la arregle.",
              "say": true,
              "alts": [
                "{problem}",
                "Encuentras tu bici vieja en la cochera después del invierno."
              ],
              "slots": {
                "problem": [
                  "La llanta de tu bici se ve desinflada.",
                  "Se le salió la cadena a tu bici.",
                  "El asiento de tu bici está flojo y se mueve.",
                  "El manubrio de tu bici está chueco."
                ]
              }
            },
            {
              "front": "Oyes un ruido fuerte, como si algo raspara la llanta de tu bici.",
              "back": "“¿Me puedes revisar la bici primero?”",
              "act": "Deja de andar y regresa caminando con tu bici para que la vea un adulto.",
              "say": true
            },
            {
              "front": "Tu amigo dice: “¡Ándale, no hay tiempo para cascos!”",
              "back": "“Espera, primero necesito mi casco.”",
              "act": "Ponte el casco y abrocha la correa antes de andar.",
              "say": true,
              "alts": [
                "Un amigo te presta {ride}, pero no tienes casco.",
                "Dejaste tu casco en casa, y tus amigos quieren salir en bici ya."
              ],
              "slots": {
                "ride": [
                  "su bici",
                  "su scooter",
                  "su patineta"
                ]
              }
            },
            {
              "front": "Tu primo ya se va en bici y te grita que lo alcances.",
              "back": "“Espera, primero necesito mi casco.”",
              "act": "Primero ponte el casco y luego alcánzalo.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "bike-ride",
              "kicker": "Paso 1",
              "text": "Alex anda con amigos en una calle con tráfico ligero y quiere girar a la izquierda en la próxima intersección. Primero tiene que señalizar y colocarse con cuidado en la posición correcta del carril.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-ride",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Girar a la izquierda en bicicleta en el tráfico requiere algo de planeación. ¿Cuál es el enfoque más seguro?",
              "choices": [
                {
                  "text": "Girar de repente en el último segundo sin señalizar.",
                  "correct": false,
                  "outcome": [
                    "Alex gira a la izquierda de repente en el último segundo, sin señalizar ni mirar atrás.",
                    "Un carro detrás del grupo no lo esperaba y tiene que frenar fuerte y tocar el claxon.",
                    "Alex termina el giro tambaleándose, y los amigos de atrás tienen que frenar fuerte y casi chocan entre ellos."
                  ],
                  "feedback": "Girar de repente sin señalizar no les da ninguna advertencia a los conductores — esa es una causa común de accidentes de bicicleta en intersecciones."
                },
                {
                  "text": "Mirar atrás para ver el tráfico, señalizar el giro con una señal de mano y colocarse en la posición correcta del carril bien antes de la intersección.",
                  "correct": true,
                  "feedback": "Sí — revisar el tráfico, señalizar claramente y colocarse en posición con tiempo son exactamente los pasos correctos para un giro seguro."
                },
                {
                  "text": "Andar por la acera a través de la intersección para evitar el tráfico por completo.",
                  "correct": false,
                  "outcome": [
                    "Alex se sube de repente a la acera para cruzar la intersección.",
                    "Una persona que camina en la esquina tiene que hacerse a un lado de un salto, y un carro que gira frena de golpe.",
                    "La persona que caminaba le grita a Alex que vaya más despacio, y el grupo termina separado en dos lados distintos de la calle."
                  ],
                  "feedback": "Subirse de repente a la acera puede sorprender a peatones y conductores que giran en la esquina — usar la posición correcta del carril y las señales en la calle suele ser más seguro para un giro planeado como este."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-ride",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "¡Gira ya, no hay nadie realmente detrás de nosotros!"
                },
                {
                  "speaker": "Alex",
                  "text": "Déjame revisar atrás y señalizar primero, por si acaso."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería girar de repente en el último segundo sin señalizar.",
                  "correct": false,
                  "outcome": [
                    "Alex le hace caso a su amigo y gira de inmediato, sin revisar ni señalizar.",
                    "Un carro que Alex no vio detrás tiene que frenar fuerte, y el conductor toca el claxon.",
                    "Alex logra pasar, pero el carro estaba a solo unos pasos, y los amigos tienen que detenerse y reunirse otra vez."
                  ],
                  "feedback": "Los giros repentinos sin señalizar no dan advertencia a los conductores — revisar primero fue más seguro."
                },
                {
                  "text": "Revisar atrás y señalizar primero fue el enfoque correcto.",
                  "correct": true,
                  "feedback": "Sí — ese es exactamente el enfoque correcto para un giro seguro."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "bike-safe",
              "kicker": "Paso 2",
              "text": "Alex revisa atrás, señaliza claramente con la mano y se coloca en posición con tiempo, completando el giro a la izquierda de forma segura con el grupo.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "bike-safe",
              "kicker": "Una pregunta más",
              "text": "¿Por qué importa más señalizar y posicionarse temprano a medida que andar en bicicleta se acerca a situaciones de tráfico real, comparado con andar en una entrada de auto o un lote vacío?",
              "choices": [
                {
                  "text": "Porque los conductores necesitan tiempo para notar y reaccionar a tus intenciones — los movimientos de último segundo en el tráfico dejan mucho menos margen de error.",
                  "correct": true,
                  "feedback": "Exactamente — en tráfico real, los conductores necesitan aviso anticipado para ajustarse, así que las señales claras y tempranas importan mucho más que en una entrada de auto tranquila."
                },
                {
                  "text": "Porque señalizar es solo una formalidad que realmente no afecta lo que hacen los conductores.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que señalizar es solo una formalidad que los conductores ignoran de todos modos.",
                    "Alex deja de señalizar y se mueve por el carril cuando le parece.",
                    "Los conductores se sorprenden una y otra vez con los movimientos de Alex, y uno tiene que desviarse al otro carril tocando el claxon."
                  ],
                  "feedback": "Eso no es exacto — las señales claras y tempranas realmente ayudan a los conductores a anticipar y reaccionar de forma segura a tus movimientos."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "bike-safe",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "Ese giro salió muy bien."
                },
                {
                  "speaker": "Alex",
                  "text": "¿De verdad señalizar cambia lo que hacen los conductores?"
                }
              ],
              "choices": [
                {
                  "text": "Señalizar es solo una formalidad que no afecta realmente a los conductores.",
                  "correct": false,
                  "outcome": [
                    "Alex le dice a su amigo que las señales no cambian nada en realidad.",
                    "En el siguiente paseo, el amigo no señaliza antes de girar.",
                    "Un conductor detrás tiene que frenar de repente, y el amigo queda asustado, en parte por lo que dijo Alex."
                  ],
                  "feedback": "Eso no es exacto — las señales claras realmente ayudan a los conductores a reaccionar."
                },
                {
                  "text": "Señalizar realmente ayuda a los conductores a anticipar y reaccionar de forma segura.",
                  "correct": true,
                  "feedback": "Exactamente correcto — ese giro tan fluido es un buen ejemplo de que funciona."
                }
              ],
              "replySpeaker": "Amigo"
            },
            {
              "type": "sequence",
              "illustration": "bike-safe",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Alex quería girar a la izquierda en una calle con tráfico ligero.",
                "Alex revisó atrás, señalizó con la mano y se colocó en posición con tiempo.",
                "Alex completó el giro a la izquierda de forma segura con el grupo."
              ],
              "text": "Un amigo después dice que señalizar realmente no importa porque la mayoría de los conductores no está prestando atención de todos modos. ¿Qué debería recordar Alex?",
              "choices": [
                {
                  "text": "Señalizar es solo una formalidad que realmente no cambia lo que hacen los conductores.",
                  "correct": false,
                  "outcome": [
                    "Alex está de acuerdo en que señalizar no importa y deja de hacerlo.",
                    "En una intersección con mucho tráfico, Alex gira sin ningún aviso.",
                    "Incluso el conductor que sí estaba prestando atención no tiene tiempo de reaccionar y frena de golpe, y el carro de atrás casi lo choca."
                  ],
                  "feedback": "Eso no es exacto — las señales claras y tempranas realmente ayudan a los conductores a anticipar y reaccionar de forma segura."
                },
                {
                  "text": "Los conductores necesitan aviso anticipado para reaccionar de forma segura, y los movimientos de último segundo dejan poco margen de error.",
                  "correct": true,
                  "feedback": "Exactamente — ese aviso anticipado es lo que hace que funcione en tráfico real."
                }
              ]
            }
          ],
          "recap": [
            "Mira hacia atrás para ver si viene tráfico antes de hacer un giro.",
            "Señaliza tu giro claramente con una señal de mano.",
            "Muévete a la posición correcta del carril bien antes de la intersección, no en el último segundo.",
            "En tráfico real, los conductores necesitan aviso anticipado — los movimientos de último segundo dejan poco margen de error.",
            "Señalizar importa más en tráfico real que en un lote tranquilo, ya que los conductores necesitan tiempo para reaccionar."
          ],
          "flashcards": [
            {
              "front": "Vas en bici por una calle con poco tráfico y quieres dar vuelta a la izquierda en el próximo cruce.",
              "back": "“Miro atrás, hago la señal y doy la vuelta.”",
              "act": "Mira sobre tu hombro, haz la señal con la mano y muévete con tiempo.",
              "say": true,
              "alts": [
                "Vas en bici con tus amigos y tienen que dar vuelta a la {dir} en {street}.",
                {
                  "front": "Un carro estacionado bloquea el carril para bicicletas delante de ti.",
                  "act": "Mira sobre tu hombro, haz la señal y sal del carril solo cuando no venga nadie."
                }
              ],
              "slots": {
                "dir": [
                  "izquierda",
                  "derecha"
                ],
                "street": [
                  "tu calle",
                  "una avenida con mucho tráfico",
                  "la calle de la escuela"
                ]
              }
            },
            {
              "front": "Un amigo dice que hacer señales no sirve porque los conductores no ponen atención.",
              "back": "“Miro atrás, hago la señal y doy la vuelta.”",
              "act": "Sigue haciendo la señal con tiempo. Los conductores necesitan tiempo para reaccionar.",
              "say": true
            },
            {
              "front": "Está oscureciendo, y todavía te falta como un kilómetro y medio para llegar a casa.",
              "back": "“Luces encendidas. Necesito que me vean.”",
              "act": "Enciende la luz de adelante y la de atrás, y usa algo de color brillante.",
              "say": true,
              "alts": [
                "Vas en bici {place} en una mañana {weather}.",
                "Sales en bici de la casa de un amigo después de que se puso el sol."
              ],
              "slots": {
                "place": [
                  "a la escuela",
                  "al trabajo",
                  "al entrenamiento"
                ],
                "weather": [
                  "con neblina",
                  "lluviosa",
                  "oscura de invierno"
                ]
              }
            },
            {
              "front": "Entras en bici a un túnel largo y oscuro en la ciclovía.",
              "back": "“Luces encendidas. Necesito que me vean.”",
              "act": "Enciende tus luces y ve despacio.",
              "say": true
            },
            {
              "front": "Tú y tus amigos van en bici uno al lado del otro, y viene un carro detrás.",
              "back": "“¡Carro atrás! ¡En fila!”",
              "act": "Pónganse en una sola fila a la derecha y déjenlo pasar.",
              "say": true,
              "alts": [
                "Tu grupo entra a {road}, y oyes un carro detrás.",
                "Una camioneta está esperando detrás de tu grupo de ciclistas."
              ],
              "slots": {
                "road": [
                  "un camino angosto",
                  "una calle sin carril para bicicletas",
                  "un camino con muchas curvas",
                  "un puente"
                ]
              }
            },
            {
              "front": "Vas al final de tu grupo y ves que viene un carro por detrás.",
              "back": "“¡Carro atrás! ¡En fila!”",
              "act": "Dilo en voz alta para que todos se pongan en una sola fila.",
              "say": true
            },
            {
              "front": "Vas en bici junto a una fila larga de carros estacionados.",
              "back": "“¡Cuidado con las puertas!”",
              "act": "Deja entre tú y los carros estacionados el espacio de una puerta abierta.",
              "say": true,
              "alts": [
                "Más adelante ves {sign} en un carro estacionado.",
                "Tu amigo va en bici muy pegado a los carros estacionados."
              ],
              "slots": {
                "sign": [
                  "a una persona sentada",
                  "a un conductor mirando su teléfono",
                  "a alguien moviéndose"
                ]
              }
            },
            {
              "front": "Un carro se acaba de estacionar delante de ti en la calle.",
              "back": "“¡Cuidado con las puertas!”",
              "act": "Ve más despacio y aléjate del carro antes de pasarlo.",
              "say": true
            },
            {
              "front": "Tu teléfono vibra con un mensaje mientras vas en bici.",
              "back": "“Lo reviso cuando me detenga.”",
              "act": "Mantén las dos manos en el manubrio. Oríllate en un lugar seguro para revisarlo.",
              "say": true,
              "alts": [
                "Quieres {task} mientras vas en bici.",
                "Tu amigo te manda un video chistoso mientras vas en bici."
              ],
              "slots": {
                "task": [
                  "cambiar la canción",
                  "ver el mapa",
                  "contestar una llamada",
                  "leer un mensaje"
                ]
              }
            },
            {
              "front": "Te suena el teléfono mientras bajas una loma en bici.",
              "back": "“Lo reviso cuando me detenga.”",
              "act": "Déjalo sonar. Detente en un lugar seguro fuera del camino y luego devuelve la llamada.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "¿Cuándo debes ponerte el casco de bicicleta?",
        "back": "Antes de andar, cada vez."
      },
      {
        "front": "¿Necesitan casco también los paseos cortos en bicicleta?",
        "back": "Sí — cada paseo, sin importar qué tan corto."
      },
      {
        "front": "Un carro está saliendo en reversa de una entrada y no te ha visto. ¿Qué debes hacer?",
        "back": "Reducir la velocidad o detenerte hasta que el conductor te note."
      },
      {
        "front": "¿Por qué son las entradas de autos un lugar importante para vigilar en bicicleta?",
        "back": "Los conductores que salen en reversa podrían no esperar una bicicleta de inmediato."
      },
      {
        "front": "¿Qué debes hacer antes de girar a la izquierda en bicicleta en el tráfico?",
        "back": "Revisar atrás, señalizar claramente y colocarte en posición con tiempo."
      },
      {
        "front": "¿Por qué importa más señalizar temprano en tráfico real que en un lote vacío?",
        "back": "Los conductores necesitan aviso anticipado para reaccionar de forma segura."
      }
    ],
    "video": {
      "youtubeId": "C8qp8KZbqrM",
      "title": "Lo básico sobre seguridad en bicicleta",
      "checkpoints": [
        {
          "time": 20,
          "question": "El personaje está a punto de andar sin casco. ¿Qué debería hacer?",
          "choices": [
            {
              "text": "Ponerse el casco primero.",
              "correct": true
            },
            {
              "text": "Andar ahora, casco después.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "Un carro sale en reversa de una entrada y no ha visto al personaje. ¿Qué debería hacer?",
          "choices": [
            {
              "text": "Reducir la velocidad o detenerse hasta que el conductor se dé cuenta.",
              "correct": true
            },
            {
              "text": "Seguir andando a la misma velocidad.",
              "correct": false
            }
          ]
        },
        {
          "time": 150,
          "question": "El personaje llega a una señal de alto mientras anda en bicicleta. ¿Cuál es la opción más segura?",
          "choices": [
            {
              "text": "Detenerse por completo y mirar en ambas direcciones antes de continuar.",
              "correct": true
            },
            {
              "text": "Reducir un poco la velocidad y seguir avanzando.",
              "correct": false
            }
          ]
        },
        {
          "time": 250,
          "question": "El personaje quiere girar a la izquierda entre el tráfico. ¿Qué debería hacer primero?",
          "choices": [
            {
              "text": "Mirar hacia atrás, señalizar con el brazo y verificar que esté despejado.",
              "correct": true
            },
            {
              "text": "Girar de inmediato sin mirar atrás ni señalizar.",
              "correct": false
            }
          ]
        },
        {
          "time": 350,
          "question": "Está oscureciendo mientras el personaje sigue andando en bicicleta. ¿Qué ayuda a que los conductores lo vean?",
          "choices": [
            {
              "text": "Usar ropa brillante y luces o reflectores en la bicicleta.",
              "correct": true
            },
            {
              "text": "Andar más rápido para terminar el paseo antes.",
              "correct": false
            }
          ]
        },
        {
          "time": 450,
          "question": "La cadena del personaje se afloja mientras anda en bicicleta. ¿Cuál es la opción más segura?",
          "choices": [
            {
              "text": "Detenerse de forma segura, bajarse de la bicicleta y avisarle a un adulto.",
              "correct": true
            },
            {
              "text": "Seguir andando con cuidado y arreglarla después.",
              "correct": false
            }
          ]
        },
        {
          "time": 520,
          "question": "Pensando en todo el paseo, ¿por qué importa usar casco siempre, incluso en paseos cortos?",
          "choices": [
            {
              "text": "Porque los accidentes pueden pasar en cualquier momento, incluso cerca de casa.",
              "correct": true
            },
            {
              "text": "Solo importa en paseos largos por calles con mucho tráfico.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
