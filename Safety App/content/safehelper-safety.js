/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['safehelper-safety'] = {
  "en": {
    "title": "Finding a Safe Helper",
    "tagline": "How to spot the right kind of helper when you need help.",
    "practicePrompt": "This week, practice with a grown-up: point out three safe helpers you could ask for help at a place you visit, like a store or school.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "store-lost",
              "kicker": "Step 1",
              "text": "Alex can’t find Mom in the store and feels a little worried.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "What should Alex do?",
              "text": "Alex can’t see Mom anywhere nearby. What should Alex do?",
              "choices": [
                {
                  "text": "Walk around the whole store looking.",
                  "correct": false,
                  "outcome": [
                    "Alex walks all around the store.",
                    "Mom looks, but Alex has moved far away.",
                    "Mom calls Alex’s name, but Alex is too far away to hear."
                  ],
                  "feedback": "Walking all over can make it harder for Mom to find you — look for a safe helper instead."
                },
                {
                  "text": "Look for a worker wearing a store uniform or name tag.",
                  "correct": true,
                  "feedback": "Yes! A worker in a uniform is a safe helper who can help you."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-lost",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "Excuse me, I can’t find my mom."
                },
                {
                  "speaker": "Worker",
                  "text": "Let’s find her together. Stay right here with me."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have kept walking alone.",
                  "correct": false,
                  "outcome": [
                    "Alex keeps walking alone.",
                    "Alex gets farther and farther from Mom.",
                    "Mom searches every aisle but can’t find Alex."
                  ],
                  "feedback": "Walking alone makes it harder to be found — asking the worker was better."
                },
                {
                  "text": "Asking the worker for help was the safe choice.",
                  "correct": true,
                  "feedback": "Yes! Asking the worker for help was exactly right."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "store-reunion",
              "kicker": "Step 2",
              "text": "The worker calls for Mom over the store speaker, and Mom comes right away.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-reunion",
              "kicker": "One more check",
              "text": "What makes a store worker easy to spot as a safe helper?",
              "choices": [
                {
                  "text": "They’re wearing a uniform, apron, or name tag.",
                  "correct": true,
                  "feedback": "Yes! A uniform, apron, or name tag is a good clue."
                },
                {
                  "text": "They’re just standing near the toys.",
                  "correct": false,
                  "outcome": [
                    "Alex asks a person by the toys.",
                    "That person is not a store worker.",
                    "They can’t call Mom on the speaker."
                  ],
                  "feedback": "Standing near something fun doesn’t make someone a safe helper — look for a uniform or name tag instead."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-reunion",
              "lines": [
                {
                  "speaker": "Mom",
                  "text": "Thank you for helping my kid!"
                },
                {
                  "speaker": "Worker",
                  "text": "Of course, that’s what I’m here for."
                }
              ],
              "choices": [
                {
                  "text": "The worker wasn’t actually a safe helper.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks the worker wasn’t safe.",
                    "Next time, Alex won’t ask a worker.",
                    "Alex stays lost and alone longer."
                  ],
                  "feedback": "The worker was exactly the kind of safe helper to ask."
                },
                {
                  "text": "The worker was a great example of a safe helper.",
                  "correct": true,
                  "feedback": "Yes! The worker was a great example of a safe helper."
                }
              ],
              "replySpeaker": "Mom"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "One more check",
              "text": "While they wait for Mom, Alex sees the toy aisle nearby and wants to go look. What should Alex do?",
              "choices": [
                {
                  "text": "Go look at the toys.",
                  "correct": false,
                  "outcome": [
                    "Alex walks to the toy aisle.",
                    "Mom comes to the worker, but Alex is not there.",
                    "Now Mom has to look for Alex again."
                  ],
                  "feedback": "Stay with the safe helper until your grown-up comes. That way your grown-up can find you."
                },
                {
                  "text": "Stay with the worker until Mom comes.",
                  "correct": true,
                  "feedback": "Yes — stay with the safe helper until your grown-up comes. That way your grown-up can find you."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "store-reunion",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Safe helper",
                  "right": "Someone whose job is to help, like a worker or police officer"
                },
                {
                  "left": "Uniform or name tag",
                  "right": "A clue that someone might be a safe helper"
                },
                {
                  "left": "Staying with the helper",
                  "right": "What to do while they help you find your family"
                }
              ]
            }
          ],
          "recap": [
            "A safe helper’s job is to help, like a store worker or police officer.",
            "A uniform, apron, or name tag is a clue someone might be a safe helper.",
            "Just being near something fun doesn’t make someone a safe helper.",
            "Stay with the safe helper while they help you.",
            "Asking a safe helper for help is always okay when you need it."
          ],
          "flashcards": [
            {
              "front": "You can’t find your mom in the store. A worker with a name tag is close by.",
              "back": "“I can’t find my family.”",
              "act": "Tell the worker. Stay with them while they call your family.",
              "say": true,
              "alts": [
                "You can’t find your {who} at the {place}. You see a worker with a name tag."
              ],
              "slots": {
                "who": [
                  "mom",
                  "dad",
                  "grandma"
                ],
                "place": [
                  "store",
                  "library",
                  "zoo"
                ]
              }
            },
            {
              "front": "You can’t see your dad in the store. A worker in an apron walks by.",
              "back": "“I can’t find my family.”",
              "act": "Tell the worker. Stay right there with them.",
              "say": true
            },
            {
              "front": "You are lost in a store. Who can help?",
              "back": "“Look for a name tag!”",
              "act": "Go to the worker with a name tag or uniform and ask for help.",
              "say": true,
              "alts": [
                "You can’t see your grown-up at the {place}. Who can help?"
              ],
              "slots": {
                "place": [
                  "big store",
                  "toy store",
                  "grocery store",
                  "library"
                ]
              }
            },
            {
              "front": "Lots of people are walking by, and you don’t know who to ask.",
              "back": "“Look for a name tag!”",
              "act": "Find a worker in a uniform, an apron, or a name tag.",
              "say": true
            },
            {
              "front": "You are lost at a parade. You see a police officer.",
              "back": "“Officer, I need help!”",
              "act": "Stay with the police officer.",
              "say": true,
              "alts": [
                "You are lost at the {place}. A police officer is close by."
              ],
              "slots": {
                "place": [
                  "park",
                  "fair",
                  "beach",
                  "zoo"
                ]
              }
            },
            {
              "front": "You can’t find your family on a busy street. A police officer is at the corner.",
              "back": "“Officer, I need help!”",
              "act": "Walk to the officer and stay with them.",
              "say": true
            },
            {
              "front": "You are lost at the playground. There is no worker, but a mom with kids is on the bench.",
              "back": "“Excuse me, I need help.”",
              "act": "Stay with that mom. She can help find your grown-up.",
              "say": true,
              "alts": [
                "You are lost at the {place}. A mom with her kids is close by."
              ],
              "slots": {
                "place": [
                  "park",
                  "beach",
                  "soccer field"
                ]
              }
            },
            {
              "front": "You can’t see your grown-up at the park. A dad with his kids is nearby.",
              "back": "“Excuse me, I need help.”",
              "act": "Stay with that dad. He can help find your grown-up.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "park-separated",
              "kicker": "Step 1",
              "text": "Alex is at a big park and gets separated from Dad. There’s no store worker nearby, just lots of people out enjoying the park.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "park-separated",
              "kicker": "What should Alex do?",
              "text": "Who else, besides a store worker, could be a safe helper here?",
              "choices": [
                {
                  "text": "Any person walking by, since there are lots of nice-looking people.",
                  "correct": false,
                  "outcome": [
                    "Alex walks up to the first nice-looking person passing by.",
                    "The person isn’t sure how to help and just points somewhere far away.",
                    "Alex wanders off that way and ends up even farther from Dad."
                  ],
                  "feedback": "Looking “nice” doesn’t tell you who’s a safe helper — look for a specific job or role instead."
                },
                {
                  "text": "A police officer, a park ranger, or a parent with their own kids nearby.",
                  "correct": true,
                  "feedback": "Yes! Those are all good safe helpers to ask in a park."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "park-separated",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "I can’t find my dad."
                },
                {
                  "speaker": "Parent with kids",
                  "text": "Let’s ask that park ranger over there to help."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have asked just any stranger walking by.",
                  "correct": false,
                  "outcome": [
                    "Alex asks a random person walking by instead.",
                    "The person says, “Sorry, I’m busy,” and keeps walking.",
                    "Alex is still lost, and the family with kids who could have helped has walked away."
                  ],
                  "feedback": "Just any stranger isn’t a reliable choice — asking a parent with kids nearby was better."
                },
                {
                  "text": "Asking a parent with kids, who then found a ranger, was smart.",
                  "correct": true,
                  "feedback": "Yes! Asking a parent with kids, who then found a ranger, was smart."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "park-ranger",
              "kicker": "Step 2",
              "text": "The ranger radios other staff and helps Alex wait in a safe, visible spot until Dad arrives.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "park-ranger",
              "kicker": "One more check",
              "text": "Why is a parent with their own kids often a good safe helper to ask?",
              "choices": [
                {
                  "text": "They’re usually focused on keeping kids safe, so they’re likely to help carefully.",
                  "correct": true,
                  "feedback": "Yes! Parents with kids are usually focused on keeping kids safe."
                },
                {
                  "text": "Because they’re always wearing a uniform.",
                  "correct": false,
                  "outcome": [
                    "Alex believes safe helpers always wear uniforms.",
                    "Alex looks only for uniforms and walks right past parents with kids.",
                    "With no uniform in sight, Alex stays lost and alone much longer."
                  ],
                  "feedback": "Parents with kids don’t usually wear uniforms — it’s their role as a caregiver that makes them a good choice, not a uniform."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "park-ranger",
              "lines": [
                {
                  "speaker": "Park ranger",
                  "text": "You did the right thing asking for help."
                },
                {
                  "speaker": "Alex",
                  "text": "I wasn’t sure who to ask since no one had a uniform."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have only looked for uniforms.",
                  "correct": false,
                  "outcome": [
                    "Alex decides to only look for people in uniforms.",
                    "Alex wanders around the big park searching for a uniform.",
                    "Alex gets farther from Dad and stays lost much longer."
                  ],
                  "feedback": "Safe helpers can be spotted without a uniform too, by their job or role."
                },
                {
                  "text": "Police officers, rangers, and parents with kids are all safe helpers too, uniform or not.",
                  "correct": true,
                  "feedback": "Yes! Safe helpers don’t always need a uniform to be spotted."
                }
              ],
              "replySpeaker": "Park ranger"
            },
            {
              "type": "decision",
              "illustration": "park-ranger",
              "kicker": "One more check",
              "text": "Before they leave, Dad asks, “If we get separated here again and the ranger is not nearby, who could you ask?” What is the best answer?",
              "choices": [
                {
                  "text": "Any person walking by who looks nice.",
                  "correct": false,
                  "outcome": [
                    "Alex picks someone who smiles.",
                    "That person is not a worker and is not with any kids.",
                    "Alex has no way to know if the person will help safely."
                  ],
                  "feedback": "Looking nice does not tell you who is a safe helper. Look for a job or role, like a worker with a name tag or a parent with kids."
                },
                {
                  "text": "A worker at the snack stand with a name tag, or a parent with kids.",
                  "correct": true,
                  "feedback": "Yes — a worker with a name tag or a parent with kids are both good safe helpers to ask."
                },
                {
                  "text": "Nobody. Walk around the whole park alone to look.",
                  "correct": false,
                  "outcome": [
                    "Alex walks all over the big park.",
                    "Dad looks in one place, and Alex is in another.",
                    "It takes much longer for Dad to find Alex."
                  ],
                  "feedback": "Walking all over makes it harder to be found. Stay in one place and ask a safe helper."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "park-ranger",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Police officer or ranger",
                  "right": "A safe helper you can spot by their job, even outdoors"
                },
                {
                  "left": "Parent with kids nearby",
                  "right": "Often a safe helper because they’re focused on keeping kids safe"
                },
                {
                  "left": "Someone who just “looks nice”",
                  "right": "Not a reliable way to know if someone is a safe helper"
                }
              ]
            }
          ],
          "recap": [
            "Safe helpers exist outside of stores too, like police officers and park rangers.",
            "A parent with their own kids nearby is often a good safe helper to ask.",
            "Looking “nice” is not a reliable way to know if someone is a safe helper.",
            "You can ask a safe helper to help you find another safe helper, too.",
            "Waiting in a safe, visible spot with a helper makes it easier to be found."
          ],
          "flashcards": [
            {
              "front": "You get separated from your dad at a big park. You see a park ranger.",
              "back": "“I got separated from my family. Can you help?”",
              "act": "Stay with the ranger in a place where people can see you.",
              "say": true,
              "alts": [
                "You get separated from your family at the {place}. You see {helper}."
              ],
              "slots": {
                "place": [
                  "park",
                  "lake",
                  "campground",
                  "beach"
                ],
                "helper": [
                  "a park ranger",
                  "a mom with her kids",
                  "a police officer",
                  "a dad with his kids"
                ]
              }
            },
            {
              "front": "You can’t find your family at the beach. A lifeguard is in the tall chair.",
              "back": "“I got separated from my family. Can you help?”",
              "act": "Walk to the lifeguard stand and stay there.",
              "say": true
            },
            {
              "front": "A store worker asks, “How can we find your family?”",
              "back": "“Can you call my mom? I know her number.”",
              "act": "Say the phone number slowly, and stay with the helper.",
              "say": true,
              "alts": [
                "{helper} asks, “How can we find your family?”"
              ],
              "slots": {
                "helper": [
                  "A police officer",
                  "A park ranger",
                  "A mom with kids",
                  "A security guard"
                ]
              }
            },
            {
              "front": "The lifeguard asks if you know a phone number for your family.",
              "back": "“Can you call my mom? I know her number.”",
              "act": "Say the phone number slowly, and stay with the helper.",
              "say": true
            },
            {
              "front": "You get lost at a big park, and there are no stores nearby.",
              "back": "“I’ll look for a uniform or a parent with kids.”",
              "act": "Ask that person for help, and stay where you are.",
              "say": true,
              "alts": [
                "You can’t find your family at the {place}, and there are no stores around."
              ],
              "slots": {
                "place": [
                  "beach",
                  "hiking trail",
                  "lake",
                  "soccer fields"
                ]
              }
            },
            {
              "front": "Lots of people are around, and you don’t know who to ask.",
              "back": "“I’ll look for a uniform or a parent with kids.”",
              "act": "Ask that person for help, and stay where you are.",
              "say": true
            },
            {
              "front": "The ranger says, “Your dad is on his way.”",
              "back": "“I’ll wait right here where people can see me.”",
              "act": "Stay in that spot with the helper until your family comes.",
              "say": true,
              "alts": [
                "{helper} says, “Your family is on the way. Wait here with me.”"
              ],
              "slots": {
                "helper": [
                  "The police officer",
                  "The store worker",
                  "The lifeguard",
                  "The mom with kids"
                ]
              }
            },
            {
              "front": "The worker called your mom on the store speaker.",
              "back": "“I’ll wait right here where people can see me.”",
              "act": "Wait at the front of the store with the worker until Mom comes.",
              "say": true
            },
            {
              "front": "A person without a uniform says, “Come with me. I know where your dad is.”",
              "back": "“No, thank you. I’ll find a worker.”",
              "act": "Find a worker, a police officer, or a mom with kids instead.",
              "say": true,
              "alts": [
                "A grown-up you don’t know says, “{line}”"
              ],
              "slots": {
                "line": [
                  "I’ll take you to the parking lot to look.",
                  "Come to my car. I’ll call your mom.",
                  "Follow me. Your family is over there."
                ]
              }
            },
            {
              "front": "A teenager says, “I’ll help you look. Let’s go behind the building.”",
              "back": "“No, thank you. I’ll find a worker.”",
              "act": "Stay where people can see you, and find a worker.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "fair-stranger",
              "kicker": "Step 1",
              "text": "At a busy fair, Alex gets separated from Grandma. A stranger without a uniform says, “I saw your grandma, come with me, I’ll take you to her.”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fair-stranger",
              "kicker": "What should Alex do?",
              "text": "A stranger without a badge offers to lead Alex somewhere. What should Alex do?",
              "choices": [
                {
                  "text": "Go with the stranger since they said they saw Grandma.",
                  "correct": false,
                  "outcome": [
                    "Alex goes with the stranger, who leads Alex away from the crowd.",
                    "They keep walking, and Grandma is nowhere in sight.",
                    "Now Alex is somewhere unfamiliar with someone Alex doesn’t know, and Grandma has no idea where Alex is."
                  ],
                  "feedback": "A safe helper doesn’t ask you to go somewhere alone with them — that’s a warning sign, even if they say something helpful-sounding."
                },
                {
                  "text": "Say no, and instead find an official helper like a worker or security guard to help.",
                  "correct": true,
                  "feedback": "Yes! A real safe helper won’t ask you to leave with them — finding an official helper is the safe choice."
                },
                {
                  "text": "Follow at a distance to see if it’s true.",
                  "correct": false,
                  "outcome": [
                    "Alex follows a few steps behind the stranger to see if it’s true.",
                    "The stranger heads toward the parking lot, away from the busy fair.",
                    "Alex is getting farther from Grandma and the security staff, and nobody knows where Alex went."
                  ],
                  "feedback": "Following someone, even at a distance, still isn’t safe — go find an official helper instead."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fair-stranger",
              "lines": [
                {
                  "speaker": "Stranger",
                  "text": "Come on, she’s right this way!"
                },
                {
                  "speaker": "Alex",
                  "text": "No thank you, I’ll ask that security guard instead."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have followed since the stranger seemed to know something.",
                  "correct": false,
                  "outcome": [
                    "Alex follows the stranger because they seemed to know something.",
                    "The stranger keeps saying, “Just a little farther,” as they leave the crowd behind.",
                    "Grandma isn’t there, and now Alex is alone with a stranger, far from anyone who could help."
                  ],
                  "feedback": "Following the stranger would not be safe, even if they seemed to know something."
                },
                {
                  "text": "Saying no and finding an official helper was exactly right.",
                  "correct": true,
                  "feedback": "Yes! Saying no and finding an official helper was exactly right."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "fair-deskhelp",
              "kicker": "Step 2",
              "text": "The security guard helps Alex wait at the fair’s help desk, where families reunite. Grandma arrives a few minutes later, worried but relieved.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fair-deskhelp",
              "kicker": "One more check",
              "text": "What’s the real difference between an official safe helper and someone who just offers to help?",
              "choices": [
                {
                  "text": "There’s no real difference — anyone offering help should be trusted the same way.",
                  "correct": false,
                  "outcome": [
                    "Alex believes anyone offering help can be trusted the same way.",
                    "Alex goes along with the first person who offers, without checking for a badge or uniform.",
                    "That person leads Alex away from the help desk, the one place Grandma would come looking."
                  ],
                  "feedback": "There is a real difference — an official helper has a role (badge, uniform, job) and won’t ask you to go somewhere alone with them."
                },
                {
                  "text": "An official helper has a real role, like a badge or uniform, and helps out in the open — not by asking you to leave with them alone.",
                  "correct": true,
                  "feedback": "Exactly. That’s the key difference to watch for."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fair-deskhelp",
              "lines": [
                {
                  "speaker": "Grandma",
                  "text": "I’m so glad you found the help desk instead of going with that person!"
                },
                {
                  "speaker": "Alex",
                  "text": "They didn’t have a badge, so I went to find someone who did."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have trusted anyone who offered help.",
                  "correct": false,
                  "outcome": [
                    "Alex decides to trust whoever offers help next time.",
                    "At the next busy event, Alex goes with someone just because they offered.",
                    "Alex ends up away from the crowd with someone Alex doesn’t know, and no one in the family knows where Alex is."
                  ],
                  "feedback": "Trusting anyone who offers help isn’t safe — checking for a real role is what matters."
                },
                {
                  "text": "Checking for a real role, like a badge, was exactly the right instinct.",
                  "correct": true,
                  "feedback": "Yes! Checking for a real role was exactly the right instinct."
                }
              ],
              "replySpeaker": "Grandma"
            },
            {
              "type": "sequence",
              "illustration": "fair-deskhelp",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "A stranger without a uniform offered to take Alex to Grandma.",
                "Alex said no and found a security guard instead.",
                "The guard helped Alex wait at the help desk."
              ],
              "text": "Another stranger later offers to help Alex look for a lost toy, but also has no uniform or badge. What should Alex remember?",
              "choices": [
                {
                  "text": "Since this is a smaller request, it’s fine to go along with any offer to help.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks a lost toy is a small thing, so it’s fine to go along.",
                    "The stranger says the toy is “behind the tents” and starts walking away from the crowd.",
                    "Alex is now leaving the safe, busy area with someone who has no real role, and Grandma can’t see where Alex went."
                  ],
                  "feedback": "The same rule applies even for smaller things — a real helper doesn’t need you to go anywhere alone with them."
                },
                {
                  "text": "The same rule still applies: look for someone with a real role, and never go anywhere alone with someone who just offers.",
                  "correct": true,
                  "feedback": "Yes! The same rule still applies, big request or small."
                }
              ]
            }
          ],
          "recap": [
            "A real safe helper never asks you to go somewhere alone with them.",
            "If someone without a badge or uniform offers to “take you” somewhere, say no and find an official helper instead.",
            "An official helper has a real role — a badge, uniform, or job — and helps out in the open.",
            "It’s okay to say no to one person’s offer and go find a different helper instead.",
            "This rule applies even for small things, not just big emergencies."
          ],
          "flashcards": [
            {
              "front": "At a busy fair, a stranger with no uniform says, “I saw your grandma. Come with me.”",
              "back": "“No. I’ll go to the help desk.”",
              "act": "Walk to the help desk or a staff member out in the open.",
              "say": true,
              "alts": [
                "A person with no badge says, “{line}”"
              ],
              "slots": {
                "line": [
                  "Your family is by the exit. Come with me.",
                  "I can drive you to find your parents.",
                  "Let’s look for them behind the building."
                ]
              }
            },
            {
              "front": "A stranger offers to help you look for your lost phone, away from the crowd.",
              "back": "“No. I’ll go to the help desk.”",
              "act": "Stay in the open and go to a staff member.",
              "say": true
            },
            {
              "front": "You’re separated from your grandma at a concert. You reach a staff member.",
              "back": "“Can you call my family or announce my name?”",
              "act": "Give your name and a phone number. Stay at the help desk.",
              "say": true,
              "alts": [
                "You’re separated from {who} at {place}. You find a staff member."
              ],
              "slots": {
                "who": [
                  "your grandma",
                  "your parents",
                  "your group"
                ],
                "place": [
                  "a concert",
                  "the airport",
                  "a stadium",
                  "a theme park"
                ]
              }
            },
            {
              "front": "A security guard asks how they can help you find your family.",
              "back": "“Can you call my family or announce my name?”",
              "act": "Give your name and a phone number. Stay at the help desk.",
              "say": true
            },
            {
              "front": "A friendly person offers to help you find your bus at a big station.",
              "back": "“I’ll check for a badge, not a nice smile.”",
              "act": "Go to someone with a badge, a uniform, or a name tag.",
              "say": true,
              "alts": [
                "A smiling adult with no uniform offers to help you at {place}."
              ],
              "slots": {
                "place": [
                  "the mall",
                  "the stadium",
                  "the train station",
                  "the amusement park"
                ]
              }
            },
            {
              "front": "Someone says, “I’m really nice. You can trust me,” but has no uniform or badge.",
              "back": "“I’ll check for a badge, not a nice smile.”",
              "act": "Go to someone with a badge, a uniform, or a name tag.",
              "say": true
            },
            {
              "front": "The first worker you ask says, “I’m busy. Go look yourself.”",
              "back": "“I’d like to ask someone else, thanks.”",
              "act": "Find another worker or a security guard.",
              "say": true,
              "alts": [
                {
                  "front": "The person you asked for help {issue}.",
                  "act": "Go to another worker or the help desk, where people can see you."
                }
              ],
              "slots": {
                "issue": [
                  "wants you to leave the building with them",
                  "asks you to come to a back room alone",
                  "isn’t listening to you"
                ]
              }
            },
            {
              "front": "A helper tells you to go wait in the parking lot by yourself.",
              "back": "“I’d like to ask someone else, thanks.”",
              "act": "Stay inside and ask a different worker.",
              "say": true
            },
            {
              "front": "A security guard walks you to the help desk.",
              "back": "“Can you stay with me until my family gets here?”",
              "act": "Stay with the staff member and answer their questions.",
              "say": true,
              "alts": [
                "{helper} says, “Your family is on the way.”"
              ],
              "slots": {
                "helper": [
                  "The security guard",
                  "The staff member",
                  "The police officer",
                  "The airport worker"
                ]
              }
            },
            {
              "front": "A worker calls your grandma, and she says she’s coming.",
              "back": "“Can you stay with me until my family gets here?”",
              "act": "Stay with the worker and answer their questions.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "How can you spot a safe helper in a store?",
        "back": "Look for a uniform, apron, or name tag."
      },
      {
        "front": "Besides store workers, who else can be a safe helper?",
        "back": "Police officers, park rangers, and parents with kids nearby."
      },
      {
        "front": "Someone without a uniform says “come with me, I’ll take you to your family.” What should you do?",
        "back": "Say no, and find an official helper instead."
      },
      {
        "front": "What’s the key difference between a real safe helper and someone who just offers to help?",
        "back": "A real helper has a role (badge/uniform) and won’t ask you to go anywhere alone with them."
      },
      {
        "front": "Is it okay to ask a different helper if the first one feels wrong?",
        "back": "Yes — you can always go find another safe helper."
      },
      {
        "front": "Does “looking nice” tell you if someone is a safe helper?",
        "back": "No — look for a real role or job, not how someone looks."
      }
    ],
    "video": {
      "youtubeId": "NYsDo7XXkXo",
      "title": "Finding a safe helper",
      "checkpoints": [
        {
          "time": 20,
          "question": "The character is lost in a store. Who should they look for?",
          "choices": [
            {
              "text": "A worker in a uniform or name tag.",
              "correct": true
            },
            {
              "text": "Anyone standing nearby.",
              "correct": false
            }
          ]
        },
        {
          "time": 50,
          "question": "A stranger without a badge offers to take the character to their family. What should they do?",
          "choices": [
            {
              "text": "Say no and find an official helper.",
              "correct": true
            },
            {
              "text": "Go with them since they offered to help.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Encontrar a un ayudante seguro",
    "tagline": "Cómo reconocer al tipo correcto de ayudante cuando necesitas ayuda.",
    "practicePrompt": "Esta semana, practica con un adulto: señala tres ayudantes seguros a quienes podrías pedir ayuda en un lugar que visites, como una tienda o la escuela.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "store-lost",
              "kicker": "Paso 1",
              "text": "Alex no puede encontrar a Mamá en la tienda y siente un poco de preocupación.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Alex no puede ver a Mamá por ningún lado. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Caminar por toda la tienda buscando.",
                  "correct": false,
                  "outcome": [
                    "Alex camina por toda la tienda.",
                    "Mamá busca, pero Alex ya se fue lejos.",
                    "Mamá llama a Alex, pero Alex está demasiado lejos para oír."
                  ],
                  "feedback": "Caminar por todos lados puede hacer que sea más difícil que Mamá te encuentre — mejor busca a un ayudante seguro."
                },
                {
                  "text": "Buscar a un trabajador con uniforme o gafete de la tienda.",
                  "correct": true,
                  "feedback": "¡Sí! Un trabajador con uniforme es un ayudante seguro que puede ayudarte."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-lost",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "Disculpe, no puedo encontrar a mi mamá."
                },
                {
                  "speaker": "Trabajador",
                  "text": "Vamos a buscarla juntos. Quédate aquí conmigo."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber seguido caminando por su cuenta.",
                  "correct": false,
                  "outcome": [
                    "Alex sigue caminando por su cuenta.",
                    "Alex se aleja más y más de Mamá.",
                    "Mamá busca en cada pasillo, pero no encuentra a Alex."
                  ],
                  "feedback": "Caminar sin compañía hace más difícil que te encuentren — pedirle ayuda al trabajador fue mejor."
                },
                {
                  "text": "Pedirle ayuda al trabajador fue la decisión segura.",
                  "correct": true,
                  "feedback": "¡Sí! Pedirle ayuda al trabajador fue justo lo correcto."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "store-reunion",
              "kicker": "Paso 2",
              "text": "El trabajador llama a Mamá por el altavoz de la tienda, y Mamá llega de inmediato.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-reunion",
              "kicker": "Una pregunta más",
              "text": "¿Qué hace que un trabajador de la tienda sea fácil de reconocer como ayudante seguro?",
              "choices": [
                {
                  "text": "Lleva puesto un uniforme, un delantal o un gafete.",
                  "correct": true,
                  "feedback": "¡Sí! Un uniforme, un delantal o un gafete es una buena pista."
                },
                {
                  "text": "Solo está parado cerca de los juguetes.",
                  "correct": false,
                  "outcome": [
                    "Alex le pide ayuda a alguien junto a los juguetes.",
                    "Esa persona no trabaja en la tienda.",
                    "No puede llamar a Mamá por el altavoz."
                  ],
                  "feedback": "Estar cerca de algo divertido no hace que alguien sea un ayudante seguro — mejor busca un uniforme o un gafete."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-reunion",
              "lines": [
                {
                  "speaker": "Mamá",
                  "text": "¡Muchas gracias por ayudarnos!"
                },
                {
                  "speaker": "Trabajador",
                  "text": "Claro, para eso estoy aquí."
                }
              ],
              "choices": [
                {
                  "text": "El trabajador no era realmente un ayudante seguro.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que el trabajador no era seguro.",
                    "La próxima vez, Alex no le pide ayuda a un trabajador.",
                    "Alex pasa más tiempo sin Mamá y sin nadie que le ayude."
                  ],
                  "feedback": "El trabajador era exactamente el tipo de ayudante seguro a quien pedir ayuda."
                },
                {
                  "text": "El trabajador fue un gran ejemplo de ayudante seguro.",
                  "correct": true,
                  "feedback": "¡Sí! El trabajador fue un gran ejemplo de ayudante seguro."
                }
              ],
              "replySpeaker": "Mamá"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "Una pregunta más",
              "text": "Mientras esperan a Mamá, Alex ve el pasillo de juguetes cerca y quiere ir a mirar. ¿Qué debe hacer Alex?",
              "choices": [
                {
                  "text": "Ir a mirar los juguetes.",
                  "correct": false,
                  "outcome": [
                    "Alex camina al pasillo de juguetes.",
                    "Mamá llega con el trabajador, pero Alex no está ahí.",
                    "Ahora Mamá tiene que buscar a Alex otra vez."
                  ],
                  "feedback": "Quédate con el ayudante seguro hasta que llegue tu adulto. Así tu adulto te puede encontrar."
                },
                {
                  "text": "Quedarse con el trabajador hasta que llegue Mamá.",
                  "correct": true,
                  "feedback": "Sí — quédate con el ayudante seguro hasta que llegue tu adulto. Así tu adulto te puede encontrar."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "store-reunion",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, y luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Ayudante seguro",
                  "right": "Alguien cuyo trabajo es ayudar, como un trabajador o un oficial de policía"
                },
                {
                  "left": "Uniforme o gafete",
                  "right": "Una pista de que alguien podría ser un ayudante seguro"
                },
                {
                  "left": "Quedarse con el ayudante",
                  "right": "Qué hacer mientras te ayudan a encontrar a tu familia"
                }
              ]
            }
          ],
          "recap": [
            "El trabajo de un ayudante seguro es ayudar, como un trabajador de tienda o un oficial de policía.",
            "Un uniforme, un delantal o un gafete es una pista de que alguien podría ser un ayudante seguro.",
            "Solo estar cerca de algo divertido no hace que alguien sea un ayudante seguro.",
            "Quédate con el ayudante seguro mientras te ayuda.",
            "Pedirle ayuda a un ayudante seguro siempre está bien cuando lo necesitas."
          ],
          "flashcards": [
            {
              "front": "No encuentras a tu mamá en la tienda. Hay un trabajador con gafete cerca.",
              "back": "“No encuentro a mi familia.”",
              "act": "Dile al trabajador. Quédate con él mientras llama a tu familia.",
              "say": true,
              "alts": [
                "No encuentras a tu {who} en {place}. Ves a un trabajador con gafete."
              ],
              "slots": {
                "who": [
                  "mamá",
                  "papá",
                  "abuela"
                ],
                "place": [
                  "la tienda",
                  "la biblioteca",
                  "el zoológico"
                ]
              }
            },
            {
              "front": "No ves a tu papá en la tienda. Pasa una trabajadora con delantal.",
              "back": "“No encuentro a mi familia.”",
              "act": "Dile a la trabajadora. Quédate ahí con ella.",
              "say": true
            },
            {
              "front": "Te perdiste en una tienda. ¿Quién te puede ayudar?",
              "back": "“¡Busco un gafete!”",
              "act": "Ve con el trabajador que tiene gafete o uniforme y pídele ayuda.",
              "say": true,
              "alts": [
                "No ves a tu mamá o tu papá en {place}. ¿Quién te puede ayudar?"
              ],
              "slots": {
                "place": [
                  "la tienda grande",
                  "la juguetería",
                  "el supermercado",
                  "la biblioteca"
                ]
              }
            },
            {
              "front": "Pasa mucha gente y no sabes a quién preguntarle.",
              "back": "“¡Busco un gafete!”",
              "act": "Busca a un trabajador con uniforme, delantal o gafete.",
              "say": true
            },
            {
              "front": "Te perdiste en un desfile. Ves a un policía.",
              "back": "“¡Oficial, necesito ayuda!”",
              "act": "Quédate con el policía.",
              "say": true,
              "alts": [
                "Te perdiste en {place}. Hay un policía cerca."
              ],
              "slots": {
                "place": [
                  "el parque",
                  "la feria",
                  "la playa",
                  "el zoológico"
                ]
              }
            },
            {
              "front": "No encuentras a tu familia en una calle con mucha gente. Hay un policía en la esquina.",
              "back": "“¡Oficial, necesito ayuda!”",
              "act": "Camina hacia el policía y quédate con él.",
              "say": true
            },
            {
              "front": "Te perdiste en el patio de juegos. No hay trabajadores, pero hay una mamá con niños en la banca.",
              "back": "“Disculpe, necesito ayuda.”",
              "act": "Quédate con esa mamá. Ella te puede ayudar a encontrar a tu familia.",
              "say": true,
              "alts": [
                "Te perdiste en {place}. Hay una mamá con sus hijos cerca."
              ],
              "slots": {
                "place": [
                  "el parque",
                  "la playa",
                  "la cancha de fútbol"
                ]
              }
            },
            {
              "front": "No ves a tu mamá o tu papá en el parque. Hay un papá con sus hijos cerca.",
              "back": "“Disculpe, necesito ayuda.”",
              "act": "Quédate con ese papá. Él te puede ayudar a encontrar a tu familia.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "park-separated",
              "kicker": "Paso 1",
              "text": "Alex está en un parque grande y se separa de Papá. No hay ningún trabajador de tienda cerca, solo mucha gente disfrutando el parque.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "park-separated",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "¿Quién más, además de un trabajador de tienda, podría ser un ayudante seguro aquí?",
              "choices": [
                {
                  "text": "Cualquier persona que pase, ya que hay mucha gente que se ve amable.",
                  "correct": false,
                  "outcome": [
                    "Alex se acerca a la primera persona que pasa y se ve amable.",
                    "La persona no sabe bien cómo ayudar y solo señala hacia un lugar lejano.",
                    "Alex camina hacia allá y termina todavía más lejos de Papá."
                  ],
                  "feedback": "Verse “amable” no te dice quién es un ayudante seguro — mejor busca a alguien con un trabajo o un rol específico."
                },
                {
                  "text": "Un oficial de policía, un guardabosques o una mamá o un papá con sus propios hijos cerca.",
                  "correct": true,
                  "feedback": "¡Sí! Todos esos son buenos ayudantes seguros para pedir ayuda en un parque."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "park-separated",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "No puedo encontrar a mi papá."
                },
                {
                  "speaker": "Mamá o papá con hijos",
                  "text": "Vamos a pedirle ayuda a ese guardabosques de allá."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haberle preguntado a cualquier desconocido que pasara.",
                  "correct": false,
                  "outcome": [
                    "Alex le pregunta a un desconocido cualquiera que va pasando.",
                    "La persona dice: “Perdón, tengo prisa”, y sigue caminando.",
                    "Alex sigue perdido, y la familia con niños que podía ayudar ya se fue."
                  ],
                  "feedback": "Un desconocido cualquiera no es una opción confiable — pedirle ayuda a una mamá o un papá con hijos cerca fue mejor."
                },
                {
                  "text": "Pedirle ayuda a una mamá o un papá con hijos, que luego encontró a un guardabosques, fue inteligente.",
                  "correct": true,
                  "feedback": "¡Sí! Pedirle ayuda a una mamá o un papá con hijos, que luego encontró a un guardabosques, fue inteligente."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "park-ranger",
              "kicker": "Paso 2",
              "text": "El guardabosques avisa por radio a otros trabajadores del parque y ayuda a Alex a esperar en un lugar seguro y visible hasta que llega Papá.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "park-ranger",
              "kicker": "Una pregunta más",
              "text": "¿Por qué una mamá o un papá con sus propios hijos cerca suele ser un buen ayudante seguro para pedir ayuda?",
              "choices": [
                {
                  "text": "Suelen estar enfocados en mantener seguros a los niños, así que es probable que ayuden con cuidado.",
                  "correct": true,
                  "feedback": "¡Sí! Los padres con hijos suelen estar enfocados en mantener seguros a los niños."
                },
                {
                  "text": "Porque siempre llevan puesto un uniforme.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que los ayudantes seguros siempre llevan uniforme.",
                    "Alex solo busca uniformes y pasa de largo junto a padres con sus hijos.",
                    "Como no hay ningún uniforme a la vista, Alex pasa mucho más tiempo sin Papá y sin nadie que le ayude."
                  ],
                  "feedback": "Los padres con hijos usualmente no llevan uniforme — es su papel de cuidador lo que los hace una buena opción, no un uniforme."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "park-ranger",
              "lines": [
                {
                  "speaker": "Guardabosques",
                  "text": "Hiciste bien en pedir ayuda."
                },
                {
                  "speaker": "Alex",
                  "text": "No sabía a quién preguntarle porque nadie tenía uniforme."
                }
              ],
              "choices": [
                {
                  "text": "Alex solo debería haber buscado uniformes.",
                  "correct": false,
                  "outcome": [
                    "Alex decide buscar solo a personas con uniforme.",
                    "Alex da vueltas por el parque grande buscando un uniforme.",
                    "Alex se aleja más de Papá y tarda mucho más en encontrarlo."
                  ],
                  "feedback": "Los ayudantes seguros también se pueden reconocer sin uniforme, por su trabajo o rol."
                },
                {
                  "text": "Los oficiales de policía, los guardabosques y los padres con hijos también son ayudantes seguros, con o sin uniforme.",
                  "correct": true,
                  "feedback": "¡Sí! Los ayudantes seguros no siempre necesitan un uniforme para ser reconocidos."
                }
              ],
              "replySpeaker": "Guardabosques"
            },
            {
              "type": "decision",
              "illustration": "park-ranger",
              "kicker": "Una pregunta más",
              "text": "Antes de irse, Papá pregunta: “Si nos separamos aquí otra vez y el guardabosques no está cerca, ¿a quién le podrías preguntar?” ¿Cuál es la mejor respuesta?",
              "choices": [
                {
                  "text": "A cualquier persona que pase y se vea amable.",
                  "correct": false,
                  "outcome": [
                    "Alex escoge a alguien que sonríe.",
                    "Esa persona no es trabajador y no está con niños.",
                    "Alex no tiene forma de saber si esa persona ayudará de forma segura."
                  ],
                  "feedback": "Verse amable no te dice quién es un ayudante seguro. Busca un trabajo o un rol, como un trabajador con gafete o una mamá o un papá con hijos."
                },
                {
                  "text": "A un trabajador del puesto de comida con gafete, o a una mamá o un papá con hijos.",
                  "correct": true,
                  "feedback": "Sí — un trabajador con gafete o una mamá o un papá con hijos son buenos ayudantes seguros para pedir ayuda."
                },
                {
                  "text": "A nadie. Caminar por todo el parque sin compañía para buscar.",
                  "correct": false,
                  "outcome": [
                    "Alex camina por todo el parque grande.",
                    "Papá busca en un lugar, y Alex está en otro.",
                    "Papá tarda mucho más en encontrar a Alex."
                  ],
                  "feedback": "Caminar por todos lados hace más difícil que te encuentren. Quédate en un lugar y pídele ayuda a un ayudante seguro."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "park-ranger",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, y luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Oficial de policía o guardabosques",
                  "right": "Un ayudante seguro que puedes reconocer por su trabajo, incluso al aire libre"
                },
                {
                  "left": "Mamá o papá con hijos cerca",
                  "right": "A menudo es un ayudante seguro porque se preocupa por cuidar a los niños"
                },
                {
                  "left": "Alguien que solo “se ve amable”",
                  "right": "No es una forma confiable de saber si alguien es un ayudante seguro"
                }
              ]
            }
          ],
          "recap": [
            "Los ayudantes seguros también existen fuera de las tiendas, como los oficiales de policía y los guardabosques.",
            "Un padre con sus propios hijos cerca suele ser un buen ayudante seguro para pedir ayuda.",
            "Verse “amable” no es una forma confiable de saber si alguien es un ayudante seguro.",
            "Puedes pedirle a un ayudante seguro que te ayude a encontrar a otro ayudante seguro también.",
            "Esperar en un lugar seguro y visible con un ayudante hace más fácil que te encuentren."
          ],
          "flashcards": [
            {
              "front": "Te separas de tu papá en un parque grande. Ves a un guardabosques.",
              "back": "“Me separé de mi familia. ¿Me puede ayudar?”",
              "act": "Quédate con el guardabosques en un lugar donde la gente te pueda ver.",
              "say": true,
              "alts": [
                "Te separas de tu familia en {place}. Ves a {helper}."
              ],
              "slots": {
                "place": [
                  "el parque",
                  "el lago",
                  "el campamento",
                  "la playa"
                ],
                "helper": [
                  "un guardabosques",
                  "una mamá con sus hijos",
                  "un policía",
                  "un papá con sus hijos"
                ]
              }
            },
            {
              "front": "No encuentras a tu familia en la playa. Hay un salvavidas en su silla alta.",
              "back": "“Me separé de mi familia. ¿Me puede ayudar?”",
              "act": "Camina a la silla del salvavidas y quédate ahí.",
              "say": true
            },
            {
              "front": "Una trabajadora de la tienda te pregunta: “¿Cómo podemos encontrar a tu familia?”",
              "back": "“¿Puede llamar a mi mamá? Me sé su número.”",
              "act": "Di el número de teléfono despacio y quédate con quien te ayuda.",
              "say": true,
              "alts": [
                "{helper} te pregunta: “¿Cómo podemos encontrar a tu familia?”"
              ],
              "slots": {
                "helper": [
                  "Un policía",
                  "Un guardabosques",
                  "Una mamá con niños",
                  "Un guardia de seguridad"
                ]
              }
            },
            {
              "front": "El salvavidas te pregunta si sabes el número de teléfono de tu familia.",
              "back": "“¿Puede llamar a mi mamá? Me sé su número.”",
              "act": "Di el número de teléfono despacio y quédate con quien te ayuda.",
              "say": true
            },
            {
              "front": "Te pierdes en un parque grande y no hay tiendas cerca.",
              "back": "“Voy a buscar un uniforme o una familia con niños.”",
              "act": "Pídele ayuda a esa persona y quédate donde estás.",
              "say": true,
              "alts": [
                "No encuentras a tu familia en {place} y no hay tiendas cerca."
              ],
              "slots": {
                "place": [
                  "la playa",
                  "el sendero",
                  "el lago",
                  "las canchas de fútbol"
                ]
              }
            },
            {
              "front": "Hay mucha gente alrededor y no sabes a quién preguntarle.",
              "back": "“Voy a buscar un uniforme o una familia con niños.”",
              "act": "Pídele ayuda a esa persona y quédate donde estás.",
              "say": true
            },
            {
              "front": "El guardabosques dice: “Tu papá ya viene en camino.”",
              "back": "“Voy a esperar aquí, donde me puedan ver.”",
              "act": "Quédate en ese lugar con quien te ayuda hasta que llegue tu familia.",
              "say": true,
              "alts": [
                "{helper} dice: “Tu familia ya viene. Espera aquí conmigo.”"
              ],
              "slots": {
                "helper": [
                  "El policía",
                  "La trabajadora de la tienda",
                  "El salvavidas",
                  "La mamá con niños"
                ]
              }
            },
            {
              "front": "La trabajadora llamó a tu mamá por el altavoz de la tienda.",
              "back": "“Voy a esperar aquí, donde me puedan ver.”",
              "act": "Espera en la entrada de la tienda con la trabajadora hasta que llegue tu mamá.",
              "say": true
            },
            {
              "front": "Una persona sin uniforme dice: “Ven conmigo. Yo sé dónde está tu papá.”",
              "back": "“No, gracias. Voy a buscar a un trabajador.”",
              "act": "Mejor busca a un trabajador, a un policía o a una mamá con niños.",
              "say": true,
              "alts": [
                "Un adulto que no conoces dice: “{line}”"
              ],
              "slots": {
                "line": [
                  "Te llevo al estacionamiento a buscarlos.",
                  "Ven a mi carro. Yo llamo a tu mamá.",
                  "Sígueme. Tu familia está por allá."
                ]
              }
            },
            {
              "front": "Un muchacho dice: “Te ayudo a buscar. Vamos detrás del edificio.”",
              "back": "“No, gracias. Voy a buscar a un trabajador.”",
              "act": "Quédate donde la gente te pueda ver y busca a un trabajador.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "fair-stranger",
              "kicker": "Paso 1",
              "text": "En una feria concurrida, Alex se separa de la Abuela. Un desconocido sin uniforme dice: “Vi a tu abuela. Ven conmigo, te llevo con ella.”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fair-stranger",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Un desconocido sin gafete se ofrece a llevar a Alex a algún lugar. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Ir con el desconocido ya que dijo que vio a la Abuela.",
                  "correct": false,
                  "outcome": [
                    "Alex se va con el desconocido, que se lleva a Alex lejos de la multitud.",
                    "Siguen caminando, y la Abuela no aparece por ningún lado.",
                    "Ahora Alex está en un lugar desconocido con alguien que no conoce, y la Abuela no tiene idea de dónde está."
                  ],
                  "feedback": "Un ayudante seguro no te pide que vayas a solas con él a algún lugar — eso es una señal de advertencia, aunque diga algo que suene útil."
                },
                {
                  "text": "Decir que no, y mejor buscar a un ayudante oficial como un trabajador o un guardia de seguridad.",
                  "correct": true,
                  "feedback": "¡Sí! Un verdadero ayudante seguro no te pedirá que te vayas con él — buscar a un ayudante oficial es la decisión segura."
                },
                {
                  "text": "Seguirlo a cierta distancia para ver si es cierto.",
                  "correct": false,
                  "outcome": [
                    "Alex sigue al desconocido unos pasos atrás para ver si es cierto.",
                    "El desconocido va hacia el estacionamiento, lejos de la feria concurrida.",
                    "Alex se aleja cada vez más de la Abuela y de los guardias, y nadie sabe a dónde fue."
                  ],
                  "feedback": "Seguir a alguien, incluso a distancia, sigue sin ser seguro — mejor busca a un ayudante oficial."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fair-stranger",
              "lines": [
                {
                  "speaker": "Desconocido",
                  "text": "¡Vamos, es por aquí!"
                },
                {
                  "speaker": "Alex",
                  "text": "No, gracias, mejor le pregunto a ese guardia de seguridad."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haberlo seguido ya que el desconocido parecía saber algo.",
                  "correct": false,
                  "outcome": [
                    "Alex sigue al desconocido porque parecía saber algo.",
                    "El desconocido repite: “Ya casi llegamos”, mientras dejan atrás a la multitud.",
                    "La Abuela no está ahí, y ahora Alex está a solas con un desconocido, lejos de cualquiera que pueda ayudar."
                  ],
                  "feedback": "Seguir al desconocido no sería seguro, aunque pareciera saber algo."
                },
                {
                  "text": "Decir que no y buscar a un ayudante oficial fue justo lo correcto.",
                  "correct": true,
                  "feedback": "¡Sí! Decir que no y buscar a un ayudante oficial fue justo lo correcto."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "fair-deskhelp",
              "kicker": "Paso 2",
              "text": "El guardia de seguridad ayuda a Alex a esperar en el mostrador de ayuda de la feria, donde las familias se reencuentran. La Abuela llega unos minutos después, preocupada pero aliviada.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "fair-deskhelp",
              "kicker": "Una pregunta más",
              "text": "¿Cuál es la verdadera diferencia entre un ayudante seguro oficial y alguien que solo se ofrece a ayudar?",
              "choices": [
                {
                  "text": "No hay ninguna diferencia real — cualquiera que ofrezca ayuda debería recibir la misma confianza.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que cualquiera que ofrezca ayuda merece la misma confianza.",
                    "Alex se va con la primera persona que se ofrece, sin fijarse si tiene gafete o uniforme.",
                    "Esa persona aleja a Alex del mostrador de ayuda, el lugar donde la Abuela iría a buscar a Alex."
                  ],
                  "feedback": "Sí hay una diferencia real — un ayudante oficial tiene un rol (gafete, uniforme, trabajo) y no te pedirá que vayas a solas con él."
                },
                {
                  "text": "Un ayudante oficial tiene un rol real, como un gafete o uniforme, y ayuda a la vista de todos — no te pide que te vayas a solas con él.",
                  "correct": true,
                  "feedback": "Exactamente. Esa es la diferencia clave a tener en cuenta."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "fair-deskhelp",
              "lines": [
                {
                  "speaker": "Abuela",
                  "text": "¡Qué alivio que encontraras el mostrador de ayuda en vez de ir con esa persona!"
                },
                {
                  "speaker": "Alex",
                  "text": "No tenía gafete, así que busqué a alguien que sí tuviera uno."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber confiado en cualquiera que ofreciera ayuda.",
                  "correct": false,
                  "outcome": [
                    "Alex decide confiar la próxima vez en cualquiera que ofrezca ayuda.",
                    "En el siguiente evento concurrido, Alex se va con alguien solo porque se ofreció.",
                    "Alex termina lejos de la multitud con alguien que no conoce, y nadie de su familia sabe dónde está."
                  ],
                  "feedback": "Confiar en cualquiera que ofrezca ayuda no es seguro — lo importante es buscar un rol real."
                },
                {
                  "text": "Buscar un rol real, como un gafete, fue exactamente el instinto correcto.",
                  "correct": true,
                  "feedback": "¡Sí! Buscar un rol real fue exactamente el instinto correcto."
                }
              ],
              "replySpeaker": "Abuela"
            },
            {
              "type": "sequence",
              "illustration": "fair-deskhelp",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Un desconocido sin uniforme se ofreció a llevar a Alex con la Abuela.",
                "Alex dijo que no y, en cambio, buscó a un guardia de seguridad.",
                "El guardia ayudó a Alex a esperar en el mostrador de ayuda."
              ],
              "text": "Más tarde, otro desconocido se ofrece a ayudar a Alex a buscar un juguete perdido, pero tampoco tiene uniforme ni gafete. ¿Qué debería recordar Alex?",
              "choices": [
                {
                  "text": "Como es un pedido más pequeño, está bien aceptar cualquier oferta de ayuda.",
                  "correct": false,
                  "outcome": [
                    "Alex piensa que un juguete perdido es algo pequeño, así que está bien aceptar.",
                    "El desconocido dice que el juguete está “detrás de las carpas” y empieza a alejarse de la multitud.",
                    "Alex está saliendo del área segura y concurrida con alguien sin un rol real, y la Abuela no puede ver a dónde va."
                  ],
                  "feedback": "La misma regla vale incluso para cosas pequeñas — un verdadero ayudante no necesita que vayas a solas con él a ningún lado."
                },
                {
                  "text": "La misma regla sigue valiendo: buscar a alguien con un rol real, y nunca ir a solas con alguien que solo se ofrece.",
                  "correct": true,
                  "feedback": "¡Sí! La misma regla sigue valiendo, sea un pedido grande o pequeño."
                }
              ]
            }
          ],
          "recap": [
            "Un verdadero ayudante seguro nunca te pide que vayas a solas con él a algún lugar.",
            "Si alguien sin gafete ni uniforme se ofrece a “llevarte” a algún lugar, dile que no y mejor busca a un ayudante oficial.",
            "Un ayudante oficial tiene un rol real — un gafete, un uniforme o un trabajo — y ayuda a la vista de todos.",
            "Está bien decirle que no a la oferta de una persona e ir a buscar a otro ayudante.",
            "Esta regla vale incluso para cosas pequeñas, no solo para grandes emergencias."
          ],
          "flashcards": [
            {
              "front": "En una feria llena de gente, un desconocido sin uniforme dice: “Vi a tu abuela. Ven conmigo.”",
              "back": "“No. Voy a ir al punto de información.”",
              "act": "Camina al punto de información o hacia alguien del personal, a la vista de todos.",
              "say": true,
              "alts": [
                "Una persona sin gafete dice: “{line}”"
              ],
              "slots": {
                "line": [
                  "Tu familia está en la salida. Ven conmigo.",
                  "Te puedo llevar en mi carro a buscar a tus papás.",
                  "Vamos a buscarlos detrás del edificio."
                ]
              }
            },
            {
              "front": "Un desconocido te ofrece ayudarte a buscar tu teléfono perdido, lejos de la gente.",
              "back": "“No. Voy a ir al punto de información.”",
              "act": "Quédate a la vista y ve con alguien del personal.",
              "say": true
            },
            {
              "front": "Te separaste de tu abuela en un concierto. Llegas con alguien del personal.",
              "back": "“¿Puede llamar a mi familia o decir mi nombre por el altavoz?”",
              "act": "Da tu nombre y un número de teléfono. Quédate en el punto de información.",
              "say": true,
              "alts": [
                "Te separaste de {who} en {place}. Encuentras a alguien del personal."
              ],
              "slots": {
                "who": [
                  "tu abuela",
                  "tus papás",
                  "tu grupo"
                ],
                "place": [
                  "un concierto",
                  "el aeropuerto",
                  "un estadio",
                  "un parque de diversiones"
                ]
              }
            },
            {
              "front": "Un guardia de seguridad te pregunta cómo te puede ayudar a encontrar a tu familia.",
              "back": "“¿Puede llamar a mi familia o decir mi nombre por el altavoz?”",
              "act": "Da tu nombre y un número de teléfono. Quédate en el punto de información.",
              "say": true
            },
            {
              "front": "Una persona amable se ofrece a ayudarte a encontrar tu autobús en una estación grande.",
              "back": "“Me fijo en el gafete, no en la sonrisa.”",
              "act": "Ve con alguien que tenga placa, uniforme o gafete.",
              "say": true,
              "alts": [
                "Un adulto sonriente sin uniforme se ofrece a ayudarte en {place}."
              ],
              "slots": {
                "place": [
                  "el centro comercial",
                  "el estadio",
                  "la estación de tren",
                  "el parque de diversiones"
                ]
              }
            },
            {
              "front": "Alguien dice: “Soy muy buena gente, puedes confiar en mí”, pero no tiene uniforme ni gafete.",
              "back": "“Me fijo en el gafete, no en la sonrisa.”",
              "act": "Ve con alguien que tenga placa, uniforme o gafete.",
              "say": true
            },
            {
              "front": "El primer trabajador al que le preguntas dice: “Estoy ocupado. Búscalos tú.”",
              "back": "“Prefiero preguntarle a otra persona, gracias.”",
              "act": "Busca a otro trabajador o a un guardia de seguridad.",
              "say": true,
              "alts": [
                {
                  "front": "La persona a la que le pediste ayuda {issue}.",
                  "act": "Ve con otro trabajador o al punto de información, donde la gente te pueda ver."
                }
              ],
              "slots": {
                "issue": [
                  "quiere que salgas del edificio con ella",
                  "te pide que vayas a solas a un cuarto de atrás",
                  "no te está escuchando"
                ]
              }
            },
            {
              "front": "Alguien que te está ayudando te dice que esperes a solas en el estacionamiento.",
              "back": "“Prefiero preguntarle a otra persona, gracias.”",
              "act": "Quédate adentro y pregúntale a otro trabajador.",
              "say": true
            },
            {
              "front": "Un guardia de seguridad te acompaña al punto de información.",
              "back": "“¿Se puede quedar conmigo hasta que llegue mi familia?”",
              "act": "Quédate con esa persona del personal y contesta sus preguntas.",
              "say": true,
              "alts": [
                "{helper} dice: “Tu familia ya viene en camino.”"
              ],
              "slots": {
                "helper": [
                  "El guardia de seguridad",
                  "La persona del personal",
                  "El policía",
                  "La trabajadora del aeropuerto"
                ]
              }
            },
            {
              "front": "Una trabajadora llama a tu abuela, y ella dice que ya viene.",
              "back": "“¿Se puede quedar conmigo hasta que llegue mi familia?”",
              "act": "Quédate con la trabajadora y contesta sus preguntas.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "¿Cómo puedes reconocer a un ayudante seguro en una tienda?",
        "back": "Busca un uniforme, un delantal o un gafete."
      },
      {
        "front": "Además de los trabajadores de tienda, ¿quién más puede ser un ayudante seguro?",
        "back": "Oficiales de policía, guardabosques y padres con hijos cerca."
      },
      {
        "front": "Alguien sin uniforme dice “ven conmigo, te llevo con tu familia.” ¿Qué deberías hacer?",
        "back": "Decir que no y buscar a un ayudante oficial."
      },
      {
        "front": "¿Cuál es la diferencia clave entre un verdadero ayudante seguro y alguien que solo se ofrece a ayudar?",
        "back": "Un verdadero ayudante tiene un rol (gafete/uniforme) y no te pedirá que vayas a solas con él a ningún lado."
      },
      {
        "front": "¿Está bien pedirle ayuda a otro ayudante si algo del primero no te parece bien?",
        "back": "Sí — siempre puedes ir a buscar a otro ayudante seguro."
      },
      {
        "front": "¿“Verse amable” te dice si alguien es un ayudante seguro?",
        "back": "No — busca un rol o trabajo real, no cómo se ve alguien."
      }
    ],
    "video": {
      "youtubeId": "NYsDo7XXkXo",
      "title": "Encontrar a un ayudante seguro",
      "checkpoints": [
        {
          "time": 20,
          "question": "El personaje está perdido en una tienda. ¿A quién debería buscar?",
          "choices": [
            {
              "text": "A un trabajador con uniforme o gafete.",
              "correct": true
            },
            {
              "text": "A cualquiera que esté cerca.",
              "correct": false
            }
          ]
        },
        {
          "time": 50,
          "question": "Un desconocido sin gafete se ofrece a llevar al personaje con su familia. ¿Qué debería hacer?",
          "choices": [
            {
              "text": "Decir que no y buscar a un ayudante oficial.",
              "correct": true
            },
            {
              "text": "Ir con esa persona ya que se ofreció a ayudar.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
