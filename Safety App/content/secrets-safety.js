/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['secrets-safety'] = {
  "en": {
    "title": "Safe and Unsafe Secrets",
    "tagline": "Learning the difference between fun secrets and secrets that need to be told.",
    "practicePrompt": "This week, ask a grown-up you trust: what's a secret I should always tell you about?",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "secret-worried",
              "kicker": "Step 1",
              "text": "Alex’s older sibling whispers, “Don’t tell Mom, but I got her a birthday present — it’s a secret until Saturday!”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-worried",
              "kicker": "Is this a safe secret?",
              "text": "This secret is about a surprise present. Is it a safe secret to keep for a little while?",
              "choices": [
                {
                  "text": "Yes — a surprise present is a fun, safe secret to keep for a short time.",
                  "correct": true,
                  "feedback": "Right! A surprise party or gift is a safe secret because it makes people happy and isn’t hiding anything scary or unsafe."
                },
                {
                  "text": "No — Alex should never keep any secret, ever.",
                  "correct": false,
                  "outcome": [
                    "Alex runs to tell Mom about the present.",
                    "The surprise is ruined.",
                    "Alex’s sibling wraps the present, but Mom already knows what it is."
                  ],
                  "feedback": "Not quite — some secrets, like fun surprises, are safe to keep. The important thing is knowing the difference between safe and unsafe secrets."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-worried",
              "lines": [
                {
                  "speaker": "Sibling",
                  "text": "Shh, don’t tell Mom about the present!"
                },
                {
                  "speaker": "Alex",
                  "text": "Okay, that’s a fun secret to keep until Saturday!"
                }
              ],
              "choices": [
                {
                  "text": "Alex should never keep any secret at all.",
                  "correct": false,
                  "outcome": [
                    "Alex tells Mom about the present.",
                    "Mom isn’t surprised on Saturday.",
                    "Alex’s sibling worked hard, but the surprise is spoiled."
                  ],
                  "feedback": "Some secrets, like fun surprises, are safe to keep — this isn’t one to worry about."
                },
                {
                  "text": "A surprise present is a safe secret to keep for a little while.",
                  "correct": true,
                  "feedback": "Yes — a fun surprise like this is a safe secret."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "secret-safe",
              "kicker": "Step 2",
              "text": "On Saturday, Alex helps give Mom the present, and everyone is happy and surprised.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-safe",
              "kicker": "One more check",
              "text": "Later, someone tells Alex, “This is a secret — don’t ever tell your grown-up, or something bad will happen.” Is that a safe secret?",
              "choices": [
                {
                  "text": "No — that’s an unsafe secret, and Alex should tell a trusted adult right away.",
                  "correct": true,
                  "feedback": "Exactly right. A secret that uses a scary threat, or that you’re told to NEVER tell a grown-up, is an unsafe secret to tell right away."
                },
                {
                  "text": "Yes — Alex should keep it because they were told to.",
                  "correct": false,
                  "outcome": [
                    "Alex keeps the scary secret.",
                    "No grown-up knows what happened.",
                    "So no grown-up can help or make it stop."
                  ],
                  "feedback": "Being told to keep a secret forever, especially with a scary warning, is exactly the sign of an unsafe secret — tell a trusted adult."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-worried",
              "lines": [
                {
                  "speaker": "Someone",
                  "text": "This is a secret — don’t ever tell your grown-up, or something bad will happen."
                },
                {
                  "speaker": "Alex (thinking)",
                  "text": "That sounds scary — I need to tell someone."
                }
              ],
              "choices": [
                {
                  "text": "Keep the secret because they were told to.",
                  "correct": false,
                  "outcome": [
                    "Alex keeps the secret quiet.",
                    "Alex worries about it every night.",
                    "No grown-up knows, so no one can help."
                  ],
                  "feedback": "A scary threat like that means it’s an unsafe secret — it should be told, not kept."
                },
                {
                  "text": "Tell a trusted adult right away since that’s an unsafe secret.",
                  "correct": true,
                  "feedback": "Exactly right — a threat like that is a clear sign to tell a trusted adult."
                }
              ]
            },
            {
              "type": "decision",
              "illustration": "secret-worried",
              "kicker": "One more check",
              "text": "Later, a kid at the park pushes Alex and says, “Don’t tell your grown-up, or I won’t be your friend.” Is that a safe secret to keep?",
              "choices": [
                {
                  "text": "Yes. Keep it so the kid stays your friend.",
                  "correct": false,
                  "outcome": [
                    "Alex keeps the secret.",
                    "Alex feels worried inside.",
                    "The kid could push again, and no grown-up knows."
                  ],
                  "feedback": "A secret about someone getting hurt is not a safe secret. Tell a trusted grown-up."
                },
                {
                  "text": "No. Tell a trusted grown-up.",
                  "correct": true,
                  "feedback": "Yes — a secret about getting hurt is not safe to keep. Tell a trusted grown-up right away."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "secret-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "A safe secret",
                  "right": "Makes people happy, like a surprise"
                },
                {
                  "left": "An unsafe secret",
                  "right": "Involves fear or a “never tell” rule"
                },
                {
                  "left": "Telling a trusted adult",
                  "right": "The right move for an unsafe secret"
                }
              ]
            }
          ],
          "recap": [
            "A fun surprise, like a present, is a safe secret.",
            "An unsafe secret uses a scary threat, or says to “never” tell a grown-up.",
            "Safe secrets make people happy; unsafe secrets make you feel scared or worried.",
            "Always tell a trusted adult about an unsafe secret, right away.",
            "A scary threat attached to a secret is a clear sign to tell a trusted adult."
          ],
          "flashcards": [
            {
              "front": "Your big sister whispers, “Shh! We got Mom a birthday present.”",
              "back": "“That’s a fun surprise!”",
              "act": "Keep it until the surprise day. Then everyone knows!",
              "say": true,
              "alts": [
                "{who} whispers, “We’re making {gift} for Mom. It’s a surprise!”"
              ],
              "slots": {
                "who": [
                  "Your brother",
                  "Your dad",
                  "Your grandma",
                  "Your sister"
                ],
                "gift": [
                  "a card",
                  "a cake",
                  "a picture"
                ]
              }
            },
            {
              "front": "Your class is planning a surprise party for your teacher.",
              "back": "“That’s a fun surprise!”",
              "act": "Keep it quiet until the party.",
              "say": true
            },
            {
              "front": "Someone says, “Don’t ever tell your mom, or something bad will happen.”",
              "back": "“No! No yucky secrets!”",
              "act": "Go tell your grown-up right away.",
              "say": true,
              "alts": [
                "{who} says, “This is our secret. Don’t tell {grownup}.”"
              ],
              "slots": {
                "who": [
                  "A big kid",
                  "A neighbor",
                  "A grown-up at the park"
                ],
                "grownup": [
                  "your mom",
                  "your dad",
                  "anyone"
                ]
              }
            },
            {
              "front": "A kid says, “If you tell, I won’t be your friend.”",
              "back": "“No! No yucky secrets!”",
              "act": "Go tell your grown-up right away.",
              "say": true
            },
            {
              "front": "A secret makes your tummy hurt. Now you see your mom.",
              "back": "“I have a yucky secret.”",
              "act": "Tell your mom the whole secret. You are not in trouble.",
              "say": true,
              "alts": [
                {
                  "front": "Someone said, “Don’t tell, or you’ll be in trouble.” Now you see {who}.",
                  "act": "Tell the secret. You are not in trouble."
                }
              ],
              "slots": {
                "who": [
                  "your dad",
                  "your teacher",
                  "your mom",
                  "your grandpa"
                ]
              }
            },
            {
              "front": "A secret makes you feel scared at bedtime. Your dad comes to say good night.",
              "back": "“I have a yucky secret.”",
              "act": "Tell your dad the secret.",
              "say": true
            },
            {
              "front": "A kid says, “Can you keep a secret?”",
              "back": "“Is it a surprise?”",
              "act": "A surprise gets told soon. If not, tell your grown-up.",
              "say": true,
              "alts": [
                "{who} at {place} says, “Promise you won’t tell?”"
              ],
              "slots": {
                "who": [
                  "A kid",
                  "A big kid",
                  "Your friend"
                ],
                "place": [
                  "school",
                  "the park",
                  "the pool"
                ]
              }
            },
            {
              "front": "Your cousin whispers, “I have a secret. Don’t tell anyone.”",
              "back": "“Is it a surprise?”",
              "act": "A surprise gets told soon. If not, tell your grown-up.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "secret-worried",
              "kicker": "Step 1",
              "text": "A friend tells Alex, “I broke my mom’s favorite mug and hid the pieces. Don’t tell anyone, promise?”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-worried",
              "kicker": "What should Alex do?",
              "text": "The friend wants Alex to keep this a secret. What’s the best choice?",
              "choices": [
                {
                  "text": "Promise and never say anything to anyone.",
                  "correct": false,
                  "outcome": [
                    "Alex promises and never says a word.",
                    "The friend’s mom finds the hidden pieces and asks, “Who broke my mug?”",
                    "The friend gets in more trouble for hiding it, and the friend’s mom finds out Alex knew all along."
                  ],
                  "feedback": "This kind of secret is about hiding something from a parent that they’ll probably need to know about — it’s better to gently encourage the friend to tell, or tell a trusted adult yourself."
                },
                {
                  "text": "Say, “I think you should tell your mom — it was an accident,” and encourage them, or tell a trusted adult if it’s really bothering Alex.",
                  "correct": true,
                  "feedback": "Yes — gently encouraging honesty, or telling a trusted adult if you’re worried, is a good way to handle secrets that involve hiding something from a parent."
                },
                {
                  "text": "Tell everyone at school about it right away to be funny.",
                  "correct": false,
                  "outcome": [
                    "Alex tells everyone at school about the broken mug to be funny.",
                    "Kids laugh and tease the friend about it.",
                    "The friend stops sitting with Alex and doesn’t tell Alex secrets anymore."
                  ],
                  "feedback": "Spreading someone’s secret around to be funny isn’t kind and isn’t really the point — the goal is honesty with the parent, not embarrassing your friend."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-worried",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "I broke Mom’s favorite mug and hid the pieces. Don’t tell anyone, promise?"
                },
                {
                  "speaker": "Alex",
                  "text": "I think you should tell your mom — it was an accident."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have just promised and said nothing.",
                  "correct": false,
                  "outcome": [
                    "Alex just promises and says nothing.",
                    "The friend keeps worrying about the hidden pieces.",
                    "The friend never gets the chance to fix things with their mom."
                  ],
                  "feedback": "Just promising and staying quiet wouldn’t help the friend fix the situation."
                },
                {
                  "text": "Encouraging honesty was a good choice.",
                  "correct": true,
                  "feedback": "Yes — gently encouraging honesty is exactly the right approach."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "secret-safe",
              "kicker": "Step 2",
              "text": "Alex encourages the friend to tell the truth. The friend tells their mom, who is glad they were honest.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-safe",
              "kicker": "One more check",
              "text": "How can you tell the difference between a secret that’s okay to keep quietly and one you should tell a trusted adult about?",
              "choices": [
                {
                  "text": "Ask: does this secret involve someone being hurt, scared, or in trouble, or is it just a fun surprise?",
                  "correct": true,
                  "feedback": "Exactly — that question is a good way to sort safe secrets (like surprises) from ones that need a trusted adult to know."
                },
                {
                  "text": "Any secret a friend asks you to keep should always be kept, no matter what it’s about.",
                  "correct": false,
                  "outcome": [
                    "Alex believes every secret a friend asks for must be kept.",
                    "Later, a friend tells Alex about getting hurt and says, “Don’t tell.”",
                    "Alex keeps quiet, so no grown-up knows the friend needs help."
                  ],
                  "feedback": "Not every secret should automatically be kept — what the secret is actually about matters a lot."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-safe",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "Thanks for encouraging me — my mom wasn’t even mad."
                },
                {
                  "speaker": "Alex",
                  "text": "How do I know when a secret needs a trusted adult?"
                }
              ],
              "choices": [
                {
                  "text": "Any secret should always just be kept no matter what.",
                  "correct": false,
                  "outcome": [
                    "Alex decides every secret should always be kept.",
                    "Later, a kid tells Alex a secret about being bullied on the bus.",
                    "Alex keeps it, and the kid never gets help from a grown-up."
                  ],
                  "feedback": "That’s not a safe rule — some secrets really do need to be told."
                },
                {
                  "text": "To ask if it involves someone hurt, scared, or in trouble.",
                  "correct": true,
                  "feedback": "Exactly right — that question sorts safe secrets from ones worth telling an adult."
                }
              ],
              "replySpeaker": "Friend"
            },
            {
              "type": "decision",
              "illustration": "secret-safe",
              "kicker": "One more check",
              "text": "The next week, a classmate tells Alex, “An older kid on my bus keeps hurting me. Please don’t tell anyone.” What is the best choice?",
              "choices": [
                {
                  "text": "Promise to keep it secret so the classmate is not upset.",
                  "correct": false,
                  "outcome": [
                    "Alex promises and says nothing.",
                    "The older kid keeps hurting the classmate.",
                    "No grown-up knows, so no one can help."
                  ],
                  "feedback": "A secret about someone being hurt is one a trusted adult needs to know, even if you promised."
                },
                {
                  "text": "Tell a trusted adult, like the teacher, because someone is being hurt.",
                  "correct": true,
                  "feedback": "Yes — someone is being hurt, so a trusted adult needs to know. Telling is how the classmate gets help."
                },
                {
                  "text": "Try to fix it alone by yelling at the older kid.",
                  "correct": false,
                  "outcome": [
                    "Alex yells at the older kid on the bus.",
                    "The older kid gets angry, and things get worse.",
                    "Still, no grown-up knows what is happening."
                  ],
                  "feedback": "You do not have to fix it alone. A secret about someone being hurt is one to tell a trusted adult."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "secret-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Gently encouraging honesty",
                  "right": "Helps a friend fix the situation instead of hiding it"
                },
                {
                  "left": "A secret about someone hurt, scared, or in trouble",
                  "right": "Worth telling a trusted adult about"
                },
                {
                  "left": "A fun surprise secret",
                  "right": "Okay to keep for a little while"
                }
              ]
            }
          ],
          "recap": [
            "Fun surprises are okay to keep secret for a little while.",
            "Secrets about someone hiding a mistake, or someone being hurt or scared, are worth telling a trusted adult about.",
            "Gently encouraging a friend to be honest is often a kind first step.",
            "Ask yourself: is this secret about something scary, hurtful, or someone in trouble?",
            "Encouraging honesty helps fix the real problem instead of hiding it."
          ],
          "flashcards": [
            {
              "front": "A friend says, “I broke my mom’s favorite mug and hid the pieces. Don’t tell anyone, promise?”",
              "back": "“I think you should tell the truth.”",
              "act": "Help them tell. If it still bothers you, tell a trusted adult.",
              "say": true,
              "alts": [
                "A friend says, “I {mistake}. Don’t tell anyone, promise?”"
              ],
              "slots": {
                "mistake": [
                  "broke my sister’s toy",
                  "lost my library book",
                  "spilled juice on the couch",
                  "broke a window with my ball"
                ]
              }
            },
            {
              "front": "Your brother hid a bad grade and asks you not to tell your parents.",
              "back": "“I think you should tell the truth.”",
              "act": "Ask him to tell the truth. If he won’t, tell a trusted adult.",
              "say": true
            },
            {
              "front": "A friend asks you to keep a secret, and you’re not sure what to do.",
              "back": "“Is someone hurt, scared, or in trouble?”",
              "act": "If yes, tell a trusted adult. If it’s a fun surprise, keep it.",
              "say": true,
              "alts": [
                "{who} tells you a secret and says, “Don’t tell anyone.”"
              ],
              "slots": {
                "who": [
                  "A classmate",
                  "Your cousin",
                  "A kid on your team",
                  "An older kid"
                ]
              }
            },
            {
              "front": "You can’t stop thinking about something a friend told you.",
              "back": "“Is someone hurt, scared, or in trouble?”",
              "act": "If yes, tell a trusted adult. If it’s a fun surprise, keep it.",
              "say": true
            },
            {
              "front": "A kid says, “If you tell, I won’t be your friend anymore.”",
              "back": "“That secret makes me feel bad. I’m going to tell.”",
              "act": "Tell a trusted adult anyway.",
              "say": true,
              "alts": [
                {
                  "front": "A friend shows you {thing} and says, “Don’t tell anyone.”",
                  "act": "Tell a trusted adult right away."
                }
              ],
              "slots": {
                "thing": [
                  "a lighter",
                  "a mean video about a classmate",
                  "medicine they took from home"
                ]
              }
            },
            {
              "front": "An older kid says, “Don’t tell, or you’ll be in big trouble.”",
              "back": "“That secret makes me feel bad. I’m going to tell.”",
              "act": "You won’t be in trouble. Tell a trusted adult.",
              "say": true
            },
            {
              "front": "After school, you keep thinking about a secret that scares you. Your mom asks what’s wrong.",
              "back": "“I was told to keep a secret, but it feels wrong.”",
              "act": "Tell the whole secret. You are never in trouble for telling.",
              "say": true,
              "alts": [
                "You keep thinking about a secret {place}. Now you are with {who}."
              ],
              "slots": {
                "place": [
                  "from recess",
                  "from the bus",
                  "from a sleepover",
                  "from camp"
                ],
                "who": [
                  "your teacher",
                  "your dad",
                  "the school counselor"
                ]
              }
            },
            {
              "front": "Someone gave you a toy and said, “Don’t tell your parents.” Now your dad is here.",
              "back": "“I was told to keep a secret, but it feels wrong.”",
              "act": "Tell your dad about the toy and the secret.",
              "say": true
            },
            {
              "front": "Your dad asks what you made him at school for Father’s Day.",
              "back": "“It’s a surprise. You’ll see soon!”",
              "act": "Keep the surprise until the day, then give it.",
              "say": true,
              "alts": [
                "A few days before {day}, {who} asks, “What did you make for me?”"
              ],
              "slots": {
                "day": [
                  "the party",
                  "the holiday",
                  "the big day"
                ],
                "who": [
                  "your mom",
                  "your grandma",
                  "your dad",
                  "your aunt"
                ]
              }
            },
            {
              "front": "Your friend keeps guessing what you got them for their birthday.",
              "back": "“It’s a surprise. You’ll see soon!”",
              "act": "Keep the surprise until the party.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "secret-worried",
              "kicker": "Step 1",
              "text": "An adult Alex knows a little says, “I’ll get you that game you want, but this has to be our secret — don’t tell your parents about our visits.”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-worried",
              "kicker": "What should Alex do?",
              "text": "The adult is offering something Alex wants in exchange for a secret from parents. What’s the safest choice?",
              "choices": [
                {
                  "text": "Accept the game and keep the secret since it seems like a nice gift.",
                  "correct": false,
                  "outcome": [
                    "Alex takes the game and agrees not to tell Alex’s parents about the visits.",
                    "The adult starts asking for more visits and keeps reminding Alex to stay quiet.",
                    "Alex’s parents never hear about it, so no trusted adult can step in and stop it."
                  ],
                  "feedback": "An adult offering gifts in exchange for secrecy from your parents is a serious warning sign, no matter how nice the gift is or how nice the adult seems."
                },
                {
                  "text": "Say no to keeping it secret, and tell a trusted adult about the offer and the request for secrecy.",
                  "correct": true,
                  "feedback": "Yes — telling a trusted adult about being offered something in exchange for a secret from your parents is exactly the right move."
                },
                {
                  "text": "Accept the gift now, but tell a parent about it in a few months.",
                  "correct": false,
                  "outcome": [
                    "Alex accepts the game and plans to tell a parent later.",
                    "Over the next few months, the visits keep happening and the adult keeps asking Alex to stay quiet.",
                    "By the time Alex finally speaks up, the secret has gone on for months with no trusted adult able to step in."
                  ],
                  "feedback": "Waiting to tell someone means the situation continues in the meantime — it’s safer to tell a trusted adult as soon as possible."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-worried",
              "lines": [
                {
                  "speaker": "Adult",
                  "text": "I’ll get you that game, but don’t tell your parents about our visits."
                },
                {
                  "speaker": "Alex (thinking)",
                  "text": "That doesn’t feel right — I need to tell someone."
                }
              ],
              "choices": [
                {
                  "text": "Accept the gift and keep the secret.",
                  "correct": false,
                  "outcome": [
                    "Alex accepts the gift and keeps the visits a secret.",
                    "The adult brings more gifts and keeps saying, “Remember, this is just between us.”",
                    "Alex’s parents still don’t know, so the visits and gifts keep coming and nobody steps in."
                  ],
                  "feedback": "A gift tied to secrecy from parents is a serious warning sign — don’t keep that secret."
                },
                {
                  "text": "Say no and tell a trusted adult about the offer.",
                  "correct": true,
                  "feedback": "Exactly right — telling a trusted adult is the safe response here."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "secret-safe",
              "kicker": "Step 2",
              "text": "Alex tells a parent right away. The parent thanks Alex, takes it seriously, and helps make sure Alex is safe.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-safe",
              "kicker": "One more check",
              "text": "Why is “I’ll give you something, but keep our secret from your parents” considered a classic unsafe-secret pattern?",
              "choices": [
                {
                  "text": "Because it combines a reward with a rule of hiding something specifically from parents, which is a known way people try to keep kids quiet.",
                  "correct": true,
                  "feedback": "Exactly — that specific combination (a gift or reward plus secrecy from parents) is a well-known warning sign taught in safety programs for exactly this reason."
                },
                {
                  "text": "Because receiving any gift from any adult is always unsafe.",
                  "correct": false,
                  "outcome": [
                    "Alex believes any gift from any adult is always unsafe.",
                    "When Grandpa gives Alex a birthday present, Alex refuses it and pushes it away.",
                    "Grandpa puts the present back in the bag, and the party stops for a moment — all over a normal, safe gift."
                  ],
                  "feedback": "Gifts by themselves aren’t automatically unsafe — the warning sign is a gift paired with pressure to hide something specifically from your parents."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-safe",
              "lines": [
                {
                  "speaker": "Parent",
                  "text": "Thank you for telling me about this right away."
                },
                {
                  "speaker": "Alex",
                  "text": "Am I in trouble for almost keeping the secret?"
                }
              ],
              "choices": [
                {
                  "text": "Yes, almost keeping the secret means you’re in trouble.",
                  "correct": false,
                  "outcome": [
                    "Alex believes almost keeping the secret means Alex is in trouble.",
                    "The next time something feels off, Alex hesitates to tell, afraid of getting in trouble.",
                    "Worry about trouble keeps Alex quiet right when telling would help the most."
                  ],
                  "feedback": "That’s not true — you’re never in trouble for telling a trusted adult about this."
                },
                {
                  "text": "No, you’re never in trouble for telling a trusted adult about this.",
                  "correct": true,
                  "feedback": "Exactly right — telling always helps, and it’s never something to get in trouble for."
                }
              ],
              "replySpeaker": "Parent"
            },
            {
              "type": "sequence",
              "illustration": "secret-safe",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "An adult offered Alex a game in exchange for keeping their visits secret from parents.",
                "Alex said no to keeping the secret.",
                "Alex told a parent right away about the offer."
              ],
              "text": "A different adult later offers Alex something similar, but says it’s different because they’re a family friend. What should Alex remember?",
              "choices": [
                {
                  "text": "Being a family friend makes that kind of offer safe to accept.",
                  "correct": false,
                  "outcome": [
                    "Alex decides a family friend’s offer must be safe.",
                    "Alex accepts the gift and keeps it a secret from Alex’s parents.",
                    "The same unsafe pattern starts again, and this time no trusted adult knows about it."
                  ],
                  "feedback": "How familiar the person is doesn’t change the pattern — a reward plus secrecy from parents is still a warning sign."
                },
                {
                  "text": "A reward paired with secrecy from parents is a warning sign no matter who offers it.",
                  "correct": true,
                  "feedback": "Exactly right — that specific pattern is a well-known warning sign, regardless of who it comes from."
                }
              ]
            }
          ],
          "recap": [
            "A gift or reward combined with “keep this secret from your parents” is a well-known warning sign.",
            "This is true no matter how nice, familiar, or trusted the adult seems.",
            "Tell a trusted adult about the offer and the request for secrecy as soon as possible.",
            "You are never in trouble for telling a trusted adult about something like this.",
            "That specific pattern — a reward plus secrecy from parents — is a well-known warning sign."
          ],
          "flashcards": [
            {
              "front": "An adult you know a little says, “I’ll get you that game you want, but don’t tell your parents about our visits.”",
              "back": "“I don’t want anything that comes with a secret.”",
              "act": "Say no, and tell a trusted adult about the offer.",
              "say": true,
              "alts": [
                "{who} offers you {gift} if you keep it between the two of you."
              ],
              "slots": {
                "who": [
                  "A family friend",
                  "A coach",
                  "An adult in your neighborhood",
                  "Someone you met online"
                ],
                "gift": [
                  "a new game",
                  "gift cards",
                  "concert tickets",
                  "a phone"
                ]
              }
            },
            {
              "front": "A family friend says, “This gift is different. I’m almost family, so keep it quiet.”",
              "back": "“I don’t want anything that comes with a secret.”",
              "act": "Say no, thank you, and tell a parent.",
              "say": true
            },
            {
              "front": "A coach offered you new shoes if you kept your private chats secret. Now you’re home with your dad.",
              "back": "“Someone offered me something to keep a secret.”",
              "act": "Tell your dad the details. He will help you.",
              "say": true,
              "alts": [
                {
                  "front": "Someone online sent you {gift} and said, “Don’t tell your parents.”",
                  "act": "Show a parent the messages. Don’t delete them."
                }
              ],
              "slots": {
                "gift": [
                  "game credits",
                  "a gift card",
                  "money"
                ]
              }
            },
            {
              "front": "A neighbor gave you money and said, “Keep it quiet.” Your mom asks where the money came from.",
              "back": "“Someone offered me something to keep a secret.”",
              "act": "Tell her the truth. You are not in trouble.",
              "say": true
            },
            {
              "front": "An adult says, “It’s different with me. I’m a family friend.”",
              "back": "“I’m not keeping this secret.”",
              "act": "Leave, then tell a trusted adult. You are not in trouble.",
              "say": true,
              "alts": [
                "Someone who wants you to keep a secret says, “{line}”"
              ],
              "slots": {
                "line": [
                  "You’ll get in trouble too if you tell.",
                  "Nobody will believe you.",
                  "Your parents won’t understand."
                ]
              }
            },
            {
              "front": "An older teen says, “If you tell, everyone will be mad at you.”",
              "back": "“I’m not keeping this secret.”",
              "act": "Leave, then tell a trusted adult. You are not in trouble.",
              "say": true
            },
            {
              "front": "A friend shows you bruises and says, “Promise you won’t tell.”",
              "back": "“I care about you, so I have to tell someone.”",
              "act": "Tell a trusted adult today, like a parent or the school counselor.",
              "say": true,
              "alts": [
                "A friend texts you, “{line} Don’t tell anyone.”"
              ],
              "slots": {
                "line": [
                  "Someone at home is hurting me.",
                  "I’m scared to go home.",
                  "I’m going to run away tonight."
                ]
              }
            },
            {
              "front": "A friend says an adult they met online wants to meet up, and asks you to keep it secret.",
              "back": "“I care about you, so I have to tell someone.”",
              "act": "Tell a trusted adult today, like a parent or the school counselor.",
              "say": true
            },
            {
              "front": "Your friends are planning a surprise party for a teammate on Friday.",
              "back": "“Okay. I’ll keep the surprise until then.”",
              "act": "Keep it quiet until then. Surprises get told soon.",
              "say": true,
              "alts": [
                "{who} is planning a surprise {event} and asks you to keep it quiet until {day}."
              ],
              "slots": {
                "who": [
                  "Your dad",
                  "Your best friend",
                  "Your aunt"
                ],
                "event": [
                  "party",
                  "gift"
                ],
                "day": [
                  "the weekend",
                  "Friday",
                  "the birthday"
                ]
              }
            },
            {
              "front": "Your mom asks you not to tell your sister about the beach trip until her birthday.",
              "back": "“Okay. I’ll keep the surprise until then.”",
              "act": "Keep it until her birthday, then celebrate together.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Is a surprise birthday present a safe secret?",
        "back": "Yes — fun surprises are safe secrets to keep for a little while."
      },
      {
        "front": "What makes a secret unsafe?",
        "back": "It uses a scary threat, or you’re told to NEVER tell a grown-up."
      },
      {
        "front": "A friend asks you to hide a mistake from their parent. What’s a good response?",
        "back": "Gently encourage them to tell the truth, or tell a trusted adult if it worries you."
      },
      {
        "front": "How can you tell if a secret should be told to a trusted adult?",
        "back": "Ask if it involves someone being hurt, scared, or in trouble."
      },
      {
        "front": "An adult offers you a gift if you keep visits secret from your parents. What should you do?",
        "back": "Say no and tell a trusted adult about the offer right away."
      },
      {
        "front": "Are you ever in trouble for telling a trusted adult about an unsafe secret?",
        "back": "No — you are never in trouble for telling."
      }
    ],
    "video": {
      "youtubeId": "UWkm1Ou9wEw",
      "title": "Safe and unsafe secrets",
      "checkpoints": [
        {
          "time": 20,
          "question": "Someone shares a surprise-party secret with the character. Is that safe to keep?",
          "choices": [
            {
              "text": "Yes, fun surprises are safe secrets.",
              "correct": true
            },
            {
              "text": "No, all secrets are unsafe.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "Someone tells the character never to tell a grown-up about something. What should the character do?",
          "choices": [
            {
              "text": "Tell a trusted adult right away.",
              "correct": true
            },
            {
              "text": "Keep the promise no matter what.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Secretos seguros y no seguros",
    "tagline": "Aprender la diferencia entre secretos divertidos y secretos que hay que contar.",
    "practicePrompt": "Esta semana, pregúntale a un adulto de confianza: ¿qué secreto debería contarte siempre?",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "secret-worried",
              "kicker": "Paso 1",
              "text": "El hermano mayor de Alex susurra: “No le digas a mamá, pero le compré un regalo de cumpleaños — ¡es un secreto hasta el sábado!”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-worried",
              "kicker": "¿Es este un secreto seguro?",
              "text": "Este secreto es sobre un regalo sorpresa. ¿Es un secreto seguro para guardar por un rato?",
              "choices": [
                {
                  "text": "Sí — un regalo sorpresa es un secreto divertido y seguro para guardar por un tiempo corto.",
                  "correct": true,
                  "feedback": "¡Correcto! Una fiesta sorpresa o un regalo es un secreto seguro porque hace feliz a la gente y no oculta nada aterrador o peligroso."
                },
                {
                  "text": "No — Alex nunca debería guardar ningún secreto, jamás.",
                  "correct": false,
                  "outcome": [
                    "Alex corre a contarle a mamá sobre el regalo.",
                    "La sorpresa se arruina.",
                    "El hermano de Alex envuelve el regalo, pero mamá ya sabe qué es."
                  ],
                  "feedback": "No exactamente — algunos secretos, como las sorpresas divertidas, son seguros de guardar. Lo importante es saber la diferencia entre secretos seguros y no seguros."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-worried",
              "lines": [
                {
                  "speaker": "Hermano",
                  "text": "Shh, ¡no le digas a mamá lo del regalo!"
                },
                {
                  "speaker": "Alex",
                  "text": "¡Está bien, es un secreto divertido de guardar hasta el sábado!"
                }
              ],
              "choices": [
                {
                  "text": "Alex nunca debería guardar ningún secreto.",
                  "correct": false,
                  "outcome": [
                    "Alex le cuenta a mamá sobre el regalo.",
                    "El sábado, mamá no se sorprende.",
                    "El hermano de Alex se esforzó mucho, pero la sorpresa se arruinó."
                  ],
                  "feedback": "Algunos secretos, como las sorpresas divertidas, son seguros de guardar — este no es motivo de preocupación."
                },
                {
                  "text": "Un regalo sorpresa es un secreto seguro para guardar por un rato.",
                  "correct": true,
                  "feedback": "Sí — una sorpresa divertida como esta es un secreto seguro."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "secret-safe",
              "kicker": "Paso 2",
              "text": "El sábado, Alex ayuda a darle el regalo a mamá, y todos están felices y sorprendidos.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-safe",
              "kicker": "Una pregunta más",
              "text": "Después, alguien le dice a Alex: “Esto es un secreto — nunca le digas a tu adulto, o algo malo pasará.” ¿Es ese un secreto seguro?",
              "choices": [
                {
                  "text": "No — ese es un secreto no seguro, y Alex debería contarle a un adulto de confianza de inmediato.",
                  "correct": true,
                  "feedback": "Exacto. Un secreto que usa una amenaza que da miedo, o que te dicen que NUNCA le cuentes a un adulto, es un secreto no seguro que hay que contar de inmediato."
                },
                {
                  "text": "Sí — Alex debería guardarlo porque le dijeron que lo hiciera.",
                  "correct": false,
                  "outcome": [
                    "Alex guarda el secreto aterrador.",
                    "Ningún adulto sabe lo que pasó.",
                    "Así que ningún adulto puede ayudar ni hacer que pare."
                  ],
                  "feedback": "Que te digan que guardes un secreto para siempre, especialmente con una advertencia aterradora, es exactamente la señal de un secreto no seguro — cuéntale a un adulto de confianza."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-worried",
              "lines": [
                {
                  "speaker": "Alguien",
                  "text": "Esto es un secreto — nunca le digas a tu adulto, o algo malo pasará."
                },
                {
                  "speaker": "Alex (pensando)",
                  "text": "Eso me da miedo — necesito contarle a alguien."
                }
              ],
              "choices": [
                {
                  "text": "Guardar el secreto porque le dijeron que lo hiciera.",
                  "correct": false,
                  "outcome": [
                    "Alex guarda el secreto en silencio.",
                    "Alex se preocupa por eso cada noche.",
                    "Ningún adulto lo sabe, y nadie puede ayudar."
                  ],
                  "feedback": "Una amenaza así significa que es un secreto no seguro — hay que contarlo, no guardarlo."
                },
                {
                  "text": "Contarle a un adulto de confianza de inmediato porque ese es un secreto no seguro.",
                  "correct": true,
                  "feedback": "Exacto — una amenaza así es una señal clara de que hay que contarle a un adulto de confianza."
                }
              ]
            },
            {
              "type": "decision",
              "illustration": "secret-worried",
              "kicker": "Una pregunta más",
              "text": "Más tarde, un niño en el parque empuja a Alex y dice: “No le digas a tu adulto, o ya no seré tu amigo.” ¿Es un secreto seguro para guardar?",
              "choices": [
                {
                  "text": "Sí. Guardarlo para seguir siendo amigos.",
                  "correct": false,
                  "outcome": [
                    "Alex guarda el secreto.",
                    "Alex siente preocupación por dentro.",
                    "El niño podría empujar otra vez, y ningún adulto lo sabe."
                  ],
                  "feedback": "Un secreto sobre alguien que se lastima no es un secreto seguro. Cuéntale a un adulto de confianza."
                },
                {
                  "text": "No. Contarle a un adulto de confianza.",
                  "correct": true,
                  "feedback": "Sí — un secreto sobre lastimar a alguien no es seguro de guardar. Cuéntale a un adulto de confianza de inmediato."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "secret-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Un secreto seguro",
                  "right": "Hace feliz a la gente, como una sorpresa"
                },
                {
                  "left": "Un secreto no seguro",
                  "right": "Involucra miedo o una regla de “nunca contar”"
                },
                {
                  "left": "Contarle a un adulto de confianza",
                  "right": "Lo correcto ante un secreto no seguro"
                }
              ]
            }
          ],
          "recap": [
            "Una sorpresa divertida, como un regalo, es un secreto seguro.",
            "Un secreto no seguro usa una amenaza que da miedo, o te dice que “nunca” le cuentes a un adulto.",
            "Los secretos seguros hacen feliz a la gente; los secretos no seguros te hacen sentir asustado o preocupado.",
            "Siempre cuéntale a un adulto de confianza sobre un secreto no seguro, de inmediato.",
            "Una amenaza que da miedo unida a un secreto es una señal clara de que hay que contarle a un adulto de confianza."
          ],
          "flashcards": [
            {
              "front": "Tu hermana mayor te dice en voz baja: “¡Shh! Le compramos un regalo de cumpleaños a mamá.”",
              "back": "“¡Qué sorpresa tan divertida!”",
              "act": "Guárdalo hasta el día de la sorpresa. ¡Luego todos lo saben!",
              "say": true,
              "alts": [
                "{who} te dice en voz baja: “Estamos haciendo {gift} para mamá. ¡Es sorpresa!”"
              ],
              "slots": {
                "who": [
                  "Tu hermano",
                  "Tu papá",
                  "Tu abuela",
                  "Tu hermana"
                ],
                "gift": [
                  "una tarjeta",
                  "un pastel",
                  "un dibujo"
                ]
              }
            },
            {
              "front": "Tu clase está preparando una fiesta sorpresa para tu maestra.",
              "back": "“¡Qué sorpresa tan divertida!”",
              "act": "No digas nada hasta la fiesta.",
              "say": true
            },
            {
              "front": "Alguien dice: “Nunca le cuentes a tu mamá o algo malo va a pasar.”",
              "back": "“¡No! Nada de secretos feos.”",
              "act": "Ve a contarle a tu mamá o tu papá ahora mismo.",
              "say": true,
              "alts": [
                "{who} dice: “Es nuestro secreto. No le cuentes a {grownup}.”"
              ],
              "slots": {
                "who": [
                  "Un niño grande",
                  "Un vecino",
                  "Un adulto en el parque"
                ],
                "grownup": [
                  "tu mamá",
                  "tu papá",
                  "nadie"
                ]
              }
            },
            {
              "front": "Un niño dice: “Si cuentas, ya no soy tu amigo.”",
              "back": "“¡No! Nada de secretos feos.”",
              "act": "Ve a contarle a tu mamá o tu papá ahora mismo.",
              "say": true
            },
            {
              "front": "Un secreto te hace doler la pancita. Ahora ves a tu mamá.",
              "back": "“Tengo un secreto feo.”",
              "act": "Cuéntale todo el secreto. No estás en problemas.",
              "say": true,
              "alts": [
                {
                  "front": "Alguien te dijo: “No digas nada o te vas a meter en problemas.” Ahora ves a {who}.",
                  "act": "Cuéntale el secreto. No estás en problemas."
                }
              ],
              "slots": {
                "who": [
                  "tu papá",
                  "tu maestra",
                  "tu mamá",
                  "tu abuelo"
                ]
              }
            },
            {
              "front": "Un secreto te da miedo a la hora de dormir. Tu papá viene a darte las buenas noches.",
              "back": "“Tengo un secreto feo.”",
              "act": "Cuéntale el secreto a tu papá.",
              "say": true
            },
            {
              "front": "Un niño dice: “¿Me guardas un secreto?”",
              "back": "“¿Es una sorpresa?”",
              "act": "Una sorpresa se cuenta pronto. Si no, cuéntale a tu mamá o tu papá.",
              "say": true,
              "alts": [
                "{who} en {place} dice: “¿Prometes que no vas a contar?”"
              ],
              "slots": {
                "who": [
                  "Un niño",
                  "Un niño grande",
                  "Tu amigo"
                ],
                "place": [
                  "la escuela",
                  "el parque",
                  "la piscina"
                ]
              }
            },
            {
              "front": "Tu primo te dice en voz baja: “Tengo un secreto. No le digas a nadie.”",
              "back": "“¿Es una sorpresa?”",
              "act": "Una sorpresa se cuenta pronto. Si no, cuéntale a tu mamá o tu papá.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "secret-worried",
              "kicker": "Paso 1",
              "text": "Un amigo le dice a Alex: “Rompí la taza favorita de mi mamá y escondí los pedazos. No le digas a nadie, ¿prometido?”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-worried",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "El amigo quiere que Alex guarde esto en secreto. ¿Cuál es la mejor opción?",
              "choices": [
                {
                  "text": "Prometer y nunca decirle nada a nadie.",
                  "correct": false,
                  "outcome": [
                    "Alex lo promete y nunca dice nada.",
                    "La mamá del amigo encuentra los pedazos escondidos y pregunta: “¿Quién rompió mi taza?”",
                    "El amigo se mete en más problemas por esconderlo, y la mamá descubre que Alex lo sabía desde el principio."
                  ],
                  "feedback": "Este tipo de secreto se trata de ocultarle a una mamá o un papá algo que probablemente necesite saber — es mejor animar con amabilidad al amigo a contarlo, o contárselo tú a un adulto de confianza."
                },
                {
                  "text": "Decir: “Creo que deberías contarle a tu mamá, fue un accidente,” y animarlo, o contarle a un adulto de confianza si realmente le preocupa a Alex.",
                  "correct": true,
                  "feedback": "Sí — animar con amabilidad a decir la verdad, o contarle a un adulto de confianza si te preocupa, es una buena manera de manejar secretos que se tratan de ocultarle algo a una mamá o un papá."
                },
                {
                  "text": "Contarle a todos en la escuela de inmediato para hacer reír.",
                  "correct": false,
                  "outcome": [
                    "Alex le cuenta a todos en la escuela lo de la taza rota para hacerlos reír.",
                    "Los niños se ríen y se burlan del amigo.",
                    "El amigo deja de sentarse con Alex y ya no le cuenta sus secretos."
                  ],
                  "feedback": "Difundir el secreto de alguien para hacer reír no es amable y no es lo importante — la meta es que el amigo sea honesto con su mamá, no avergonzarlo."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-worried",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "Rompí la taza favorita de mi mamá y escondí los pedazos. No le digas a nadie, ¿prometido?"
                },
                {
                  "speaker": "Alex",
                  "text": "Creo que deberías contarle a tu mamá — fue un accidente."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber prometido y no decir nada.",
                  "correct": false,
                  "outcome": [
                    "Alex solo promete y no dice nada.",
                    "El amigo sigue preocupado por los pedazos escondidos.",
                    "El amigo nunca tiene la oportunidad de arreglar las cosas con su mamá."
                  ],
                  "feedback": "Solo prometer y no decir nada no habría ayudado al amigo a arreglar la situación."
                },
                {
                  "text": "Animar a la honestidad fue una buena decisión.",
                  "correct": true,
                  "feedback": "Sí — animar suavemente a la honestidad es exactamente el enfoque correcto."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "secret-safe",
              "kicker": "Paso 2",
              "text": "Alex anima al amigo a decir la verdad. El amigo le cuenta a su mamá, quien se alegra de que fuera honesto.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-safe",
              "kicker": "Una pregunta más",
              "text": "¿Cómo puedes saber la diferencia entre un secreto que está bien guardar en silencio y uno que deberías contarle a un adulto de confianza?",
              "choices": [
                {
                  "text": "Pregúntate: ¿este secreto involucra a alguien lastimado, asustado o en problemas, o es solo una sorpresa divertida?",
                  "correct": true,
                  "feedback": "Exactamente — esa pregunta es una buena manera de distinguir los secretos seguros (como las sorpresas) de los que un adulto de confianza necesita saber."
                },
                {
                  "text": "Cualquier secreto que un amigo te pida guardar siempre debe guardarse, sin importar de qué se trate.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que todo secreto que pide un amigo debe guardarse.",
                    "Después, un amigo le cuenta a Alex que se lastimó y le dice: “No le digas a nadie.”",
                    "Alex se calla, así que ningún adulto sabe que el amigo necesita ayuda."
                  ],
                  "feedback": "No todo secreto debe guardarse automáticamente — lo que importa mucho es de qué se trata el secreto."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-safe",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "Gracias por animarme — mi mamá ni siquiera se enojó."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Cómo sé cuándo un secreto necesita un adulto de confianza?"
                }
              ],
              "choices": [
                {
                  "text": "Cualquier secreto siempre debe guardarse, pase lo que pase.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que todo secreto siempre debe guardarse.",
                    "Después, un niño le cuenta a Alex en secreto que lo molestan en el autobús.",
                    "Alex lo guarda, y el niño nunca recibe ayuda de un adulto."
                  ],
                  "feedback": "Esa no es una regla segura — algunos secretos realmente necesitan contarse."
                },
                {
                  "text": "Hay que preguntarse si involucra a alguien lastimado, asustado o en problemas.",
                  "correct": true,
                  "feedback": "Exacto — esa pregunta distingue los secretos seguros de los que vale la pena contarle a un adulto."
                }
              ],
              "replySpeaker": "Amigo"
            },
            {
              "type": "decision",
              "illustration": "secret-safe",
              "kicker": "Una pregunta más",
              "text": "La semana siguiente, un compañero le dice a Alex: “Un niño más grande en mi autobús me sigue lastimando. Por favor no le digas a nadie.” ¿Cuál es la mejor opción?",
              "choices": [
                {
                  "text": "Prometer guardar el secreto para que el compañero no se moleste.",
                  "correct": false,
                  "outcome": [
                    "Alex promete y no dice nada.",
                    "El niño más grande sigue lastimando al compañero.",
                    "Ningún adulto lo sabe, así que nadie puede ayudar."
                  ],
                  "feedback": "Un secreto sobre alguien que está siendo lastimado es algo que un adulto de confianza necesita saber, aunque hayas prometido."
                },
                {
                  "text": "Contarle a un adulto de confianza, como la maestra, porque alguien está siendo lastimado.",
                  "correct": true,
                  "feedback": "Sí — alguien está siendo lastimado, así que un adulto de confianza necesita saberlo. Contarlo es la forma de que el compañero reciba ayuda."
                },
                {
                  "text": "Intentar arreglarlo sin ayuda gritándole al niño más grande.",
                  "correct": false,
                  "outcome": [
                    "Alex le grita al niño más grande en el autobús.",
                    "El niño más grande se enoja, y las cosas empeoran.",
                    "Todavía ningún adulto sabe lo que está pasando."
                  ],
                  "feedback": "No tienes que arreglarlo sin ayuda. Un secreto sobre alguien que está siendo lastimado es para contárselo a un adulto de confianza."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "secret-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Animar suavemente a la honestidad",
                  "right": "Ayuda a un amigo a arreglar la situación en vez de ocultarla"
                },
                {
                  "left": "Un secreto sobre alguien lastimado, asustado o en problemas",
                  "right": "Vale la pena contárselo a un adulto de confianza"
                },
                {
                  "left": "Un secreto de sorpresa divertida",
                  "right": "Está bien guardarlo por un rato"
                }
              ]
            }
          ],
          "recap": [
            "Las sorpresas divertidas está bien guardarlas en secreto por un rato.",
            "Vale la pena contarle a un adulto de confianza los secretos sobre alguien que oculta un error, o sobre alguien lastimado o asustado.",
            "Animar suavemente a un amigo a ser honesto suele ser un primer paso amable.",
            "Pregúntate: ¿este secreto es sobre algo que da miedo, algo que hace daño o alguien en problemas?",
            "Animar a la honestidad ayuda a arreglar el problema real en lugar de ocultarlo."
          ],
          "flashcards": [
            {
              "front": "Un amigo te dice: “Rompí la taza favorita de mi mamá y escondí los pedazos. No le digas a nadie, ¿lo prometes?”",
              "back": "“Creo que deberías decir la verdad.”",
              "act": "Ayúdalo a contarlo. Si te sigue molestando, cuéntale a un adulto de confianza.",
              "say": true,
              "alts": [
                "Un amigo te dice: “{mistake}. No le digas a nadie, ¿lo prometes?”"
              ],
              "slots": {
                "mistake": [
                  "Rompí el juguete de mi hermana",
                  "Perdí mi libro de la biblioteca",
                  "Tiré jugo en el sillón",
                  "Rompí una ventana con mi pelota"
                ]
              }
            },
            {
              "front": "Tu hermano escondió una mala calificación y te pide que no les digas a tus papás.",
              "back": "“Creo que deberías decir la verdad.”",
              "act": "Pídele que diga la verdad. Si no lo hace, cuéntale a un adulto de confianza.",
              "say": true
            },
            {
              "front": "Un amigo te pide que le guardes un secreto y no sabes qué hacer.",
              "back": "“¿Alguien está lastimado, asustado o en problemas?”",
              "act": "Si es así, cuéntale a un adulto de confianza. Si es una sorpresa divertida, guárdala.",
              "say": true,
              "alts": [
                "{who} te cuenta un secreto y te dice: “No le digas a nadie.”"
              ],
              "slots": {
                "who": [
                  "Un compañero",
                  "Tu primo",
                  "Un niño de tu equipo",
                  "Un niño mayor"
                ]
              }
            },
            {
              "front": "No puedes dejar de pensar en algo que te contó un amigo.",
              "back": "“¿Alguien está lastimado, asustado o en problemas?”",
              "act": "Si es así, cuéntale a un adulto de confianza. Si es una sorpresa divertida, guárdala.",
              "say": true
            },
            {
              "front": "Un niño dice: “Si cuentas, ya no voy a ser tu amigo.”",
              "back": "“Ese secreto me hace sentir mal. Lo voy a contar.”",
              "act": "Cuéntale a un adulto de confianza de todos modos.",
              "say": true,
              "alts": [
                {
                  "front": "Un amigo te enseña {thing} y te dice: “No le digas a nadie.”",
                  "act": "Cuéntale a un adulto de confianza ahora mismo."
                }
              ],
              "slots": {
                "thing": [
                  "un encendedor",
                  "un video burlándose de un compañero",
                  "medicinas que sacó de su casa"
                ]
              }
            },
            {
              "front": "Un niño mayor dice: “No cuentes o te vas a meter en un gran problema.”",
              "back": "“Ese secreto me hace sentir mal. Lo voy a contar.”",
              "act": "No vas a estar en problemas. Cuéntale a un adulto de confianza.",
              "say": true
            },
            {
              "front": "Después de la escuela sigues pensando en un secreto que te da miedo. Tu mamá te pregunta qué te pasa.",
              "back": "“Me pidieron guardar un secreto, pero se siente mal.”",
              "act": "Cuenta todo el secreto. Nunca estás en problemas por contar.",
              "say": true,
              "alts": [
                "Sigues pensando en un secreto {place}. Ahora estás con {who}."
              ],
              "slots": {
                "place": [
                  "del recreo",
                  "del autobús",
                  "de una pijamada",
                  "del campamento"
                ],
                "who": [
                  "tu maestra",
                  "tu papá",
                  "el consejero de la escuela"
                ]
              }
            },
            {
              "front": "Alguien te regaló un juguete y te dijo: “No les cuentes a tus papás.” Ahora está aquí tu papá.",
              "back": "“Me pidieron guardar un secreto, pero se siente mal.”",
              "act": "Cuéntale a tu papá del juguete y del secreto.",
              "say": true
            },
            {
              "front": "Tu papá te pregunta qué le hiciste en la escuela para el Día del Padre.",
              "back": "“Es sorpresa. ¡Falta poquito!”",
              "act": "Guarda la sorpresa hasta ese día y luego dásela.",
              "say": true,
              "alts": [
                "Unos días antes {day}, {who} te pregunta: “¿Qué me hiciste?”"
              ],
              "slots": {
                "day": [
                  "de la fiesta",
                  "del día festivo",
                  "del gran día"
                ],
                "who": [
                  "tu mamá",
                  "tu abuela",
                  "tu papá",
                  "tu tía"
                ]
              }
            },
            {
              "front": "Tu amigo sigue adivinando qué le vas a regalar de cumpleaños.",
              "back": "“Es sorpresa. ¡Falta poquito!”",
              "act": "Guarda la sorpresa hasta la fiesta.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "secret-worried",
              "kicker": "Paso 1",
              "text": "Un adulto que Alex conoce un poco dice: “Te conseguiré ese juego que quieres, pero esto tiene que ser nuestro secreto — no les digas a tus papás sobre nuestras visitas.”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-worried",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "El adulto le ofrece a Alex algo que quiere a cambio de ocultarles algo a sus papás. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Aceptar el juego y guardar el secreto porque parece un regalo agradable.",
                  "correct": false,
                  "outcome": [
                    "Alex acepta el juego y promete no contarles a sus papás sobre las visitas.",
                    "El adulto empieza a pedir más visitas y le recuerda a Alex que no diga nada.",
                    "Los papás de Alex nunca se enteran, así que ningún adulto de confianza puede intervenir y detenerlo."
                  ],
                  "feedback": "Un adulto que ofrece regalos a cambio de que les ocultes algo a tus papás es una señal de advertencia seria, sin importar qué tan bonito sea el regalo o qué tan amable parezca el adulto."
                },
                {
                  "text": "Decir que no a guardar el secreto, y contarle a un adulto de confianza sobre la oferta y la petición de secreto.",
                  "correct": true,
                  "feedback": "Sí — contarle a un adulto de confianza que te ofrecieron algo a cambio de ocultarles algo a tus papás es exactamente lo correcto."
                },
                {
                  "text": "Aceptar el regalo ahora, pero contárselo a papá en unos meses.",
                  "correct": false,
                  "outcome": [
                    "Alex acepta el regalo y planea contárselo a su papá más adelante.",
                    "Durante los siguientes meses, las visitas siguen y el adulto sigue pidiéndole a Alex que no diga nada.",
                    "Cuando Alex por fin lo cuenta, el secreto ya lleva meses y ningún adulto de confianza pudo intervenir."
                  ],
                  "feedback": "Esperar para contarle a alguien significa que la situación continúa mientras tanto — es más seguro contarle a un adulto de confianza lo antes posible."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-worried",
              "lines": [
                {
                  "speaker": "Adulto",
                  "text": "Te conseguiré ese juego, pero no les digas a tus papás sobre nuestras visitas."
                },
                {
                  "speaker": "Alex (pensando)",
                  "text": "Esto no me parece bien — necesito contarle a alguien."
                }
              ],
              "choices": [
                {
                  "text": "Aceptar el regalo y guardar el secreto.",
                  "correct": false,
                  "outcome": [
                    "Alex acepta el regalo y guarda en secreto las visitas.",
                    "El adulto trae más regalos y sigue diciendo: “Recuerda, esto es solo entre nosotros.”",
                    "Los papás de Alex siguen sin saberlo, así que las visitas y los regalos continúan y nadie interviene."
                  ],
                  "feedback": "Un regalo a cambio de ocultarles algo a los papás es una señal de advertencia seria — no guardes ese secreto."
                },
                {
                  "text": "Decir que no y contarle a un adulto de confianza sobre la oferta.",
                  "correct": true,
                  "feedback": "Exacto — contarle a un adulto de confianza es la respuesta segura aquí."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "secret-safe",
              "kicker": "Paso 2",
              "text": "Alex le cuenta a su papá de inmediato. Su papá le da las gracias a Alex, se lo toma en serio y ayuda a asegurarse de que Alex esté a salvo.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "secret-safe",
              "kicker": "Una pregunta más",
              "text": "¿Por qué “te daré algo, pero no les cuentes nuestro secreto a tus papás” se considera un patrón clásico de secreto no seguro?",
              "choices": [
                {
                  "text": "Porque combina una recompensa con la regla de ocultarles algo específicamente a los papás, que es una forma conocida en que la gente intenta mantener a los niños callados.",
                  "correct": true,
                  "feedback": "Exactamente — esa combinación específica (un regalo o recompensa más ocultarles algo a los papás) es una señal de advertencia bien conocida que se enseña en programas de seguridad justamente por esta razón."
                },
                {
                  "text": "Porque recibir cualquier regalo de cualquier adulto siempre es peligroso.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que recibir cualquier regalo de cualquier adulto siempre es peligroso.",
                    "Cuando el abuelo le da un regalo de cumpleaños, Alex lo rechaza y lo empuja lejos.",
                    "El abuelo vuelve a guardar el regalo en la bolsa, y la fiesta se detiene un momento, todo por un regalo normal y seguro."
                  ],
                  "feedback": "Los regalos por sí solos no son automáticamente peligrosos — la señal de advertencia es un regalo combinado con presión para ocultarles algo específicamente a tus papás."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "secret-safe",
              "lines": [
                {
                  "speaker": "Papá",
                  "text": "Gracias por contarme esto de inmediato."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Estoy en problemas por casi guardar el secreto?"
                }
              ],
              "choices": [
                {
                  "text": "Sí, casi guardar el secreto significa estar en problemas.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que casi guardar un secreto significa estar en problemas.",
                    "La próxima vez que algo no le parezca bien, Alex duda en contarlo por miedo a meterse en problemas.",
                    "El miedo a meterse en problemas hace que Alex no diga nada justo cuando contarlo ayudaría más."
                  ],
                  "feedback": "Eso no es cierto — nunca estás en problemas por contarle esto a un adulto de confianza."
                },
                {
                  "text": "No, nunca estás en problemas por contarle esto a un adulto de confianza.",
                  "correct": true,
                  "feedback": "Exacto — contarlo siempre ayuda, y nunca es algo por lo que te vayas a meter en problemas."
                }
              ],
              "replySpeaker": "Papá"
            },
            {
              "type": "sequence",
              "illustration": "secret-safe",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Un adulto le ofreció a Alex un juego a cambio de no contarles a sus papás de sus visitas.",
                "Alex dijo que no a guardar el secreto.",
                "Alex le contó a su papá de inmediato lo de la oferta."
              ],
              "text": "Otro adulto después le ofrece a Alex algo parecido, pero dice que esta vez es diferente porque es un amigo de la familia. ¿Qué debería recordar Alex?",
              "choices": [
                {
                  "text": "Ser un amigo de la familia hace que ese tipo de oferta sea segura de aceptar.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que la oferta de un amigo de la familia debe ser segura.",
                    "Alex acepta el regalo y se lo guarda en secreto a sus papás.",
                    "El mismo patrón no seguro empieza otra vez, y esta vez ningún adulto de confianza lo sabe."
                  ],
                  "feedback": "Qué tan conocida sea la persona no cambia el patrón — una recompensa a cambio de ocultarles algo a los papás sigue siendo una señal de advertencia."
                },
                {
                  "text": "Una recompensa a cambio de ocultarles algo a los papás es una señal de advertencia sin importar quién la ofrezca.",
                  "correct": true,
                  "feedback": "Exacto — ese patrón específico es una señal de advertencia bien conocida, sin importar de quién venga."
                }
              ]
            }
          ],
          "recap": [
            "Un regalo o recompensa combinado con “no les cuentes esto a tus papás” es una señal de advertencia bien conocida.",
            "Esto es cierto sin importar qué tan agradable, conocido o de confianza parezca el adulto.",
            "Cuéntale a un adulto de confianza sobre la oferta y la petición de secreto lo antes posible.",
            "Nunca estás en problemas por contarle a un adulto de confianza algo como esto.",
            "Ese patrón específico — una recompensa a cambio de ocultarles algo a los papás — es una señal de advertencia bien conocida."
          ],
          "flashcards": [
            {
              "front": "Un adulto que conoces un poco te dice: “Te compro ese juego que quieres, pero no les cuentes a tus papás de nuestras visitas.”",
              "back": "“No quiero nada que venga con un secreto.”",
              "act": "Di que no y cuéntale a un adulto de confianza sobre la oferta.",
              "say": true,
              "alts": [
                "{who} te ofrece {gift} si lo mantienes entre ustedes dos."
              ],
              "slots": {
                "who": [
                  "Un amigo de la familia",
                  "Un entrenador",
                  "Un adulto de tu vecindario",
                  "Alguien que conociste en internet"
                ],
                "gift": [
                  "un juego nuevo",
                  "tarjetas de regalo",
                  "boletos para un concierto",
                  "un teléfono"
                ]
              }
            },
            {
              "front": "Un amigo de la familia te dice: “Este regalo es diferente. Soy casi de la familia, así que no digas nada.”",
              "back": "“No quiero nada que venga con un secreto.”",
              "act": "Di “no, gracias” y cuéntale a tu mamá o tu papá.",
              "say": true
            },
            {
              "front": "Un entrenador te ofreció tenis nuevos si guardabas en secreto sus conversaciones privadas. Ahora estás en casa con tu papá.",
              "back": "“Alguien me ofreció algo a cambio de guardar un secreto.”",
              "act": "Cuéntale los detalles a tu papá. Él te va a ayudar.",
              "say": true,
              "alts": [
                {
                  "front": "Alguien en internet te mandó {gift} y te dijo: “No les cuentes a tus papás.”",
                  "act": "Enséñale los mensajes a tu mamá o tu papá. No los borres."
                }
              ],
              "slots": {
                "gift": [
                  "créditos para un juego",
                  "una tarjeta de regalo",
                  "dinero"
                ]
              }
            },
            {
              "front": "Un vecino te dio dinero y te dijo: “No digas nada.” Tu mamá te pregunta de dónde salió el dinero.",
              "back": "“Alguien me ofreció algo a cambio de guardar un secreto.”",
              "act": "Dile la verdad. No estás en problemas.",
              "say": true
            },
            {
              "front": "Un adulto te dice: “Conmigo es diferente. Soy amigo de la familia.”",
              "back": "“No voy a guardar este secreto.”",
              "act": "Vete y luego cuéntale a un adulto de confianza. No estás en problemas.",
              "say": true,
              "alts": [
                "Alguien que quiere que guardes un secreto te dice: “{line}”"
              ],
              "slots": {
                "line": [
                  "Si cuentas, tú también te vas a meter en problemas.",
                  "Nadie te va a creer.",
                  "Tus papás no lo van a entender."
                ]
              }
            },
            {
              "front": "Un adolescente mayor te dice: “Si cuentas, todos se van a enojar contigo.”",
              "back": "“No voy a guardar este secreto.”",
              "act": "Vete y luego cuéntale a un adulto de confianza. No estás en problemas.",
              "say": true
            },
            {
              "front": "Un amigo te enseña unos moretones y te dice: “Prométeme que no vas a contar.”",
              "back": "“Me importas, por eso tengo que contarle a alguien.”",
              "act": "Cuéntale hoy a un adulto de confianza, como tu mamá, tu papá o el consejero de la escuela.",
              "say": true,
              "alts": [
                "Un amigo te manda un mensaje: “{line} No le digas a nadie.”"
              ],
              "slots": {
                "line": [
                  "Alguien en mi casa me está lastimando.",
                  "Me da miedo ir a mi casa.",
                  "Esta noche me voy a escapar de mi casa."
                ]
              }
            },
            {
              "front": "Una amiga te cuenta que un adulto que conoció en internet quiere verla en persona, y te pide que lo guardes en secreto.",
              "back": "“Me importas, por eso tengo que contarle a alguien.”",
              "act": "Cuéntale hoy a un adulto de confianza, como tu mamá, tu papá o el consejero de la escuela.",
              "say": true
            },
            {
              "front": "Tus amigos están planeando una fiesta sorpresa para un compañero de equipo el viernes.",
              "back": "“Está bien. Guardo la sorpresa hasta ese día.”",
              "act": "No digas nada hasta ese día. Las sorpresas se cuentan pronto.",
              "say": true,
              "alts": [
                "{who} está planeando {event} sorpresa y te pide que no digas nada hasta {day}."
              ],
              "slots": {
                "who": [
                  "Tu papá",
                  "Tu mejor amigo",
                  "Tu tía"
                ],
                "event": [
                  "una fiesta",
                  "un regalo"
                ],
                "day": [
                  "el fin de semana",
                  "el viernes",
                  "el cumpleaños"
                ]
              }
            },
            {
              "front": "Tu mamá te pide que no le cuentes a tu hermana del viaje a la playa hasta su cumpleaños.",
              "back": "“Está bien. Guardo la sorpresa hasta ese día.”",
              "act": "Guárdalo hasta su cumpleaños y luego celebren juntos.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "¿Es un regalo sorpresa de cumpleaños un secreto seguro?",
        "back": "Sí — las sorpresas divertidas son secretos seguros para guardar por un rato."
      },
      {
        "front": "¿Qué hace que un secreto sea no seguro?",
        "back": "Usa una amenaza aterradora, o te dicen que NUNCA le cuentes a un adulto."
      },
      {
        "front": "Un amigo te pide que le ocultes un error a su mamá o a su papá. ¿Cuál es una buena respuesta?",
        "back": "Animarlo suavemente a decir la verdad, o contarle a un adulto de confianza si te preocupa."
      },
      {
        "front": "¿Cómo puedes saber si un secreto debe contarse a un adulto de confianza?",
        "back": "Pregúntate si involucra a alguien lastimado, asustado o en problemas."
      },
      {
        "front": "Un adulto te ofrece un regalo si no les cuentas a tus papás de las visitas. ¿Qué debes hacer?",
        "back": "Decir que no y contarle a un adulto de confianza sobre la oferta de inmediato."
      },
      {
        "front": "¿Estás alguna vez en problemas por contarle a un adulto de confianza sobre un secreto no seguro?",
        "back": "No — nunca estás en problemas por contarlo."
      }
    ],
    "video": {
      "youtubeId": "UWkm1Ou9wEw",
      "title": "Secretos seguros y no seguros",
      "checkpoints": [
        {
          "time": 20,
          "question": "Alguien comparte un secreto de fiesta sorpresa con el personaje. ¿Es seguro guardarlo?",
          "choices": [
            {
              "text": "Sí, las sorpresas divertidas son secretos seguros.",
              "correct": true
            },
            {
              "text": "No, todos los secretos son peligrosos.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "Alguien le dice al personaje que nunca le cuente a un adulto sobre algo. ¿Qué debería hacer el personaje?",
          "choices": [
            {
              "text": "Contarle a un adulto de confianza de inmediato.",
              "correct": true
            },
            {
              "text": "Cumplir la promesa, pase lo que pase.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
